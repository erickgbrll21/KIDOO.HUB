"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CHAVE = "kidoo_cookies";
const SEIS_MESES = 182 * 24 * 60 * 60 * 1000;

function lerEscolha(): "aceito" | "recusado" | null {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (!bruto) return null;
    const { v, t } = JSON.parse(bruto) as { v?: string; t?: number };
    if (v !== "aceito" && v !== "recusado") return null;
    if (typeof t !== "number" || Date.now() - t > SEIS_MESES) return null;
    return v;
  } catch {
    return null;
  }
}

export function AvisoCookies() {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    setAberto(lerEscolha() === null);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("cookies-abertos", aberto);
    return () => document.body.classList.remove("cookies-abertos");
  }, [aberto]);

  function escolher(v: "aceito" | "recusado") {
    try {
      localStorage.setItem(CHAVE, JSON.stringify({ v, t: Date.now() }));
    } catch {
      /* navegador sem armazenamento */
    }
    if (v === "aceito") window.fbq?.("consent", "grant");
    setAberto(false);
  }

  if (!aberto) return null;

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed inset-x-0 bottom-0 z-[60] flex flex-col gap-3 border-t border-white/15 bg-moss px-5 py-4 text-sm text-white sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="max-w-3xl leading-relaxed">
        Usamos cookies para medir visitas e anúncios.{" "}
        <Link href="/privacidade" className="underline underline-offset-2">
          Saiba mais
        </Link>
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => escolher("recusado")}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-white px-4 text-sm font-semibold sm:flex-none"
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={() => escolher("aceito")}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-white px-4 text-sm font-semibold sm:flex-none"
        >
          Aceitar
        </button>
      </div>
    </div>
  );
}
