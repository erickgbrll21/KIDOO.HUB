import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ClinicasForm } from "@/components/ClinicasForm";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { DepoisDoPreco, ForaDoHorario } from "@/components/WhyHub";
import { metaPagina } from "@/lib/seo";
import { CLINICAS_NO_AR, CONTACT, whatsappClinicas } from "@/lib/site";

export const metadata: Metadata = {
  ...metaPagina(
    "/clinicas",
    "Atendimento no WhatsApp para clínicas",
    "A Kidoo Hub responde os pacientes da sua clínica no WhatsApp em segundos, 24 horas, por texto ou áudio.",
  ),
  robots: CLINICAS_NO_AR ? { index: true, follow: true } : { index: false, follow: false },
};

const sombra = "shadow-[0_10px_24px_-18px_rgb(53_63_52/0.5)]";
const card =
  "flex h-full flex-col rounded-[1.75rem] border border-moss/12 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-moss/40 hover:shadow-[0_30px_60px_-30px_rgb(53_63_52/0.35)] lg:p-8";

function Check({ className = "h-2.5 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 10" className={className} aria-hidden>
      <path d="m1 5 3.5 3.5L11 2M7 8.5 13.5 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Bolha({ lado, hora, children }: { lado: "paciente" | "sofia"; hora: string; children: ReactNode }) {
  const sofia = lado === "sofia";
  return (
    <div
      className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug ${
        sofia ? "ml-auto rounded-tr-sm bg-moss text-white" : "rounded-tl-sm bg-white text-tinta"
      }`}
    >
      {children}
      <span className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${sofia ? "text-white/55" : "text-moss/40"}`}>
        {hora}
        {sofia ? <Check className="h-2.5 w-4 text-verde-claro" /> : null}
      </span>
    </div>
  );
}

function CelularSofia() {
  return (
    <div className="relative mx-auto w-full max-w-[320px]" aria-hidden>
      <div className="absolute -inset-10 rounded-full bg-folha/25 blur-3xl" />
      <div className="relative overflow-hidden rounded-[2.4rem] border-[7px] border-moss-deep bg-paper shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)]">
        <div className="flex items-center gap-3 bg-moss px-4 pt-6 pb-3 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 font-display text-sm font-bold">S</span>
          <span>
            <span className="block text-sm font-semibold">Sofia · Clínica</span>
            <span className="flex items-center gap-1.5 text-[11px] text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-verde-claro" />
              online agora
            </span>
          </span>
        </div>
        <div className="space-y-2.5 bg-moss/[0.05] px-3 py-4">
          <p className="mx-auto w-fit rounded-full bg-white px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-moss/50">SÁB · 23:12</p>
          <div className="rise" style={{ "--delay": "200ms" } as CSSProperties}>
            <Bolha lado="paciente" hora="23:12">Oi! Tem horário para avaliação essa semana?</Bolha>
          </div>
          <div className="rise" style={{ "--delay": "700ms" } as CSSProperties}>
            <Bolha lado="sofia" hora="23:12">Oi! Tenho quinta às 10h ou sexta às 15h. Qual fica melhor?</Bolha>
          </div>
          <div className="rise" style={{ "--delay": "1200ms" } as CSSProperties}>
            <Bolha lado="paciente" hora="23:13">Quinta às 10h, por favor.</Bolha>
          </div>
          <div className="rise" style={{ "--delay": "1700ms" } as CSSProperties}>
            <Bolha lado="sofia" hora="23:13">Agendado! Te mando a confirmação um dia antes.</Bolha>
          </div>
        </div>
      </div>
      <div className={`absolute -bottom-5 -left-4 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-[12px] font-semibold text-moss sm:-left-10 ${sombra}`}>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-folha text-white">
          <Check className="h-2.5 w-3.5" />
        </span>
        Consulta marcada fora do horário
      </div>
    </div>
  );
}

