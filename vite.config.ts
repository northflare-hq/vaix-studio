import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  base: "./",
  server: {
    port: 1430,
    strictPort: true,
  },
  build: {
    target: "es2020",
    // Le bundle unique (~4,7 Mo) vient des collections Iconify embarquées en entier :
    // on autorise ce seuil pour ne plus émettre d'avertissement non actionnable au build.
    chunkSizeWarningLimit: 5000,
  },
});
