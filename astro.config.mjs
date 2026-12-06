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
      { label: "Voxel World", items: [
        { slug: "projects/voxel-world" },
        { slug: "projects/voxel-world/getting-started" },
        { slug: "projects/voxel-world/concepts" },
        { slug: "projects/voxel-world/configuration" },
        { slug: "projects/voxel-world/blocks" },
        { label: "Guides", items: [
          { slug: "projects/voxel-world/guides/editing" },
          { slug: "projects/voxel-world/guides/reading" },
          { slug: "projects/voxel-world/guides/queries" },
          { slug: "projects/voxel-world/guides/rendering" },
          { slug: "projects/voxel-world/guides/saving" },
          { slug: "projects/voxel-world/guides/client-server" },
        ] },
        { label: "API reference", items: [
          { slug: "projects/voxel-world/api/module" },
          { slug: "projects/voxel-world/api/world" },
          { slug: "projects/voxel-world/api/chunks" },
          { slug: "projects/voxel-world/api/chunk-renderer" },
          { slug: "projects/voxel-world/api/types" },
        ] },
        { slug: "projects/voxel-world/recipes" },
        { slug: "projects/voxel-world/limits" },
        { slug: "projects/voxel-world/license-info" },
      ] },
    ],
    social: [{
      icon: "github",
      label: "GitHub",
      href: "https://github.com/ITSSELINASOON/roblox-project-docs"
    }]
  })]
});
