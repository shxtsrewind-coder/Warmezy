import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: '/play/warmezy/', // served at bgameworld.com/play/warmezy/ (see worker.js)
  plugins: [react()],
});
