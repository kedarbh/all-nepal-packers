import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";
import partytown from "@astrojs/partytown";
import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  site: "https://allnepalmovers.com.np",
  output: "static",
  // Keep spaces between inline elements (Astro 7 strips them by default)
  compressHTML: true,
  vite: {
    build: {
      // Keep the CSS prefixes that older phones and browsers still need
      cssTarget: ["chrome111", "edge111", "firefox114", "safari16.4", "ios16.4"],
    },
  },

  integrations: [
    mdx(),
    // Keep test pages out of the sitemap
    sitemap({ filter: (page) => !page.includes("/test-") }),
    icon({
      iconDir: "src/icons",
    }),

    partytown({
      config: {
        debug: false,
      },
    }),
  ],
});
