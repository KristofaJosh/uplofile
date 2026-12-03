import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";
import viteTsconfigPaths from "vite-tsconfig-paths";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  ssr: { noExternal: ["posthog-js", "@posthog/react"] },
  // react-pdf is only reached through a lazy import, so pre-bundle it to stop
  // Vite from re-optimizing and reloading the page the first time it loads.
  optimizeDeps: { include: ["react-pdf"] },
  plugins: [tailwindcss(), reactRouter(), svgr(), viteTsconfigPaths()],
});
