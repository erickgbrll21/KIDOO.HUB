"use client";

import { useRef, useState } from "react";

type VideoPlayerProps = {
  src: string;
  label: string;
  className?: string;
};

export function VideoPlayer({ src, label, className = "" }: VideoPlayerProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function play() {
    setStarted(true);
    ref.current?.play();
  }

  return (
    <div className={`group relative overflow-hidden bg-moss-deep ${className}`}>
      {/* #t fragment makes mobile browsers paint the first frame as a poster. */}
      <video
        ref={ref}
        src={`${src}#t=0.1`}
        preload="metadata"
        playsInline
        controls={started}
        onEnded={() => setStarted(false)}
        aria-label={label}
        className="h-full w-full object-cover"
      />

      {!started && (
        <button
          type="button"
          onClick={play}
          aria-label={`Assistir: ${label}`}
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[linear-gradient(180deg,rgb(22_28_21/0.15)_0%,rgb(22_28_21/0.55)_100%)] text-white"
        >
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-moss shadow-[0_20px_50px_-15px_rgb(0_0_0/0.6)] transition-transform duration-300 group-hover:scale-105 lg:h-24 lg:w-24">
            <span className="pulse-ring absolute inset-0 rounded-full border border-white" aria-hidden />
            <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-8 w-8 lg:h-9 lg:w-9" aria-hidden>
              <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.2-6.86a1 1 0 0 0 0-1.72L9.5 4.28A1 1 0 0 0 8 5.14Z" />
            </svg>
          </span>
          <span className="rounded-full bg-[#161c15]/50 px-4 py-2 font-mono text-[11px] tracking-[0.2em] backdrop-blur-sm">
            ASSISTIR VÍDEO
          </span>
        </button>
      )}
    </div>
  );
}
