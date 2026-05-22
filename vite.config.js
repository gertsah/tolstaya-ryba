import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Базовый путь: в проде сайт живёт в подпапке GitHub Pages
// (https://gertsah.github.io/tolstaya-ryba/), в dev — в корне.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/tolstaya-ryba/" : "/",
  plugins: [react(), tailwindcss()],
}));
