"use client";

import { useEffect, useState } from "react";

export function VideoInstitucional() {
  const [src, setSrc] = useState<string>();
  const [vertical, setVertical] = useState(false);

  useEffect(() => {
    const celular = window.matchMedia("(max-width: 767px)").matches;
    setVertical(celular);
    setSrc(celular ? "/video/kidoo-hub-mobile.mp4" : "/video/kidoo-hub-institucional.mp4");
  }, []);

  return (
    <video
      src={src}
      poster="/video/poster.webp"
      preload="none"
      controls
      playsInline
      aria-label="Vídeo institucional da Kidoo Hub"
      className={`rounded-[1.5rem] bg-moss-deep ${
        vertical ? "mx-auto aspect-[9/16] w-[min(100%,24rem)]" : "aspect-video w-full"
      }`}
    />
  );
}
