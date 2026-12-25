import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import type { Plugin } from "vite";

/** 오프라인에 필요 없는 파일: 옛날 글꼴 형식, 링크 미리보기 그림, 지도 파일 */
const SKIP = [/\.woff$/, /\.map$/, /^og-image\.png$/, /^sw\.js$/];

export function precacheList(files: string[]): string[] {
  return ["./", ...files.filter((file) => file !== "index.html" && !SKIP.some((rule) => rule.test(file))).sort().map((file) => `./${file}`)];
}

function walk(dir: string, root = dir): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path, root) : [relative(root, path).replaceAll("\\", "/")];
  });
}

/** 빌드가 끝나면 결과 폴더의 모든 파일 목록을 서비스 워커에 적어, 한 번 열면 전부 기기에 남게 한다. */
export function offline(): Plugin {
  let outDir = "dist";
  return {
    name: "rulma-offline",
    apply: "build",
    configResolved(config) {
      outDir = join(config.root, config.build.outDir);
    },
    writeBundle: {
      order: "post",
      sequential: true,
      async handler() {
        const files = walk(outDir);
        const hash = createHash("sha256");
        for (const file of files.sort()) if (file !== "sw.js") hash.update(file).update(readFileSync(join(outDir, file)));
        const template = readFileSync(join(process.cwd(), "scripts", "sw.template.js"), "utf8");
        const code = template
          .replace("__VERSION__", hash.digest("hex").slice(0, 12))
          .replace("__FILES__", JSON.stringify(precacheList(files)));
        const { writeFileSync } = await import("node:fs");
        writeFileSync(join(outDir, "sw.js"), code);
      },
    },
  };
}
