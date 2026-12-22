import { defineConfig } from "astro/config";
import preact from "@astrojs/preact";
import svelte from "@astrojs/svelte";

import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  integrations: [
  // Enable Preact to support Preact JSX components.
  preact(),
  // Search is currently disabled; React support can be re-enabled with @astrojs/react.
  svelte(), mdx()],
  markdown: {
    shikiConfig: {
      // Choose from Shiki's built-in themes (or add your own)
      // https://github.com/shikijs/shiki/blob/main/docs/themes.md
      theme: "slack-dark",
      // Add custom languages
      // Note: Shiki has countless langs built-in, including .astro!
      // https://github.com/shikijs/shiki/blob/main/docs/languages.md
      langs: ["js", "ts", "svelte"],
      // Enable word wrap to prevent horizontal scrolling
      wrap: true
    }
  },
  vite: {
    optimizeDeps: {
      exclude: ["astro"]
    },
    resolve: {
      noExternal: [
        "@pragmatic-engineering/svelte-form-builder-community",
        "tabulator-tables",
        "@tinymce/tinymce-svelte",
        "svelecte",
        "signature_pad"
      ]
    },
    build: {
      target: "esnext"
    }
  },
  site: "https://svelte-form-builder-docs.vercel.app"
});