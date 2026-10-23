import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono, Poppins } from "next/font/google";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const sans = Poppins({
  variable: "--font-sans-face",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const serif = Instrument_Serif({
  variable: "--font-serif-face",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

const description =
  "A KIDOO HUB conecta Inteligência Artificial, desenvolvimento e tráfego pago para construir operações digitais mais inteligentes, eficientes e preparadas para crescer.";

export const metadata: Metadata = {
  metadataBase: new URL("https://kidoohub.com.br"),
  title: "KIDOO HUB — Technology & Growth Hub",
  description,
  openGraph: {
    title: "KIDOO HUB — Technology & Growth Hub",
    description,
    images: ["/og-image.png"],
    locale: "pt_BR",
    type: "website",
    url: "https://kidoohub.com.br",
    siteName: "KIDOO HUB",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#353f34",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${sans.variable} ${mono.variable} ${serif.variable} antialiased`}
    >
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
