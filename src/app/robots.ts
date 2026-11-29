import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Permite a Google y otros buscadores revisar todo el sitio
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
