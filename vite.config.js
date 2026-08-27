import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  // base: "/E-commerce-Landing-view-page/",
  plugins: [react(), tailwindcss()],
});
