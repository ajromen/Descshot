import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path, {resolve} from "node:path";
import process from "node:process";

const host = process.env.TAURI_DEV_HOST;

export default defineConfig(() => ({
    plugins: [react(), tailwindcss()],

    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },

    clearScreen: false,

    build: {
        assetsInlineLimit: 0,
        sourcemap: false,
        rollupOptions: {
            input: {
                main: resolve(__dirname, "index.html"),
                overlay: resolve(__dirname, "overlay.html"),
                settings: resolve(__dirname, "settings.html")
            },
        },
    },

    server: {
        port: 1420,
        strictPort: true,
        host: host || false,
        hmr: host
            ? {
                protocol: "ws",
                host,
                port: 1421,
            }
            : undefined,
        watch: {
            ignored: ["**/src-tauri/**"],
        },
    },
}));