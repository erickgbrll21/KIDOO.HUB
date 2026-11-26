"use client";

import type { ReactNode } from "react";

type WhatsAppLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
};

export function WhatsAppLink({ href, className, children, ariaLabel }: WhatsAppLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      onClick={() => window.fbq?.("track", "Contact")}
    >
      {children}
    </a>
  );
}