function FaltaSemAviso() {
  const horarios = [
    { hora: "09:00", nome: "Avaliação", estado: "ok" },
    { hora: "10:00", nome: "Retorno", estado: "ok" },
    { hora: "11:00", nome: "Não apareceu", estado: "vago" },
    { hora: "14:00", nome: "Procedimento", estado: "ok" },
  ];
  return (
    <div className="flex h-full flex-col gap-2" aria-hidden>
      {horarios.map((h) => (
        <div
          key={h.hora}
          className={`flex items-center gap-3 rounded-xl px-3 py-2 ${
            h.estado === "vago" ? "border border-dashed border-moss/30 bg-transparent" : `bg-white ${sombra}`
          }`}
        >
          <span className="font-mono text-[11px] text-moss/45">{h.hora}</span>
          <span className={`flex-1 text-[12px] font-semibold ${h.estado === "vago" ? "text-moss/45 line-through" : ""}`}>{h.nome}</span>
          <span
            className={`rounded-full px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] uppercase ${
              h.estado === "vago" ? "bg-moss/[0.06] text-moss/50" : "bg-folha/15 text-folha"
            }`}
          >
            {h.estado === "vago" ? "vago" : "ok"}
          </span>
        </div>
      ))}
    </div>
  );
}

const DORES = [
  {
    index: "01",
    tag: "FORA DO HORÁRIO",
    titulo: "A mensagem chega quando a recepção já fechou.",
    texto: "À noite e no fim de semana o paciente escreve, espera e marca em outro lugar.",
    visual: <ForaDoHorario />,
  },
  {
    index: "02",
    tag: "DEPOIS DO PREÇO",
    titulo: "O paciente some quando a resposta demora.",
    texto: "Quem pergunta o valor está decidindo agora. Horas depois, a conversa já esfriou.",
    visual: <DepoisDoPreco />,
  },
  {
    index: "03",
    tag: "FALTA SEM AVISO",
    titulo: "O horário fica vago e ninguém é chamado.",
    texto: "Falta e desmarcação deixam buraco na agenda, e a fila de espera nem fica sabendo.",
    visual: <FaltaSemAviso />,
  },
];

function IconeRaio() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
    </svg>
  );
}

function IconeAgenda() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" />
    </svg>
  );
}

function IconeRetorno() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

const PASSOS = [
  {
    titulo: "Responde em segundos",
    texto: "24 horas, por texto ou áudio, no WhatsApp que a clínica já usa.",
    icone: <IconeRaio />,
  },
  {
    titulo: "Agenda e confirma",
    texto: "Marca o horário, lembra o paciente e confirma a presença.",
    icone: <IconeAgenda />,
  },
  {
    titulo: "Devolve o horário vago",
    texto: "Quando alguém falta ou desmarca, a vaga volta a ser oferecida.",
    icone: <IconeRetorno />,
  },
];

const FAQ = [
  {
    p: "É inteligência artificial?",
    r: "O primeiro atendimento é. Se a pessoa pedir, a conversa passa para alguém da clínica.",
  },
  {
    p: "Passa para a recepção?",
    r: "Sim. O que é da equipe, como dúvida clínica, encaixe ou decisão, vai para a recepção.",
  },
  {
    p: "Funciona no WhatsApp da clínica?",
    r: "Sim. O atendimento acontece no número que a clínica já usa.",
  },
  {
    p: "E a proteção de dados?",
    r: "O tratamento segue a nossa Política de Privacidade. O valor do serviço sai na conversa do Raio-X.",
  },
];

