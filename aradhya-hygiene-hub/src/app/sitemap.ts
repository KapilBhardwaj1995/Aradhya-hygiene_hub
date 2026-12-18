import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { const base = process.env.NEXT_PUBLIC_SITE_URL; if (!base) return []; return ["", "/products", "/packages", "/offers", "/who-we-serve", "/how-it-works", "/contact", "/privacy"].map(path => ({ url: `${base.replace(/\/$/, "")}${path}`, changeFrequency: "weekly", priority: path ? 0.7 : 1 })); }
