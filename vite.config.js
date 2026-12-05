
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/Abdalla-ibrahim-secondry-school/",
  plugins: [react()],
  esbuild: {
    loader: "jsx",
    include: /\.js$/
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        ".js": "jsx"
      }
    }
  },
  server: {
    host: "0.0.0.0"
  }
});
