import { cloudflare } from "@cloudflare/vite-plugin";
import { imagesOptimizer } from "@vinext/cloudflare/images/images-optimizer";
import vinext from "vinext";
import { defineConfig } from "vite";

// No ISR/data cache binding here (unlike personal-website): this app has no
// Contentful/revalidate usage, every page is pure static data from
// data/looks.json, so there is nothing for a KV data cache to help with.
// next/image optimization still goes through Cloudflare Images.
export default defineConfig({
  plugins: [
    vinext({
      images: { optimizer: imagesOptimizer() },
    }),
    cloudflare({ viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] } }),
  ],
});
