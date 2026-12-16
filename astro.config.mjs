import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://zyadwalied42-commits.github.io",
  base: "/ALMOSHAKES-TECH./",
  integrations: [mdx()],
  vite: { plugins: [tailwindcss()] },
});
