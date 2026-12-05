import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const allowAllExceptAdmin = {
    allow: "/",
    disallow: ["/admin", "/admin/*"],
  };

  return {
    rules: [
      {
        userAgent: "*",
        ...allowAllExceptAdmin,
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "Claude-SearchBot",
          "PerplexityBot",
          "Applebot",
        ],
        ...allowAllExceptAdmin,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
