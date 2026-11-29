import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Lista de páginas del sitio para los buscadores (solo hay una)
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: new Date() },
  ];
}
