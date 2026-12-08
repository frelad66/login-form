import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Подключаем поддержку React к Vite.
export default defineConfig({
  plugins: [react()],
});