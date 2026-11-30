import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// The terminal dashboard (src/tui) as one Node file with its dependencies inside, so learners run it
// with plain `node scripts/tui.mjs`, no npm install. Built next to the web app: npm run build.
export default defineConfig({
  plugins: [react()],
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  ssr: { noExternal: true, target: "node" },
  // Ink loads react-devtools-core only with DEV=true; a stub keeps it out of the bundle.
  resolve: { alias: { "react-devtools-core": fileURLToPath(new URL("src/tui/devtools-stub.ts", import.meta.url)) } },
  build: {
    ssr: "src/tui/main.tsx",
    outDir: "dist-tui",
    emptyOutDir: true,
    sourcemap: false,
    minify: true,
    rollupOptions: {
      output: { entryFileNames: "tui.mjs", codeSplitting: false },
    },
  },
});
