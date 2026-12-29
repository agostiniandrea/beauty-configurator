import { bindings, defineConfig, defineWorker } from "cf/config";

/**
 * One config, two Workers, same pattern as personal-website's
 * cloudflare.config.ts. `mode` comes from `vinext-cloudflare deploy --env`:
 * no flag means production, `--env staging` builds and deploys the staging
 * Worker.
 *
 * Unlike personal-website, there is no KV data cache (no ISR/Contentful here
 * — every page is static data from data/looks.json) and no admin-area or
 * GA4-service-account secrets to declare.
 */
export default defineConfig(({ mode }) => {
  const isStaging = mode === "staging";

  return {
    worker: defineWorker({
      name: isStaging
        ? "beauty-configurator-staging"
        : "beauty-configurator",
      entrypoint: "vinext/server/fetch-handler",
      compatibilityDate: "2026-10-13",
      compatibilityFlags: ["nodejs_compat"],
      assets: { notFoundHandling: "none" },
      domains: isStaging
        ? ["beauty-configurator-dev.agostiniandrea.dev"]
        : ["beauty-configurator.agostiniandrea.dev"],
      env: {
        ASSETS: bindings.assets(),
        IMAGES: bindings.images(),
      },
    }),
  };
});
