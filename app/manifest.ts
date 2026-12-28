import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Poddy Media",
    short_name: "Poddy Media",
    description: "Thoughtful apps for everyday life.",
    start_url: "/",
    display: "standalone",
    background_color: "#080d17",
    theme_color: "#080d17",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }]
  };
}
