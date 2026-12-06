# ITS_SELINASOON's Project Documentation.

Public, multi-project documentation portal built with Astro Starlight. The first project section documents the VoxelWorld module. Each project has its own section under `src/content/docs/projects/`, while navigation, search, theme, and deployment stay shared.

## Local development

Requires Node.js 22.23.4 or newer and npm.

~~~powershell
npm ci
npm run dev
~~~

Build the static site with `npm run build`; the output is written to `dist/`.

## Documentation structure

- `src/content/docs/index.mdx` — portal landing page.
- `src/content/docs/projects/voxel-world/` — VoxelWorld docs: overview, getting started, concepts, configuration,
  blocks, `guides/` (editing, reading, queries, rendering, saving, client/server), `api/` (module, world, chunks,
  chunk renderer, types), recipes, limits, and license.
- `src/styles/docs.css` — theme adjustments that retain Starlight's navigation and reading layout.
- `.github/workflows/deploy.yml` — GitHub Pages build and deployment.

To add another project, create `src/content/docs/projects/<project>/index.mdx`, add its pages in the same directory, and add a project entry to the sidebar in `astro.config.mjs`. Use project-relative links within each section and include source provenance, APIs, data contracts, usage examples, and known limitations where applicable.

The public documentation repository is `ITSSELINASOON/roblox-project-docs`. The Roblox implementation belongs in the separate private `ITSSELINASOON/voxel-world` repository.
