import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "path";

/*
 * Node 25+ ships its own Web Storage. Without --localstorage-file its global
 * `localStorage` is undefined, and because the global already exists, jsdom's
 * working one never replaces it: every test that touches storage fails.
 * Turning Node's off lets jsdom's through. Older Node (CI runs 22) has
 * nothing to turn off, so the flag is only passed where it is needed.
 */
const nodeMajor = Number(process.versions.node.split(".")[0]);
const execArgv = nodeMajor >= 25 ? ["--no-experimental-webstorage"] : [];

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    pool: "forks",
    poolOptions: {
      forks: { execArgv },
    },
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
