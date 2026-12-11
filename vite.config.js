import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves docs/ at /darb/, so the base has to match the repo name.
export default defineConfig({
  base: "/darb/",
  plugins: [react()],
  build: {
    outDir: "docs",
    emptyOutDir: true,
  },
});
