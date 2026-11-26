import { createHash } from "crypto";
import { NextResponse } from "next/server";
import { cnpjValido } from "@/lib/cnpj";
import { ESPECIALIDADES, GARGALOS, SEGMENTOS } from "@/lib/lead-opcoes";
import { normalizarTelefone } from "@/lib/telefone";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://ujjnslintpuzaqvsphsh.supabase.co";
const DEFAULT_STAGE_ID = "ca3c2763-43e2-4395-859c-2adbf83f673f";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const ORIGENS = ["https://www.kidoohub.com.br", "https://kidoohub.com.br"];

type LeadPayload = {
  nome: string;
  phone: string;
  empresa: string;
  niche: string;
  gargalos: string[];
  volume: string;
  cnpj: string | null;
  source: "site_contato" | "lp_clinicas";
  notes: string;
};

function headers(key: string, prefer?: string): HeadersInit {
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
    ...(prefer ? { Prefer: prefer } : {}),
  };
}

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function gargalosDe(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim().slice(0, 240))
    .filter((item) => (GARGALOS as readonly string[]).includes(item))
    .slice(0, 8);
}

function cnpjDe(value: unknown) {
  if (value == null || value === "") return null;
  const bruto = text(value, 20);
  if (!bruto) return null;
  if (!cnpjValido(bruto)) return undefined;
  return bruto.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

function stageId() {
  const configured = process.env.LEAD_STAGE_ID?.trim();
  if (configured && UUID.test(configured)) return configured;
  return DEFAULT_STAGE_ID;
}

function payloadDe(body: Record<string, unknown>): LeadPayload | string {
  const nome = text(body.nome, 120);
  const empresa = text(body.empresa, 200);
  const phone = normalizarTelefone(text(body.whatsapp, 40));
  const cnpj = cnpjDe(body.cnpj);
  const source = body.source === "lp_clinicas" ? "lp_clinicas" : "site_contato";
  if (nome.length < 2 || empresa.length < 2 || !phone) return "Campos obrigatórios ausentes";
  if (cnpj === undefined) return "CNPJ inválido";

  if (source === "lp_clinicas") {
    const especialidade = text(body.especialidade, 80);
    if (!(ESPECIALIDADES as readonly string[]).includes(especialidade)) return "Especialidade inválida";
    const utm = ["utm_source", "utm_campaign", "utm_content"]
      .map((chave) => {
        const valor = text(body[chave], 120);
        return valor ? `${chave}: ${valor}` : "";
      })
      .filter(Boolean);
    return {
      nome,
      phone,
      empresa,
      niche: especialidade,
      gargalos: [],
      volume: "",
      cnpj,
      source,
      notes: utm.join("; "),
    };
  }

  const segmento = text(body.segmento, 80);
  const gargalos = gargalosDe(body.gargalos);
  const volume = text(body.volume, 80);
  if (!(SEGMENTOS as readonly string[]).includes(segmento)) return "Informe o segmento";
  if (gargalos.length === 0) return "Marque pelo menos um gargalo";
  return {
    nome,
    phone,
    empresa,
    niche: segmento,
    gargalos,
    volume,
    cnpj,
    source,
    notes: `Gargalos: ${gargalos.join(", ")}; Volume: ${volume || "não informado"}`,
  };
}

async function limitado(key: string, req: Request): Promise<Response | null> {
  const salt = process.env.LEAD_IP_SALT;
  if (!salt) {
    console.error("LEAD_IP_SALT ausente. O limite de envios não foi aplicado.");
    return null;
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "desconhecido";
  const ipHash = createHash("sha256").update(ip + salt).digest("hex");
  const umaHoraAtras = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const filtro = `ip_hash=eq.${ipHash}&criado_em=gte.${encodeURIComponent(umaHoraAtras)}`;

  const contagem = await fetch(`${SUPABASE_URL}/rest/v1/lead_tentativas?select=id&${filtro}`, {
    headers: { ...headers(key), Prefer: "count=exact", Range: "0-0" },
  });

  if (!contagem.ok) {
    console.error("Limite por IP indisponível:", contagem.status, await contagem.text());
    return null;
  }

  const total = Number(contagem.headers.get("content-range")?.split("/")[1] ?? 0);
  if (total >= 5) {
    return NextResponse.json(
      { success: false, error: "Muitas tentativas. Tente de novo em 1 hora." },
      { status: 429 },
    );
  }

  const registro = await fetch(`${SUPABASE_URL}/rest/v1/lead_tentativas`, {
    method: "POST",
    headers: headers(key),
    body: JSON.stringify({ ip_hash: ipHash }),
  });
  if (!registro.ok) console.error("Falha ao registrar tentativa:", registro.status, await registro.text());
  return null;
}

async function removerLead(key: string, leadId: string) {
  const auth = headers(key);
  await fetch(`${SUPABASE_URL}/rest/v1/lead_diagnostics?lead_id=eq.${leadId}`, { method: "DELETE", headers: auth });
  await fetch(`${SUPABASE_URL}/rest/v1/lead_contacts?lead_id=eq.${leadId}`, { method: "DELETE", headers: auth });
  await fetch(`${SUPABASE_URL}/rest/v1/lead_stage_history?lead_id=eq.${leadId}`, { method: "DELETE", headers: auth });
  await fetch(`${SUPABASE_URL}/rest/v1/leads?id=eq.${leadId}`, { method: "DELETE", headers: auth });
}

export async function POST(req: Request) {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) {
    console.error("SUPABASE_SERVICE_ROLE_KEY ausente.");
    return NextResponse.json({ success: false }, { status: 500 });
  }

  const origin = req.headers.get("origin");
  if (process.env.NODE_ENV === "production" && origin && !ORIGENS.includes(origin)) {
    return NextResponse.json({ success: false }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  if (typeof data.site === "string" && data.site.trim()) {
    return NextResponse.json({ success: true });
  }

  const payload = payloadDe(data);
  if (typeof payload === "string") {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  const bloqueio = await limitado(key, req);
  if (bloqueio) return bloqueio;

  try {
    const leadRes = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
      method: "POST",
      headers: headers(key, "return=representation"),
      body: JSON.stringify({
        company_name: payload.empresa,
        niche: payload.niche,
        notes: payload.notes,
        cnpj: payload.cnpj,
        status: "open",
        source: payload.source,
        stage_id: stageId(),
      }),
    });

    let created: unknown;
    if (!leadRes.ok) {
      const detalhe = await leadRes.text();
      console.error("Erro ao salvar lead:", leadRes.status, detalhe);
      if (!/notes/i.test(detalhe)) {
        return NextResponse.json({ success: false }, { status: 500 });
      }
      const semNota = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
        method: "POST",
        headers: headers(key, "return=representation"),
        body: JSON.stringify({
          company_name: payload.empresa,
          niche: payload.niche,
          cnpj: payload.cnpj,
          status: "open",
          source: payload.source,
          stage_id: stageId(),
        }),
      });
      if (!semNota.ok) {
        console.error("Erro ao salvar lead sem notes:", semNota.status, await semNota.text());
        return NextResponse.json({ success: false }, { status: 500 });
      }
      created = await semNota.json();
    } else {
      created = await leadRes.json();
    }
    const registro = (Array.isArray(created) ? created[0] : created) as { id?: unknown } | null;
    const leadId = typeof registro?.id === "string" && UUID.test(registro.id) ? registro.id : null;
    if (!leadId) {
      console.error("CRM não devolveu o id do lead.");
      return NextResponse.json({ success: false }, { status: 500 });
    }

    const contatoRes = await fetch(`${SUPABASE_URL}/rest/v1/lead_contacts`, {
      method: "POST",
      headers: headers(key),
      body: JSON.stringify({
        lead_id: leadId,
        name: payload.nome,
        phone: payload.phone,
        is_primary: true,
      }),
    });

    if (!contatoRes.ok) {
      console.error("Erro ao salvar contato:", contatoRes.status, await contatoRes.text());
      await removerLead(key, leadId);
      return NextResponse.json({ success: false }, { status: 500 });
    }

    const [historicoRes, diagnosticoRes] = await Promise.all([
      fetch(`${SUPABASE_URL}/rest/v1/lead_stage_history?lead_id=eq.${leadId}&event=eq.created`, {
        method: "PATCH",
        headers: headers(key),
        body: JSON.stringify({ note: payload.notes }),
      }),
      fetch(`${SUPABASE_URL}/rest/v1/lead_diagnostics`, {
        method: "POST",
        headers: headers(key),
        body: JSON.stringify({
          lead_id: leadId,
          deep_niche: payload.niche,
          specific_pain: payload.notes,
          source: payload.source,
          is_ai_generated: false,
          raw: {
            gargalos: payload.gargalos,
            volume: payload.volume || null,
            cnpj: payload.cnpj,
          },
        }),
      }),
    ]);
    if (!historicoRes.ok) console.error("Erro ao gravar nota do lead:", historicoRes.status, await historicoRes.text());
    if (!diagnosticoRes.ok) console.error("Erro ao gravar diagnóstico:", diagnosticoRes.status, await diagnosticoRes.text());

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erro no endpoint /api/lead:", error instanceof Error ? error.message : error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
