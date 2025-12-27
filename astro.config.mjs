// @ts-check
import { defineConfig } from "astro/config";

import preact from "@astrojs/preact";

// https://astro.build/config
export default defineConfig({
  vite: {
    server: {
      watch: {
        // Ignora la cartella che contiene i post 
        ignored: ["**/blog/blog/**"],
      },
    },
  },
  integrations: [preact()],
});
