// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    optimizeDeps: {
      // rapier ships WASM; let the browser load it as ESM without pre-bundling
      exclude: ["@react-three/rapier", "@dimforge/rapier3d-compat"],
    },
    ssr: {
      noExternal: ["@react-three/rapier"],
    },
    worker: {
      format: "es",
    },
  },
});
