import { defineConfig } from "vitest/config";

export default defineConfig({
  define: { __APP_VERSION__: JSON.stringify("test") },
  test: {
    // GitHub의 컴퓨터가 느릴 때 화면 테스트가 5초를 넘기도 한다
    testTimeout: 30000, include: ["src/**/*.test.ts", "src/**/*.test.tsx", "scripts/**/*.test.ts"] },
});
