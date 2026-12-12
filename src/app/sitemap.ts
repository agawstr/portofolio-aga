import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/projects", "/photography", "/about", "/contact", ...projects.map((p) => `/projects/${p.id}`)];
  return paths.map((p) => ({ url: `https://damar-tyaga.vercel.app${p}` }));
}
