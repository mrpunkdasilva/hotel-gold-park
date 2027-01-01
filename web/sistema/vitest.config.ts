import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "force-single-react",
      enforce: "pre",
      resolveId(source) {
        if (source === "react") {
          return path.resolve(__dirname, "node_modules/react/index.js");
        }
        if (source === "react/jsx-runtime") {
          return path.resolve(__dirname, "node_modules/react/jsx-runtime.js");
        }
        if (source === "react/jsx-dev-runtime") {
          return path.resolve(__dirname, "node_modules/react/jsx-dev-runtime.js");
        }
        if (source === "react-dom") {
          return path.resolve(__dirname, "node_modules/react-dom/index.js");
        }
        if (source === "react-dom/client") {
          return path.resolve(__dirname, "node_modules/react-dom/client.js");
        }
        return null;
      },
    },
  ],
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@api": path.resolve(__dirname, "../../api/src"),
      react: path.resolve(__dirname, "node_modules/react"),
      "react-dom": path.resolve(__dirname, "node_modules/react-dom"),
      "react/jsx-runtime": path.resolve(__dirname, "node_modules/react/jsx-runtime"),
      "react/jsx-dev-runtime": path.resolve(__dirname, "node_modules/react/jsx-dev-runtime"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    exclude: ["node_modules/**", ".next/**", "dist/**", "e2e/**"],
    testTimeout: 20_000,
    server: {
      deps: {
        inline: true,
      },
    },
    deps: {
      optimizer: {
        web: {
          enabled: true,
          include: ["@opalacorp/ametista"],
        },
      },
    },
  },
});
