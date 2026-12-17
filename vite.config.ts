import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const liveKitUrl = process.env.VITE_LIVEKIT_URL
    || env.VITE_LIVEKIT_URL
    || process.env.LIVEKIT_URL
    || env.LIVEKIT_URL
    || "";

  return {
    server: {
      host: "0.0.0.0",
      port: 5000,
      allowedHosts: true,
    },
    plugins: [
      react(),
    ],
    define: {
      // The LiveKit URL is public client configuration; credentials stay server-side.
      "import.meta.env.VITE_LIVEKIT_URL": JSON.stringify(liveKitUrl),
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    build: {
      chunkSizeWarningLimit: 2000,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes("node_modules")) return;

            if (id.includes("three") || id.includes("@react-three")) {
              return "three-vendor";
            }
            if (id.includes("firebase") || id.includes("@firebase")) {
              return "firebase-vendor";
            }
            if (id.includes("react") || id.includes("react-dom") || id.includes("@tanstack")) {
              return "react-vendor";
            }
            if (id.includes("recharts") || id.includes("lucide-react")) {
              return "ui-vendor";
            }
          }
        },
      },
    },
  };
});
