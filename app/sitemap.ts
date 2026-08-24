import type { MetadataRoute } from "next";

const SITE_URL = "https://fabiorola.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/projetos", "/biblioteca", "/trabalhar-comigo", "/contacto"];
  return paths.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
}
