import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

function Check({ lido = false }: { lido?: boolean }) {
  return (
    <svg viewBox="0 0 18 10" className={`h-2.5 w-4 ${lido ? "text-folha" : "text-moss/35"}`} aria-hidden>
      <path d="m1 5 3.5 3.5L11 2M7 8.5 13.5 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ForaDoHorario() {
  return (
    <div className="flex h-full flex-col justify-between" aria-hidden>
      <div className="flex items-center justify-between font-mono text-[11px] text-moss/45">
        <span>SÁB · 23:47</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-moss/25" />
          loja fechada
        </span>
      </div>
      <div className="space-y-2.5">
        <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-[13px] shadow-[0_10px_24px_-18px_rgb(53_63_52/0.5)]">
          Oi! Vocês atendem amanhã?
          <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-moss/40">
            23:47 <Check />
          </span>
        </div>
        <div className="max-w-[70%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-[13px] shadow-[0_10px_24px_-18px_rgb(53_63_52/0.5)]">
          Alguém aí?
          <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-moss/40">
            00:12 <Check />
          </span>
        </div>
      </div>
      <span className="self-start rounded-full border border-dashed border-moss/25 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-moss/50 uppercase">
        Sem resposta
      </span>
    </div>
  );
}

export function DepoisDoPreco() {
  return (
    <div className="flex h-full flex-col justify-end gap-2.5 text-[13px]" aria-hidden>
      <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 shadow-[0_10px_24px_-18px_rgb(53_63_52/0.5)]">
        Quanto custa a avaliação?
      </div>
      <div className="flex items-center gap-2 py-1 font-mono text-[10px] tracking-[0.12em] text-moss/40 uppercase">
        <span className="h-px flex-1 bg-moss/15" />
        horas depois
        <span className="h-px flex-1 bg-moss/15" />
      </div>
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-moss px-3.5 py-2.5 text-white">
        Oi! Desculpe a demora, segue o valor…
        <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/55">
          visualizado <Check lido />
        </span>
      </div>
      <span className="self-start rounded-full border border-dashed border-moss/25 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-moss/50 uppercase">
        Cliente sumiu
      </span>
    </div>
  );
}

const CONVERSAS = [
  { nome: "Agendamento", msg: "Consigo remarcar para…", n: 4 },
  { nome: "Novo contato", msg: "Vocês aceitam cartão?", n: 2 },
  { nome: "Confirmação", msg: "Vou sim, até amanhã", n: 1 },
  { nome: "Orçamento", msg: "Me manda os horários", n: 3 },
];

function EquipeNoLimite() {
  return (
    <div className="flex h-full flex-col gap-2" aria-hidden>
      {CONVERSAS.map((c) => (
        <div key={c.nome} className="flex items-center gap-3 rounded-xl bg-white px-3 py-2 shadow-[0_10px_24px_-18px_rgb(53_63_52/0.5)]">
          <span className="h-7 w-7 shrink-0 rounded-full bg-moss/10" />
          <span className="min-w-0 flex-1">
            <span className="block text-[12px] font-semibold">{c.nome}</span>
            <span className="block truncate text-[11px] text-moss/50">{c.msg}</span>
          </span>
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-folha px-1.5 text-[10px] font-bold text-white">
            {c.n}
          </span>
        </div>
      ))}
    </div>
  );
}

type Ponto = {
  index: string;
  tag: string;
  titulo: string;
  texto: string;
  visual: ReactNode;
};

const PONTOS: Ponto[] = [
  {
    index: "01",
    tag: "FORA DO HORÁRIO",
    titulo: "A mensagem chega quando ninguém está olhando.",
    texto: "À noite e no fim de semana o cliente escreve, espera e procura outro lugar.",
    visual: <ForaDoHorario />,
  },
  {
    index: "02",
    tag: "DEPOIS DO PREÇO",
    titulo: "O cliente some quando a resposta demora.",
    texto: "Quem pergunta o valor está decidindo agora. Horas depois, a conversa já esfriou.",
    visual: <DepoisDoPreco />,
  },
  {
    index: "03",
    tag: "EQUIPE NO LIMITE",
    titulo: "Um WhatsApp para atender, agendar e apagar incêndio.",
    texto: "A equipe divide o dia entre o balcão e o celular, e alguém sempre fica esperando.",
    visual: <EquipeNoLimite />,
  },
];

const RESPOSTA = ["Responde em segundos", "24 horas por dia", "Texto ou áudio"];

export function WhyHub() {
  return (
    <section id="por-que-hub" className="relative border-t border-moss/10 py-20 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <SectionLabel index="04">POR QUE AGORA</SectionLabel>
            <h2 className="mt-6 font-display text-[clamp(2rem,8vw,4rem)] leading-[1.05] font-bold tracking-[-0.04em]">
              <span className="block">A resposta não pode</span>
              <span className="block text-moss/40">esperar o expediente.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4" delay={120}>
            <p className="text-lg leading-relaxed text-moss/70">
              Todo dia, conversas que viraram venda em outro lugar começaram no seu WhatsApp.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {PONTOS.map((p, i) => (
            <Reveal key={p.index} delay={i * 120} className="h-full">
              <article className="flex h-full flex-col rounded-[1.75rem] border border-moss/12 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-moss/40 hover:shadow-[0_30px_60px_-30px_rgb(53_63_52/0.35)] lg:p-8">
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em]">
                  <span className="text-moss/45">{p.index} —</span>
                  <span className="rounded-full border border-moss/15 px-3 py-1 text-moss/70">{p.tag}</span>
                </div>

                <div className="mt-7 h-52 overflow-hidden rounded-2xl bg-moss/[0.045] p-5">{p.visual}</div>

                <h3 className="mt-8 font-display text-2xl leading-tight font-semibold tracking-[-0.025em]">
                  {p.titulo}
                </h3>
                <p className="mt-4 leading-relaxed text-moss/65">{p.texto}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={360}>
          <div className="mt-5 flex flex-col gap-6 rounded-[1.75rem] bg-moss px-6 py-7 text-white lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <p className="font-display text-2xl leading-tight font-semibold tracking-[-0.025em]">
              Com a Kidoo Hub, ninguém fica sem resposta.
            </p>
            <ul className="flex flex-wrap gap-2">
              {RESPOSTA.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/20 px-4 py-2 font-mono text-[11px] tracking-[0.12em] text-white/85 uppercase"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
