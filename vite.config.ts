import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";

// Plugins
import vue from "@vitejs/plugin-vue";
import Icons from "unplugin-icons/vite";

// Loaders
import { FileSystemIconLoader } from "unplugin-icons/loaders";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    Icons({
      compiler: "vue3",
      customCollections: {
        icon: FileSystemIconLoader("./src/assets/icons"),
      },
    }),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/assets/styles/_variables.scss" as *;`,
      },
    },
  },
});
