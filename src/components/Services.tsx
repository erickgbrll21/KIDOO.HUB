import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { AdsVisual, ChatVisual, CodeVisual } from "./ServiceCardVisuals";

type Pillar = {
  id: string;
  index: string;
  tag: string;
  title: string;
  text: string;
  visual: ReactNode;
};

const PILLARS: Pillar[] = [
  {
    id: "automacao",
    index: "01",
    tag: "AUTOMAÇÃO + IA",
    title: "Seu atendimento trabalhando 24 horas por dia.",
    text: "Criamos automações inteligentes para WhatsApp capazes de atender, qualificar e direcionar seus clientes de forma rápida e escalável.",
    visual: <ChatVisual />,
  },
  {
    id: "desenvolvimento",
    index: "02",
    tag: "DESENVOLVIMENTO",
    title: "Transformamos ideias em experiências digitais.",
    text: "Sites, Landing Pages e sistemas desenvolvidos com tecnologia moderna, performance e foco na experiência do usuário.",
    visual: <CodeVisual />,
  },
  {
    id: "trafego",
    index: "03",
    tag: "TRÁFEGO PAGO",
    title: "Colocamos sua empresa na frente das pessoas certas.",
    text: "Estratégias de mídia paga orientadas por dados para gerar tráfego qualificado, oportunidades e crescimento.",
    visual: <AdsVisual />,
  },
];

export function Services() {
  return (
    <section id="solucoes" className="relative py-20 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <SectionLabel index="02">SOLUÇÕES</SectionLabel>
            <h2 className="mt-6 font-display text-[clamp(2rem,8vw,4rem)] leading-[1.05] font-bold tracking-[-0.04em]">
              <span className="block">Um HUB. Diferentes soluções.</span>
              <span className="block text-moss/40">Um único objetivo.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4" delay={120}>
            <p className="text-lg leading-relaxed text-moss/70">
              Construir uma operação digital capaz de atrair, converter e atender melhor.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.index} delay={i * 120} className="h-full">
              <article id={p.id} className="flex h-full flex-col rounded-[1.75rem] border border-moss/12 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-moss/40 hover:shadow-[0_30px_60px_-30px_rgb(53_63_52/0.35)] lg:p-8">
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em]">
                  <span className="text-moss/45">{p.index} —</span>
                  <span className="rounded-full border border-moss/15 px-3 py-1 text-moss/70">
                    {p.tag}
                  </span>
                </div>

                <div className="mt-7 h-52 overflow-hidden rounded-2xl bg-moss/[0.045] p-5">{p.visual}</div>

                <h3 className="mt-8 font-display text-2xl leading-tight font-semibold tracking-[-0.025em]">
                  {p.title}
                </h3>
                <p className="mt-4 leading-relaxed text-moss/65">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
