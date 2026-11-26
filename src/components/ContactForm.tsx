"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { cnpjValido, formatarCnpj } from "@/lib/cnpj";
import { GARGALOS, SEGMENTOS, VOLUMES } from "@/lib/lead-opcoes";
import { CONTACT } from "@/lib/site";
import { normalizarTelefone } from "@/lib/telefone";

const inputClass =
  "mt-1 w-full rounded-xl border border-moss/15 bg-white px-3 py-2 text-sm text-tinta outline-none transition-colors placeholder:text-musgo focus:border-moss";

const optionClass =
  "flex cursor-pointer items-start gap-2 rounded-xl border border-white/70 bg-white/92 px-3 py-2 text-start text-sm leading-snug text-tinta transition-colors has-checked:border-white has-checked:bg-white";

type Campo = "nome" | "whatsapp" | "empresa" | "segmento" | "cnpj" | "gargalos";

export function ContactForm() {
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [segmento, setSegmento] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [gargalos, setGargalos] = useState<string[]>([]);
  const [volume, setVolume] = useState("");
  const [site, setSite] = useState("");
  const [erro, setErro] = useState("");
  const [invalido, setInvalido] = useState<Campo | "">("");
  const [enviando, setEnviando] = useState(false);
  const [linkWhatsapp, setLinkWhatsapp] = useState("");

  const nomeRef = useRef<HTMLInputElement>(null);
  const whatsappRef = useRef<HTMLInputElement>(null);
  const empresaRef = useRef<HTMLInputElement>(null);
  const segmentoRef = useRef<HTMLSelectElement>(null);
  const cnpjRef = useRef<HTMLInputElement>(null);
  const gargaloRef = useRef<HTMLInputElement>(null);

  const alternarGargalo = (item: string) => {
    setGargalos((atual) => (atual.includes(item) ? atual.filter((opcao) => opcao !== item) : [...atual, item]));
  };

  function falhar(campo: Campo, mensagem: string) {
    setErro(mensagem);
    setInvalido(campo);
    const alvo = {
      nome: nomeRef,
      whatsapp: whatsappRef,
      empresa: empresaRef,
      segmento: segmentoRef,
      cnpj: cnpjRef,
      gargalos: gargaloRef,
    }[campo];
    alvo.current?.focus();
  }

  const enviar = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nomeLimpo = nome.trim();
    const empresaLimpa = empresa.trim();
    const telefone = normalizarTelefone(whatsapp);
    if (nomeLimpo.length < 2) {
      falhar("nome", "Informe seu nome.");
      return;
    }
    if (!telefone) {
      falhar("whatsapp", "Informe o WhatsApp com DDD. Pode incluir o +55.");
      return;
    }
    if (empresaLimpa.length < 2) {
      falhar("empresa", "Informe o nome da empresa.");
      return;
    }
    if (!(SEGMENTOS as readonly string[]).includes(segmento)) {
      falhar("segmento", "Escolha o segmento.");
      return;
    }
    if (cnpj.trim() && !cnpjValido(cnpj)) {
      falhar("cnpj", "Confira o CNPJ ou deixe o campo em branco.");
      return;
    }
    if (gargalos.length === 0) {
      falhar("gargalos", "Marque pelo menos um gargalo.");
      return;
    }
    setErro("");
    setInvalido("");
    setEnviando(true);

    try {
      const resposta = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nomeLimpo,
          whatsapp,
          empresa: empresaLimpa,
          segmento,
          gargalos,
          volume: volume || null,
          cnpj: cnpj.trim() || null,
          source: "site_contato",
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
      window.gtag?.("event", "generate_lead", { event_category: "Engajamento", event_label: empresaLimpa });

      const corpo = [
        "Olá, Kidoo Hub! Vim pelo site.",
        "",
        `Nome: ${nomeLimpo}`,
        `WhatsApp comercial: ${whatsapp.trim()}`,
        `Empresa: ${empresaLimpa}`,
        `Segmento: ${segmento}`,
        cnpj.trim() ? `CNPJ: ${cnpj}` : null,
        "",
        "Principal gargalo:",
        ...gargalos.map((item) => `- ${item}`),
        "",
        `Volume de atendimentos/dia: ${volume || "não informado"}`,
      ]
        .filter((linha) => linha !== null)
        .join("\n");
      const url = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(corpo)}`;
      setLinkWhatsapp(url);
      const janela = window.open(url, "_blank", "noopener,noreferrer");
      if (!janela) window.location.href = url;
    } catch {
      setErro("Não foi possível enviar. Tente de novo.");
    } finally {
      setEnviando(false);
    }
  };

  if (linkWhatsapp) {
    return (
      <div className="rounded-[1.75rem] border border-white/20 bg-white/10 px-6 py-10 sm:px-8">
        <p className="font-display text-2xl font-bold tracking-[-0.02em] text-white">Mensagem pronta.</p>
        <p className="mt-3 text-start text-base leading-relaxed text-white/85">
          Abrimos o WhatsApp com a sua mensagem pronta. Se não abriu,{" "}
          <a
            href={linkWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
            onClick={() => window.fbq?.("track", "Contact")}
          >
            toque aqui
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form method="post" onSubmit={enviar} noValidate className="flex flex-col gap-3">
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="site">Site</label>
        <input id="site" name="site" type="text" tabIndex={-1} autoComplete="off" value={site} onChange={(e) => setSite(e.target.value)} />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label htmlFor="contato-nome" className="text-sm font-medium text-white">
          Nome <span className="font-normal text-white/70">(obrigatório)</span>
          <input
            ref={nomeRef}
            id="contato-nome"
            name="nome"
            type="text"
            autoComplete="name"
            required
            aria-invalid={invalido === "nome"}
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            className={inputClass}
          />
        </label>
        <label htmlFor="contato-whatsapp" className="text-sm font-medium text-white">
          WhatsApp comercial <span className="font-normal text-white/70">(obrigatório)</span>
          <input
            ref={whatsappRef}
            id="contato-whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-invalid={invalido === "whatsapp"}
            placeholder="(31) 90000-0000"
            value={whatsapp}
            onChange={(event) => setWhatsapp(event.target.value)}
            className={inputClass}
          />
        </label>
      </div>

      <label htmlFor="contato-empresa" className="block text-sm font-medium text-white">
        Nome da empresa <span className="font-normal text-white/70">(obrigatório)</span>
        <input
          ref={empresaRef}
          id="contato-empresa"
          name="empresa"
          type="text"
          autoComplete="organization"
          required
          aria-invalid={invalido === "empresa"}
          value={empresa}
          onChange={(event) => setEmpresa(event.target.value)}
          className={inputClass}
        />
      </label>

      <label htmlFor="contato-segmento" className="block text-sm font-medium text-white">
        Segmento <span className="font-normal text-white/70">(obrigatório)</span>
        <select
          ref={segmentoRef}
          id="contato-segmento"
          name="segmento"
          required
          aria-invalid={invalido === "segmento"}
          value={segmento}
          onChange={(event) => setSegmento(event.target.value)}
          className={inputClass}
        >
          <option value="">Escolha</option>
          {SEGMENTOS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label htmlFor="contato-cnpj" className="block text-sm font-medium text-white">
        CNPJ da empresa <span className="font-normal text-white/70">(opcional)</span>
        <input
          ref={cnpjRef}
          id="contato-cnpj"
          name="cnpj"
          type="text"
          autoComplete="off"
          aria-invalid={invalido === "cnpj"}
          aria-describedby="contato-cnpj-ajuda"
          placeholder="00.000.000/0000-00"
          value={cnpj}
          onChange={(event) => setCnpj(formatarCnpj(event.target.value))}
          className={inputClass}
        />
        <span id="contato-cnpj-ajuda" className="mt-1 block text-start text-xs leading-relaxed text-white/75">
          Informe caso deseje um diagnóstico prévio com dados da sua operação.
        </span>
      </label>

      <fieldset className="flex flex-col gap-1.5" aria-invalid={invalido === "gargalos"}>
        <legend className="text-sm font-medium text-white">
          Qual é o seu principal gargalo hoje? <span className="font-normal text-white/70">(obrigatório)</span>
        </legend>
        <span className="text-start text-xs leading-relaxed text-white/75">Pode marcar mais de uma opção.</span>
        {GARGALOS.map((item, index) => (
          <label key={item} className={optionClass}>
            <input
              ref={index === 0 ? gargaloRef : undefined}
              type="checkbox"
              name="gargalo"
              value={item}
              checked={gargalos.includes(item)}
              onChange={() => alternarGargalo(item)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-moss"
            />
            <span>{item}</span>
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium text-white">
          Volume aproximado de atendimentos por dia <span className="font-normal text-white/70">(opcional)</span>
        </legend>
        <div className="mt-1.5 grid gap-1.5 sm:grid-cols-3">
          {VOLUMES.map((item) => (
            <label key={item} className={optionClass}>
              <input
                type="radio"
                name="volume"
                value={item}
                checked={volume === item}
                onChange={() => setVolume(item)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-moss"
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {erro ? (
        <p role="alert" className="text-start text-sm text-white">
          {erro}
        </p>
      ) : null}

      <p className="rounded-xl bg-paper px-3 py-2 text-sm leading-relaxed text-musgo">
        Usamos seus dados só para responder este contato e agendar a conversa. Veja a{" "}
        <Link href="/privacidade" className="underline underline-offset-2">
          Política de Privacidade
        </Link>
        .
      </p>

      <button
        type="submit"
        disabled={enviando}
        className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-moss transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto"
      >
        {enviando ? "Enviando…" : "Enviar mensagem"}
      </button>
    </form>
  );
}
