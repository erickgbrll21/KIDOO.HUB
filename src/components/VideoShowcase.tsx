import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { VideoInstitucional } from "./VideoInstitucional";

export function VideoShowcase() {
  return (
    <section id="video" className="relative overflow-hidden bg-paper py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionLabel index="01">NOSSA OPERAÇÃO</SectionLabel>
            <h2 className="mt-6 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.05] font-bold tracking-[-0.02em]">
              Veja a Kidoo Hub em operação.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
            <p className="text-lg leading-relaxed text-musgo">
              Em poucos minutos, um atendimento no WhatsApp que responde, agenda e passa para a equipe o que é dela.
            </p>
          </Reveal>
        </div>

        <Reveal delay={180} className="mt-12 lg:mt-16">
          <div className="rounded-[2rem] border border-linha bg-white p-2 sm:p-3 lg:p-4">
            <VideoInstitucional />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
