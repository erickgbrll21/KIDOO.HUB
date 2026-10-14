import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { VideoPlayer } from "./VideoPlayer";

const VIDEO_LABEL = "Vídeo institucional da KIDOO HUB";

export function VideoShowcase() {
  return (
    <section id="video" className="relative overflow-hidden py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionLabel index="01">NOSSA OPERAÇÃO</SectionLabel>
            <h2 className="mt-6 font-display text-[clamp(2rem,8vw,4rem)] leading-[1.05] font-bold tracking-[-0.04em]">
              <span className="block">Veja a KIDOO HUB</span>
              <span className="block text-moss/40">em operação.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
            <p className="text-lg leading-relaxed text-moss/70">
              Em poucos minutos, entenda como conectamos tráfego, desenvolvimento e automação para
              fazer sua empresa crescer no digital.
            </p>
          </Reveal>
        </div>

        <Reveal delay={180} className="mt-12 lg:mt-16">
          <div className="relative rounded-[2rem] border border-moss/12 bg-moss/[0.035] p-2 sm:p-3 lg:p-4">
            <VideoPlayer
              src="/video/kidoo-hub-institucional.mp4"
              label={VIDEO_LABEL}
              className="hidden aspect-video rounded-[1.5rem] lg:block"
            />
            <VideoPlayer
              src="/video/kidoo-hub-mobile.mp4"
              label={VIDEO_LABEL}
              className="mx-auto aspect-[9/16] w-[min(100%,24rem,45svh)] rounded-[1.5rem] lg:hidden"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
