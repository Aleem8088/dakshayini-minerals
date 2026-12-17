import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const pages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/products", priority: 0.9 },
  { path: "/plants", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/process", priority: 0.6 },
  { path: "/contact", priority: 0.8 },
  { path: "/payment", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: `${SITE.url}${p.path === "/" ? "" : p.path}`,
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
