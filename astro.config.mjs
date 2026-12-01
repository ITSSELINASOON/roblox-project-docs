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
          items: [
            { label: "Overview", items: [
              { slug: "projects/voxel-world" },
              { slug: "projects/voxel-world/architecture" },
            ] },
            { label: "Guides", items: [
              { slug: "projects/voxel-world/configuration" },
              { slug: "projects/voxel-world/client-example" },
              { slug: "projects/voxel-world/server-example" },
              { slug: "projects/voxel-world/examples" },
            ] },
            { label: "API", items: [
              { slug: "projects/voxel-world/api" },
              { slug: "projects/voxel-world/unit-api" },
              { slug: "projects/voxel-world/renderer" },
              { slug: "projects/voxel-world/types" },
            ] },
            { label: "Internals", items: [
              { slug: "projects/voxel-world/data-model" },
              { slug: "projects/voxel-world/queries-and-export" },
              { slug: "projects/voxel-world/source-map" },
              { slug: "projects/voxel-world/review-notes" },
            ] },
            { label: "Licensing", items: [
              { slug: "projects/voxel-world/license-info" },
            ] },
          ]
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

