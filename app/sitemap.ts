import type { MetadataRoute } from "next";
import { neighborhoods } from "@/lib/data";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

const staticRoutes: { path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/hakkimizda", changeFrequency: "monthly", priority: 0.8 },
  { path: "/gruplar", changeFrequency: "monthly", priority: 0.9 },
  { path: "/kadromuz", changeFrequency: "monthly", priority: 0.8 },
  { path: "/galeri", changeFrequency: "monthly", priority: 0.8 },
  { path: "/yemek-listesi", changeFrequency: "weekly", priority: 0.8 },
  { path: "/ucretler", changeFrequency: "monthly", priority: 0.9 },
  { path: "/sss", changeFrequency: "monthly", priority: 0.8 },
  { path: "/iletisim", changeFrequency: "monthly", priority: 0.9 },
  { path: "/gizlilik-politikasi", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const regionRoutes = neighborhoods.map((n) => ({
    url: `${SITE_URL}/bolgeler/${n.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    ...staticRoutes.map((r) => ({
      url: r.path === "/" ? SITE_URL : `${SITE_URL}${r.path}`,
      lastModified,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...regionRoutes,
  ];
}