export default function ClinicasPage() {
  return (
    <main className="bg-paper text-tinta">
      {/* Topo */}
      <section className="relative isolate overflow-hidden bg-moss-deep text-white">
        <div className="bg-grid-light mask-fade pointer-events-none absolute inset-0" aria-hidden />
        <div className="pointer-events-none absolute -top-40 -right-40 h-[32rem] w-[32rem] rounded-full bg-folha/20 blur-3xl" aria-hidden />

        <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pt-7 pb-20 sm:px-8 lg:min-h-[100svh] lg:grid-cols-12 lg:items-center lg:px-10 lg:py-16">
          <div className="lg:col-span-7">
            <img src="/marca/kidoo-wordmark-branco.svg" alt="Kidoo Hub" className="h-8 w-auto" />
            <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold tracking-[0.08em] text-white/80 uppercase lg:mt-14">
              <span className="h-1.5 w-1.5 rounded-full bg-verde-claro" />
              Para clínicas de saúde e estética
            </p>
            <h1 className="mt-5 max-w-[15ch] font-display text-[clamp(2.1rem,7vw,4.4rem)] leading-[1.03] font-extrabold tracking-[-0.035em]">
              Paciente sem resposta <span className="text-white/45">é horário que não volta.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
              A Sofia responde em segundos, 24 horas, por texto ou áudio. Agenda, confirma e devolve para a recepção o que é dela.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <WhatsAppLink
                href={whatsappClinicas}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lima px-6 text-base font-bold text-moss transition-transform hover:-translate-y-0.5"
              >
                Falar com a Sofia agora
                <span aria-hidden>→</span>
              </WhatsAppLink>
              <a
                href="#raio-x"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Prefiro deixar meus dados
              </a>
            </div>
          </div>

          <div className="pb-6 lg:col-span-5">
            <CelularSofia />
          </div>
        </div>
      </section>

      {/* Dores */}
      <section className="relative py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-8">
              <SectionLabel index="01">O QUE ACONTECE HOJE</SectionLabel>
              <h2 className="mt-6 font-display text-[clamp(2rem,6vw,4rem)] leading-[1.05] font-bold tracking-[-0.04em]">
                <span className="block">A agenda perde paciente</span>
                <span className="block text-moss/40">no próprio WhatsApp.</span>
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-4" delay={120}>
              <p className="text-lg leading-relaxed text-moss/70">
                Não é falta de procura. É mensagem que chega na hora errada e espera demais.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {DORES.map((d, i) => (
              <Reveal key={d.index} delay={i * 120} className="h-full">
                <article className={card}>
                  <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em]">
                    <span className="text-moss/45">{d.index} —</span>
                    <span className="rounded-full border border-moss/15 px-3 py-1 text-moss/70">{d.tag}</span>
                  </div>
                  <div className="mt-7 h-52 overflow-hidden rounded-2xl bg-moss/[0.045] p-5">{d.visual}</div>
                  <h3 className="mt-8 font-display text-2xl leading-tight font-semibold tracking-[-0.025em]">{d.titulo}</h3>
                  <p className="mt-4 leading-relaxed text-moss/65">{d.texto}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="relative overflow-hidden border-t border-moss/10 py-20 lg:py-32">
        <div className="bg-grid mask-fade pointer-events-none absolute inset-0 opacity-60" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionLabel index="02">COMO FUNCIONA</SectionLabel>
            <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,6vw,4rem)] leading-[1.05] font-bold tracking-[-0.04em]">
              <span className="block">Três passos.</span>
              <span className="block text-moss/40">Nenhuma conversa esquecida.</span>
            </h2>
          </Reveal>

          <div className="relative mt-14">
          <span className="absolute top-[3.25rem] right-[16%] left-[16%] hidden border-t-[1.5px] border-dashed border-moss/30 lg:block" aria-hidden />
          <ol className="relative grid gap-5 lg:grid-cols-3">
            {PASSOS.map((passo, i) => (
              <Reveal key={passo.titulo} as="li" delay={i * 150} className="relative">
                <div className="flex h-full flex-col items-start rounded-[1.75rem] border border-moss/12 bg-white p-6 lg:items-center lg:p-8 lg:text-center">
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-moss text-white">
                    {passo.icone}
                    <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full border border-moss/15 bg-paper font-mono text-[10px] font-bold text-moss">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-6 font-display text-2xl leading-tight font-semibold tracking-[-0.025em]">{passo.titulo}</h3>
                  <p className="mt-3 leading-relaxed text-moss/65">{passo.texto}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          </div>
        </div>
      </section>

      {/* Relatório e garantia */}
      <section className="border-t border-moss/10 py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionLabel index="03">O QUE VOCÊ RECEBE</SectionLabel>
            <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,6vw,4rem)] leading-[1.05] font-bold tracking-[-0.04em]">
              <span className="block">Você vê o que voltou</span>
              <span className="block text-moss/40">para a agenda.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <article className="relative h-full overflow-hidden rounded-[1.75rem] bg-moss p-6 text-white lg:p-10">
                <div className="bg-grid-light pointer-events-none absolute inset-0" aria-hidden />
                <div className="relative">
                  <p className="font-mono text-[11px] tracking-[0.2em] text-white/60">RELATÓRIO DO MÊS</p>
                  <h3 className="mt-4 max-w-md font-display text-3xl leading-tight font-semibold tracking-[-0.025em]">
                    Todo mês, o valor recuperado em reais.
                  </h3>
                  <p className="mt-3 max-w-md leading-relaxed text-white/75">
                    Horários que iam ficar vagos e voltaram a ser preenchidos, conversas atendidas fora do expediente e confirmações feitas.
                  </p>

                  <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.06] p-5" aria-hidden>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white/70">Recuperado no mês</span>
                      <span className="h-3 w-24 rounded-full bg-white/20" />
                    </div>
                    <div className="mt-5 flex h-24 items-end gap-2">
                      {[34, 48, 40, 62, 55, 78, 70, 92].map((h, i) => (
                        <span
                          key={i}
                          className={`flex-1 rounded-t-md ${i === 7 ? "bg-verde-claro" : "bg-white/20"}`}
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] text-white/60">
                      <span>Horários de volta</span>
                      <span>Fora do horário</span>
                      <span>Confirmações</span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={120}>
              <article className="flex h-full flex-col rounded-[1.75rem] border border-moss/12 bg-white p-6 lg:p-10">
                <p className="font-mono text-[11px] tracking-[0.2em] text-moss/45">GARANTIA</p>
                <div className="mt-8 flex items-center gap-5">
                  <span className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-[1.5px] border-dashed border-moss/30">
                    <span className="flex h-[4.5rem] w-[4.5rem] flex-col items-center justify-center rounded-full bg-moss text-white">
                      <span className="font-display text-2xl leading-none font-extrabold">60</span>
                      <span className="mt-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase">dias</span>
                    </span>
                  </span>
                  <h3 className="font-display text-3xl leading-tight font-semibold tracking-[-0.025em]">Garantia de 60 dias.</h3>
                </div>
                <p className="mt-6 leading-relaxed text-moss/65">
                  O combinado sai na conversa do Raio-X, antes de qualquer contratação. Você sabe exatamente o que esperar.
                </p>
                <div className="min-h-6 flex-1" />
                <a href="#raio-x" className="mt-6 flex min-h-12 items-center justify-between border-t border-moss/10 pt-6 text-[15px] font-medium">
                  Pedir o Raio-X grátis
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-moss/20">→</span>
                </a>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-moss/10 py-20 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-5">
            <SectionLabel index="04">PERGUNTAS</SectionLabel>
            <h2 className="mt-6 font-display text-[clamp(2rem,6vw,3.4rem)] leading-[1.05] font-bold tracking-[-0.04em]">
              <span className="block">Antes de falar</span>
              <span className="block text-moss/40">com a Sofia.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={120}>
            <div className="space-y-3">
              {FAQ.map((item) => (
                <details key={item.p} className="group rounded-2xl border border-moss/12 bg-white px-5 open:border-moss/30">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
                    {item.p}
                    <span
                      aria-hidden
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-moss/20 text-moss transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-5 leading-relaxed text-moss/65">{item.r}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Raio-X */}
      <section id="raio-x" className="px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-moss-deep text-white">
          <div className="bg-grid-light mask-fade pointer-events-none absolute inset-0" aria-hidden />
          <div className="pointer-events-none absolute -bottom-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-folha/20 blur-3xl" aria-hidden />
          <div className="relative grid gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-14 lg:py-20">
            <Reveal className="lg:col-span-6">
              <SectionLabel index="05" tone="light">
                RAIO-X GRÁTIS
              </SectionLabel>
              <h2 className="mt-6 font-display text-[clamp(2rem,6vw,3.6rem)] leading-[1.05] font-bold tracking-[-0.04em]">
                <span className="block">Teste agora:</span>
                <span className="block text-white/45">fale com a Sofia.</span>
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75">
                Ela mesma te atende. Se preferir, deixe seus dados e a gente chama para o Raio-X do atendimento. Sem preço nesta página.
              </p>
              <WhatsAppLink
                href={whatsappClinicas}
                className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-base font-bold text-moss transition-transform hover:-translate-y-0.5"
              >
                Falar com a Sofia agora
                <span aria-hidden>→</span>
              </WhatsAppLink>
            </Reveal>
            <div className="text-tinta lg:col-span-5 lg:col-start-8">
              <p className="mb-4 font-display text-2xl font-semibold tracking-[-0.025em] text-white">Prefere deixar os dados?</p>
              <ClinicasForm />
            </div>
          </div>
        </div>
      </section>

      <footer className="px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:px-2">
          <img src="/marca/kidoo-wordmark-verde.svg" alt="Kidoo Hub" className="h-7 w-auto self-start" />
          <p className="text-sm leading-relaxed text-musgo">
            © 2026 Kidoo Hub · KIDOO TECNOLOGIA LTDA · CNPJ 69.251.326/0001-98 ·{" "}
            <Link href="/privacidade" className="underline underline-offset-2">
              Política de Privacidade
            </Link>
            {" · "}
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              Instagram
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
