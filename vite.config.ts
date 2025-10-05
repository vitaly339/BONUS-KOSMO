import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  root: path.resolve(__dirname, "client"), // ← говорит Vite, где искать index.html
  build: {
    outDir: path.resolve(__dirname, "dist/public"), // ← куда складывать сборку
    emptyOutDir: true,
  },
  plugins: [react()],
});