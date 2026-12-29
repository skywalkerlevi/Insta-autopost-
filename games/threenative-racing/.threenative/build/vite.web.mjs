import { defineConfig, loadConfigFromFile, mergeConfig } from "vite";
import { createWebBrandPlugin } from "/home/user/Insta-autopost-/games/threenative-racing/node_modules/.pnpm/create-threenative@0.2.49_@threenative+assets@0.3.46_@threenative+core@0.3.44_@threenat_eaef2d0272b5cd51938772ecc3d05701/node_modules/create-threenative/dist/index.js";

const root = "/home/user/Insta-autopost-/games/threenative-racing";
const assets = "/home/user/Insta-autopost-/games/threenative-racing/public";
export default defineConfig(async ({ command, mode }) => {
  const own = (await loadConfigFromFile({ command, mode }, undefined, root))?.config ?? {};
  if (!(own.plugins ?? []).flat(Infinity).some((plugin) => plugin?.name === "threenative-web-brand"))
    own.plugins = [...(own.plugins ?? []), createWebBrandPlugin()];
  own.build = { target: "es2022", ...own.build };
  return mergeConfig(own, own.publicDir === undefined ? { publicDir: assets } : {});
});

