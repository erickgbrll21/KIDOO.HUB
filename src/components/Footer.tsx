import Link from "next/link";
import { Logo } from "./Logo";
import { WhatsAppLink } from "./WhatsAppLink";
import { CONTACT } from "@/lib/site";

const NAV = [
  { label: "Por que agora", href: "/#por-que-hub" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Contato", href: "/contato" },
  { label: "Política de Privacidade", href: "/privacidade" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-paper pt-16 lg:pt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo className="h-11 w-auto" />
            <p className="mt-6 max-w-sm text-base leading-relaxed text-musgo">
              Atendimento no WhatsApp que responde, agenda e passa para a equipe o que é dela.
            </p>
          </div>

          <nav className="lg:col-span-4" aria-label="Rodapé">
            <p className="text-xs font-semibold tracking-[0.08em] text-musgo">NAVEGAÇÃO</p>
            <ul className="mt-6 grid gap-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-11 items-center text-sm text-tinta">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.08em] text-musgo">REDES</p>
            <ul className="mt-6 space-y-1">
              <li>
                <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm text-tinta">
                  Instagram
                </a>
              </li>
              <li>
                <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm text-tinta">
                  LinkedIn
                </a>
              </li>
              <li>
                <WhatsAppLink href={CONTACT.whatsapp} className="inline-flex min-h-11 items-center text-sm text-tinta">
                  WhatsApp
                </WhatsAppLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-linha py-6 text-sm leading-relaxed text-musgo">
          <p>
            © 2026 Kidoo Hub · KIDOO TECNOLOGIA LTDA · CNPJ 69.251.326/0001-98 ·{" "}
            <Link href="/privacidade" className="underline underline-offset-2">
              Política de Privacidade
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
