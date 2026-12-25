import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import { offline } from "./scripts/offline";
import { pdfFiles } from "./scripts/pdfFiles";

// base를 상대 경로로 두면 어느 주소, 어느 하위 폴더에 올려도 그대로 돈다.
export default defineConfig({
  base: "./",
  define: { __APP_VERSION__: JSON.stringify(JSON.parse(readFileSync("package.json", "utf8")).version) },
  plugins: [react(), pdfFiles(), offline()],
  build: { target: "es2022" },
});
