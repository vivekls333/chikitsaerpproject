import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Chikitsa ERP",
    short_name: "Chikitsa",
    description: "The operating system for the modern hospital.",
    start_url: "/",
    display: "standalone",
    background_color: "#04060c",
    theme_color: "#04060c",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/logo-512.png", type: "image/png", sizes: "512x512" },
    ],
  };
}
