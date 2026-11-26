import type { MetadataRoute } from "next";
import { CLINICAS_NO_AR } from "@/lib/site";

const BASE = "https://www.kidoohub.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/contato", "/privacidade"];
  if (CLINICAS_NO_AR) paths.push("/clinicas");
  return paths.map((p) => ({ url: BASE + p, lastModified: new Date() }));
}
