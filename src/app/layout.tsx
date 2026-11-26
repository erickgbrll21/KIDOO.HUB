import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Manrope } from "next/font/google";
import { AvisoCookies } from "@/components/AvisoCookies";
import { MetaPixel } from "@/components/MetaPixel";
import { PixelRotas } from "@/components/PixelRotas";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans-face",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const title = "Kidoo Hub | Atendimento com IA no WhatsApp";
const description =
  "IA que responde seus clientes no WhatsApp em segundos, 24 horas, por texto ou áudio. Agenda, confirma e passa para a sua equipe o que é dela.";

const organizacao = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Kidoo Hub",
  legalName: "KIDOO TECNOLOGIA LTDA",
  url: "https://www.kidoohub.com.br",
  logo: "https://www.kidoohub.com.br/marca/kidoo-wordmark-verde.svg",
  sameAs: ["https://www.instagram.com/kidoo.hub/"],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kidoohub.com.br"),
  title: { default: title, template: "%s | Kidoo Hub" },
  description,
  alternates: { canonical: "/" },
  other: { "facebook-domain-verification": "pn7i4n5h8jeahptpkjtpzej7v47q1s" },
  openGraph: {
    title,
    description,
    images: ["/og-image.png"],
    locale: "pt_BR",
    type: "website",
    url: "/",
    siteName: "Kidoo Hub",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2D3D30",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${inter.variable} ${mono.variable} antialiased`}>
      <body>
        {children}
        <WhatsAppButton />
        <MetaPixel />
        <PixelRotas />
        <AvisoCookies />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizacao) }} />
      </body>
    </html>
  );
}
