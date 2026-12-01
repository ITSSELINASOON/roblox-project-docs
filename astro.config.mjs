import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://itsselinasoon.github.io",
  base: "/roblox-project-docs",
  integrations: [starlight({
    title: "Roblox Project Docs",
    description: "A searchable reference for Roblox modules and projects.",
    lastUpdated: true,
    disable404Route: true,
    customCss: ["./src/styles/docs.css"],
    sidebar: [
      { slug: "index" },
      { slug: "contributing" },
      { label: "Projects", items: [
        {
          label: "Voxel World",
          items: [{ autogenerate: { directory: "projects/voxel-world" } }]
        }
      ] }
    ],
    social: [{
      icon: "github",
      label: "GitHub",
      href: "https://github.com/ITSSELINASOON/roblox-project-docs"
    }]
  })]
});

