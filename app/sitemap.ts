import type { MetadataRoute } from "next";

const routes = ["", "/projects", "/experience", "/tools", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: route || "/",
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
