import { defineConfig, type Plugin } from "vite";
import vue from "@vitejs/plugin-vue";

/** Un texte légal inachevé ne doit pas partir en ligne. */
const refuseLegalDrafts: Plugin = {
  name: "refuse-legal-drafts",
  apply: "build",
  enforce: "pre",
  transform(code, id) {
    if (id.includes("/src/legal/") && /\[À (COMPLÉTER|VALIDER|VÉRIFIER)/.test(code)) {
      this.error(`Texte légal inachevé : ${id}`);
    }
  },
};

export default defineConfig({
  plugins: [vue(), refuseLegalDrafts],
  base: "./",
  server: {
    port: 1440,
    strictPort: true,
  },
  build: {
    target: "es2020",
    // Le bundle unique (~4,7 Mo) vient des collections Iconify embarquées en entier :
    // on autorise ce seuil pour ne plus émettre d'avertissement non actionnable au build.
    chunkSizeWarningLimit: 5000,
  },
});
