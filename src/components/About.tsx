import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function About() {
  return (
    <section id="sobre" className="relative border-t border-linha bg-paper py-20 lg:py-36">
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:px-10">
        <Reveal className="lg:col-span-6">
          <SectionLabel index="03">SOBRE</SectionLabel>
          <h2 className="mt-6 font-display text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.98] font-bold tracking-[-0.02em]">
            Somos a Kidoo Hub.
          </h2>
          <p className="mt-6 max-w-lg font-display text-2xl leading-snug font-medium tracking-[-0.02em] text-musgo">
            Tecnologia não precisa ser complicada. Precisa responder o cliente.
          </p>
        </Reveal>
        <div className="space-y-5 text-lg leading-relaxed lg:col-span-5 lg:col-start-8 lg:pt-16">
          <Reveal>
            <p>
              A Kidoo Hub cuida do atendimento no WhatsApp: responde em segundos, 24 horas, por texto ou áudio.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p>Agenda, confirma e passa para a sua equipe o que é dela. O valor sai na conversa do Raio-X.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
