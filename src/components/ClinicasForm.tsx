"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { ESPECIALIDADES } from "@/lib/lead-opcoes";
import { WHATSAPP_SOFIA } from "@/lib/site";
import { normalizarTelefone } from "@/lib/telefone";

const inputClass =
  "mt-1 w-full rounded-xl border border-linha bg-white px-3 py-2 text-sm text-tinta outline-none transition-colors placeholder:text-musgo focus:border-moss";

type Campo = "nome" | "whatsapp" | "empresa" | "especialidade";

export function ClinicasForm() {
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [especialidade, setEspecialidade] = useState("");
  const [site, setSite] = useState("");
  const [erro, setErro] = useState("");
  const [invalido, setInvalido] = useState<Campo | "">("");
  const [enviando, setEnviando] = useState(false);
  const [linkWhatsapp, setLinkWhatsapp] = useState("");
  const nomeRef = useRef<HTMLInputElement>(null);
  const whatsappRef = useRef<HTMLInputElement>(null);
  const empresaRef = useRef<HTMLInputElement>(null);
  const especialidadeRef = useRef<HTMLSelectElement>(null);

  function falhar(campo: Campo, mensagem: string) {
    setErro(mensagem);
    setInvalido(campo);
    const alvo = { nome: nomeRef, whatsapp: whatsappRef, empresa: empresaRef, especialidade: especialidadeRef }[campo];
    alvo.current?.focus();
  }

  async function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nomeLimpo = nome.trim();
    const empresaLimpa = empresa.trim();
    if (nomeLimpo.length < 2) return falhar("nome", "Informe seu nome.");
    if (!normalizarTelefone(whatsapp)) return falhar("whatsapp", "Informe o WhatsApp com DDD. Pode incluir o +55.");
    if (empresaLimpa.length < 2) return falhar("empresa", "Informe o nome da clínica.");
    if (!(ESPECIALIDADES as readonly string[]).includes(especialidade)) {
      return falhar("especialidade", "Escolha a especialidade.");
    }

    setErro("");
    setInvalido("");
    setEnviando(true);
    const params = new URLSearchParams(window.location.search);

    try {
      const resposta = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nomeLimpo,
          whatsapp,
          empresa: empresaLimpa,
          especialidade,
          source: "lp_clinicas",
          utm_source: params.get("utm_source") || "",
          utm_campaign: params.get("utm_campaign") || "",
          utm_content: params.get("utm_content") || "",
          site,
        }),
      });
      if (resposta.status === 429) {
        setErro("Muitas tentativas. Tente de novo em 1 hora.");
        return;
      }
      const dados = (await resposta.json().catch(() => null)) as { success?: boolean } | null;
      if (!resposta.ok || !dados?.success) {
        setErro("Não foi possível enviar. Tente de novo.");
        return;
      }
      window.fbq?.("track", "Lead");
      const corpo = [
        "Olá! Vim pela página da Kidoo Hub para clínicas.",
        "",
        `Nome: ${nomeLimpo}`,
        `WhatsApp: ${whatsapp.trim()}`,
        `Clínica: ${empresaLimpa}`,
        `Especialidade: ${especialidade}`,
      ].join("\n");
      const url = `https://wa.me/${WHATSAPP_SOFIA}?text=${encodeURIComponent(corpo)}`;
      setLinkWhatsapp(url);
      const janela = window.open(url, "_blank", "noopener,noreferrer");
      if (!janela) window.location.href = url;
    } catch {
      setErro("Não foi possível enviar. Tente de novo.");
    } finally {
      setEnviando(false);
    }
  }

  if (linkWhatsapp) {
    return (
      <div className="rounded-3xl border border-linha bg-white px-6 py-10">
        <p className="font-display text-2xl font-bold tracking-[-0.02em]">Mensagem pronta.</p>
        <p className="mt-3 text-base leading-relaxed text-musgo">
          Abrimos o WhatsApp com a sua mensagem pronta. Se não abriu,{" "}
          <a href={linkWhatsapp} className="underline underline-offset-2" onClick={() => window.fbq?.("track", "Contact")}>
            toque aqui
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form method="post" onSubmit={enviar} noValidate className="flex flex-col gap-3 rounded-3xl border border-linha bg-white p-5 sm:p-6">
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="clinica-site">Site</label>
        <input
          id="clinica-site"
          name="site"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={site}
          onChange={(event) => setSite(event.target.value)}
        />
      </div>
      <label htmlFor="clinica-nome" className="text-sm font-medium">
        Nome
        <input
          ref={nomeRef}
          id="clinica-nome"
          name="nome"
          required
          aria-invalid={invalido === "nome"}
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          className={inputClass}
        />
      </label>
      <label htmlFor="clinica-whatsapp" className="text-sm font-medium">
        WhatsApp
        <input
          ref={whatsappRef}
          id="clinica-whatsapp"
          name="whatsapp"
          type="tel"
          inputMode="tel"
          required
          aria-invalid={invalido === "whatsapp"}
          placeholder="(31) 90000-0000"
          value={whatsapp}
          onChange={(event) => setWhatsapp(event.target.value)}
          className={inputClass}
        />
      </label>
      <label htmlFor="clinica-empresa" className="text-sm font-medium">
        Nome da clínica
        <input
          ref={empresaRef}
          id="clinica-empresa"
          name="empresa"
          required
          aria-invalid={invalido === "empresa"}
          value={empresa}
          onChange={(event) => setEmpresa(event.target.value)}
          className={inputClass}
        />
      </label>
      <label htmlFor="clinica-especialidade" className="text-sm font-medium">
        Especialidade
        <select
          ref={especialidadeRef}
          id="clinica-especialidade"
          name="especialidade"
          required
          aria-invalid={invalido === "especialidade"}
          value={especialidade}
          onChange={(event) => setEspecialidade(event.target.value)}
          className={inputClass}
        >
          <option value="">Escolha</option>
          {ESPECIALIDADES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      {erro ? (
        <p role="alert" className="text-sm text-tinta">
          {erro}
        </p>
      ) : null}
      <p className="text-sm leading-relaxed text-musgo">
        Usamos seus dados só para responder este contato e agendar a conversa. Veja a{" "}
        <Link href="/privacidade" className="underline underline-offset-2">
          Política de Privacidade
        </Link>
        .
      </p>
      <button
        type="submit"
        disabled={enviando}
        className="inline-flex min-h-11 items-center justify-center rounded-full bg-moss px-6 text-sm font-semibold text-white disabled:opacity-60"
      >
        {enviando ? "Enviando…" : "Pedir o Raio-X grátis"}
      </button>
    </form>
  );
}
