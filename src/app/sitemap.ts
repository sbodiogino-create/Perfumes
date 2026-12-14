import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

const BASE_URL = "https://pulso-perfumes.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/tienda`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/nosotros`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/contacto`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${BASE_URL}/producto/${product.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticPages, ...productPages];
}
