import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/venues/raleigh", "/venues/cary", "/about", "/plan-your-visit", "/parking-map", "/vendors", "/performances", "/program", "/sponsors", "/volunteer", "/faq", "/contact"].map(path => ({ url: `https://${SITE.domain}${path}`, priority: path === "" ? 1 : 0.7 }));
}
