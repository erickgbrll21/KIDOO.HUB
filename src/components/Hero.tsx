import Link from "next/link";
import heroBg from "../../public/hero/hero-bg.png";
import heroBgMobile from "../../public/hero/hero-bg-mobile.png";

export function Hero() {
  return (
    <section
      id="topo"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-start overflow-hidden bg-moss lg:items-center"
    >
      <picture>
        <source media="(max-width: 1023px)" srcSet={heroBgMobile.src} />
        <img src={heroBg.src} alt="" className="absolute inset-0 h-full w-full object-cover object-[center_bottom] lg:object-center" />
      </picture>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-36 bg-gradient-to-t from-paper via-paper/75 to-transparent sm:h-44" aria-hidden />

      <div className="hero-copy relative z-10 ml-0 flex w-full max-w-[46rem] flex-col items-start px-5 pt-28 pb-12 sm:px-8 lg:px-14 lg:py-28">
        <div
          className="pointer-events-none absolute -inset-x-8 -top-24 bottom-[-42%] bg-[linear-gradient(180deg,rgb(20_24_21/0.96)_0%,rgb(20_24_21/0.9)_58%,transparent_100%)] lg:inset-y-[-18%] lg:right-auto lg:bottom-auto lg:-left-14 lg:w-[130%] lg:bg-[linear-gradient(90deg,rgb(20_24_21/0.97)_0%,rgb(20_24_21/0.92)_48%,rgb(20_24_21/0.62)_78%,transparent_100%)]"
          aria-hidden
        />
        <h1
          id="hero-title"
          className="relative max-w-[16ch] font-display text-[clamp(2.4rem,7vw,4.4rem)] leading-[1.05] font-extrabold tracking-[-0.02em] text-white"
        >
          Nenhuma mensagem sem resposta no seu WhatsApp.
        </h1>
        <p className="relative mt-5 max-w-md text-base leading-relaxed text-white">
          Uma IA que responde seus clientes em segundos, 24 horas, por texto ou áudio. Agenda, confirma e passa para a sua equipe o que é dela.
        </p>
        <div className="relative mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/contato"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-base font-bold text-moss"
          >
            Raio-X do atendimento grátis
          </Link>
          <a href="#por-que-hub" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/50 px-5 text-sm font-semibold text-white">
            Por que agora
          </a>
        </div>
      </div>
    </section>
  );
}
