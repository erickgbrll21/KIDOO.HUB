"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function PixelRotas() {
  const pathname = usePathname();
  const primeira = useRef(true);
  useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    window.fbq?.("track", "PageView");
  }, [pathname]);
  return null;
}
