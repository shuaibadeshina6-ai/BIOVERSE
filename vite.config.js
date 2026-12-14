import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      registerType: "autoUpdate",

      includeAssets: [],

      manifest: {
        id: "/",
        name: "BIOVERSE",
        short_name: "Bioverse",
        description:
          "Explore Life. Understand Science. An interactive Life Sciences learning and research platform.",

        theme_color: "#073b2b",
        background_color: "#073b2b",

        display: "standalone",
        orientation: "portrait",
        start_url: "/",
        scope: "/",

        categories: [
          "education",
          "science",
          "productivity"
        ],

        icons: [
          {
            src: "/bioverse-icon-192.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "/bioverse-icon-512.png",
            sizes: "512x512",
            type: "image/png"
          },
          {
            src: "/bioverse-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable"
          }
        ]
      },

      workbox: {
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,

        navigateFallback: "index.html",

        navigateFallbackDenylist: [
          /^\/rest\/v1\//,
          /^\/auth\/v1\//,
          /^\/functions\/v1\//
        ]
      }
    })
  ],

  server: {
    host: "0.0.0.0",
    port: 5173
  },

  build: {
    outDir: "dist",
    sourcemap: false
  }
});