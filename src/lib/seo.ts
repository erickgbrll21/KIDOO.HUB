import type { Metadata } from "next";

export function metaPagina(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      locale: "pt_BR",
      type: "website",
      siteName: "Kidoo Hub",
      images: ["/og-image.png"],
    },
  };
}
