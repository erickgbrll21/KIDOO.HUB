// Número interno de alertas. Trocar whatsappNumber por WHATSAPP_SOFIA
// só no dia em que o Pedro avisar que a Sofia está ligada.
export const WHATSAPP_SOFIA = "5531975531340";

export const CONTACT = {
  whatsappNumber: "5531995870862",
  whatsapp: "https://wa.me/5531995870862?text=Ol%C3%A1%2C%20Kidoo%20Hub!",
  email: "mailto:contato@kidoohub.com.br?subject=Solicita%C3%A7%C3%A3o%20de%20contato",
  instagram: "https://www.instagram.com/kidoo.hub/",
  linkedin: "https://linkedin.com/company/kidoohub",
};

export const TEXTO_CLINICAS = "Olá! Vim pela página da Kidoo Hub para clínicas.";

export const whatsappClinicas = `https://wa.me/${WHATSAPP_SOFIA}?text=${encodeURIComponent(TEXTO_CLINICAS)}`;

/** A página existe para teste. Só entra no índice quando o Pedro confirmar a Sofia. */
export const CLINICAS_NO_AR = false;

export const NAV = [
  { label: "Como funciona", href: "/#como-opera" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Contato", href: "/contato" },
];
