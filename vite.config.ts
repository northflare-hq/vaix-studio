import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import vue from "@vitejs/plugin-vue";
import { SITE_URL } from "./site.config";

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

interface IconSet {
  icons: Record<string, { body: string; width?: number; height?: number }>;
  width?: number;
  height?: number;
}

const ICONS_ID = "virtual:site-icons";

/**
 * Embarque les seules icônes nommées dans `src/` (les collections entières pèsent près de 5 Mo).
 * Un nom doit donc y figurer en toutes lettres ; une nouvelle icône demande de relancer `npm run dev`.
 */
const siteIcons: Plugin = {
  name: "site-icons",
  resolveId: (id) => (id === ICONS_ID ? `\0${ICONS_ID}` : undefined),
  load(id) {
    if (id !== `\0${ICONS_ID}`) return undefined;
    const used = new Set<string>();
    for (const file of readdirSync("src", { recursive: true, encoding: "utf8" })) {
      if (!/\.(vue|ts)$/.test(file)) continue;
      const source = readFileSync(join("src", file), "utf8");
      for (const [, prefix, name] of source.matchAll(/['"`](ri|hugeicons)[-:]([a-z0-9-]+)['"`]/g)) {
        used.add(`${prefix}:${name}`);
      }
    }
    const sets = new Map<string, IconSet>();
    const icons: Record<string, { body: string; width: number; height: number }> = {};
    for (const key of [...used].sort()) {
      const [prefix, name] = key.split(":");
      let set = sets.get(prefix);
      if (!set) {
        set = JSON.parse(
          readFileSync(`node_modules/@iconify-json/${prefix}/icons.json`, "utf8"),
        ) as IconSet;
        sets.set(prefix, set);
      }
      const icon = set.icons[name];
      if (!icon) {
        this.warn(`Icône introuvable : ${key}`);
        continue;
      }
      icons[key] = {
        body: icon.body,
        width: icon.width ?? set.width ?? 16,
        height: icon.height ?? set.height ?? 16,
      };
    }
    return `export default ${JSON.stringify(icons)}`;
  },
};

export default defineConfig({
  plugins: [vue(), siteIcons, refuseLegalDrafts],
  base: new URL(SITE_URL).pathname,
  server: {
    port: 1440,
    strictPort: true,
  },
  build: {
    target: "es2020",
  },
});
