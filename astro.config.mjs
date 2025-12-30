// @ts-check
import { defineConfig } from "astro/config";

import preact from "@astrojs/preact";
import icon from "astro-icon";

import starlight from "@astrojs/starlight";

// https://astro.build/config
export default defineConfig({
  vite: {
    server: {
      watch: {
        // Ignora la cartella che contiene i post
        ignored: ["**/src/blog/**"],
      },
    },
  },
  integrations: [preact(), icon(), starlight({ title: "blog" })],
});
