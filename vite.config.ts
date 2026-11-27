import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const page = (name: string) => fileURLToPath(new URL(name, import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: page("./index.html"),
        services: page("./services.html"),
        projects: page("./projects.html"),
        products: page("./products.html")
      }
    }
  }
});