export const WHATSAPP_SOFIA = "5531975531340";

export const CONTACT = {
  whatsappNumber: WHATSAPP_SOFIA,
  whatsapp: `https://wa.me/${WHATSAPP_SOFIA}?text=${encodeURIComponent("Olá, Kidoo Hub!")}`,
  email: "mailto:contato@kidoohub.com.br?subject=Solicita%C3%A7%C3%A3o%20de%20contato",
  instagram: "https://www.instagram.com/kidoo.hub/",
  linkedin: "https://linkedin.com/company/kidoohub",
};

export const TEXTO_CLINICAS = "Olá! Vim pela página da Kidoo Hub para clínicas.";

export const whatsappClinicas = `https://wa.me/${WHATSAPP_SOFIA}?text=${encodeURIComponent(TEXTO_CLINICAS)}`;

/** A página existe para teste. Só entra no índice quando o Pedro confirmar a Sofia. */
export const CLINICAS_NO_AR = false;

export const NAV = [
  { label: "Por que agora", href: "/#por-que-hub" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Contato", href: "/contato" },
];
