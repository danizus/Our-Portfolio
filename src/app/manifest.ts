import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Daniyal & Hassan — AI & Platform Engineers",
    short_name: "Daniyal & Hassan",
    description:
      "Two independent engineers building custom AI chatbots, automated document parsing, multi-agent workflows, and full-stack platforms.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAFA",
    theme_color: "#050505",
  };
}
