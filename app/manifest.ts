import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Stibin Augustine — Freelance Developer & Digital Marketer",
    short_name: "Stibin Augustine",
    description:
      "Portfolio and freelance services of Stibin Augustine — Full-Stack Web Developer, Flutter App Engineer, AI Developer & SEO/Digital Marketing Specialist in Dubai, UAE.",
    start_url: "/",
    display: "standalone",
    background_color: "#060a14",
    theme_color: "#22d3ee",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
