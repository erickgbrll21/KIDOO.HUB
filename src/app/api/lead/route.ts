import { NextResponse } from "next/server";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://ujjnslintpuzaqvsphsh.supabase.co";
// Estágio real "Leads Enriquecidos". O UUID citado no relatório não existe mais neste CRM.
const DEFAULT_STAGE_ID = "ca3c2763-43e2-4395-859c-2adbf83f673f";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type LeadPayload = {
  nome: string;
  phone: string;
  empresa: string;
  gargalos: string[];
  volume: string;
  cnpj: string | null;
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
    .filter(Boolean)
    .slice(0, 8);
}

function phoneWithCountry(value: unknown) {
  const digits = text(value, 40).replace(/\D/g, "");
  if (digits.length === 10 || digits.length === 11) return `55${digits}`;
  if ((digits.length === 12 || digits.length === 13) && digits.startsWith("55")) return digits;
  return null;
}

function cnpjDe(value: unknown) {
  if (value == null || value === "") return null;
  const digits = text(value, 20).replace(/\D/g, "");
  if (!digits) return null;
  if (!/^\d{14}$/.test(digits)) return undefined;
  return digits;
}

function stageId() {
  const configured = process.env.LEAD_STAGE_ID?.trim();
  if (configured && UUID.test(configured)) return configured;
  return DEFAULT_STAGE_ID;
}

function payloadDe(body: unknown): LeadPayload | string {
  if (!body || typeof body !== "object" || Array.isArray(body)) return "Payload inválido";
  const data = body as Record<string, unknown>;
  const nome = text(data.nome, 120);
  const empresa = text(data.empresa, 200);
  const phone = phoneWithCountry(data.whatsapp);
  const cnpj = cnpjDe(data.cnpj);
  if (nome.length < 2 || empresa.length < 2 || !phone) return "Campos obrigatórios ausentes";
  if (cnpj === undefined) return "CNPJ inválido";
  return {
    nome,
    phone,
    empresa,
    gargalos: gargalosDe(data.gargalos),
    volume: text(data.volume, 80),
    cnpj,
  };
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
    console.error("SUPABASE_SERVICE_ROLE_KEY ausente. O anon key não grava leads: o CRM só permite leitura.");
    return NextResponse.json({ error: "CRM indisponível" }, { status: 500 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Payload inválido" }, { status: 400 });
  }

  const payload = payloadDe(body);
  if (typeof payload === "string") {
    return NextResponse.json({ error: payload }, { status: 400 });
  }

  const gargaloTexto = payload.gargalos.join("; ");
  const nota = [
    `Gargalos: ${gargaloTexto || "Não especificado"}`,
    `Volume diário: ${payload.volume || "Não informado"}`,
    `CNPJ informado: ${payload.cnpj || "Não informado"}`,
  ].join(" | ");

  try {
    const leadRes = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
      method: "POST",
      headers: headers(key, "return=representation"),
      body: JSON.stringify({
        company_name: payload.empresa,
        niche: payload.gargalos.join(", ") || "Não especificado",
        cnpj: payload.cnpj,
        status: "open",
        source: "site_contato",
        stage_id: stageId(),
      }),
    });

    if (!leadRes.ok) {
      console.error("Erro ao salvar lead:", leadRes.status, await leadRes.text());
      return NextResponse.json({ error: "Erro ao salvar no CRM" }, { status: 500 });
    }

    const created = await leadRes.json();
    const lead = Array.isArray(created) ? created[0] : created;
    const leadId = typeof lead?.id === "string" && UUID.test(lead.id) ? lead.id : null;
    if (!leadId) {
      console.error("CRM não devolveu o id do lead.");
      return NextResponse.json({ error: "Erro ao salvar no CRM" }, { status: 500 });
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
      return NextResponse.json({ error: "Erro ao salvar no CRM" }, { status: 500 });
    }

    const [historicoRes, diagnosticoRes] = await Promise.all([
      fetch(`${SUPABASE_URL}/rest/v1/lead_stage_history?lead_id=eq.${leadId}&event=eq.created`, {
        method: "PATCH",
        headers: headers(key),
        body: JSON.stringify({ note: nota }),
      }),
      fetch(`${SUPABASE_URL}/rest/v1/lead_diagnostics`, {
        method: "POST",
        headers: headers(key),
        body: JSON.stringify({
          lead_id: leadId,
          deep_niche: payload.gargalos.join(", ") || "Não especificado",
          specific_pain: nota,
          source: "site_contato",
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

    return NextResponse.json({ success: true, lead_id: leadId });
  } catch (error) {
    console.error("Erro no endpoint /api/lead:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "Erro ao salvar no CRM" }, { status: 500 });
  }
}
