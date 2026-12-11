import { defineConfig } from "cf/config";

// Workers Builds runs `pnpm build`, then deploys with `pnpm exec cf deploy ./dist`.
export default defineConfig({
  worker: {
    name: "polished-github",
    compatibilityDate: "2026-10-30",
    domains: ["polished-github.vmaerten.fr"],
    workersDev: false,
    previewUrls: true,
    assets: {
      notFoundHandling: "404-page",
    },
  },
});
