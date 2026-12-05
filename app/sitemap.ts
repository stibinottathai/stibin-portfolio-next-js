import type { MetadataRoute } from "next";
import { SERVICE_PAGES } from "@/lib/service-pages";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: "2026-12-05",
    },
    {
      url: `${SITE_URL}/digital-marketing`,
      lastModified: "2026-12-05",
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: "2026-12-05",
    },
    ...SERVICE_PAGES.map((service) => ({
      url: `${SITE_URL}/services/${service.slug}`,
      lastModified: service.lastModified,
    })),
  ];
}
