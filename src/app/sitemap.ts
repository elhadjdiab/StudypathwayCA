import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

const pages: Array<{
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}> = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/etudier", priority: 0.9, changeFrequency: "monthly" },
  { path: "/admission", priority: 0.9, changeFrequency: "monthly" },
  { path: "/logement", priority: 0.8, changeFrequency: "monthly" },
  { path: "/cout-de-la-vie", priority: 0.8, changeFrequency: "monthly" },
  { path: "/villes", priority: 0.8, changeFrequency: "monthly" },
  { path: "/culture", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.4, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: `${siteUrl}${page.path === "/" ? "" : page.path}`,
    lastModified: "2026-12-05",
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
