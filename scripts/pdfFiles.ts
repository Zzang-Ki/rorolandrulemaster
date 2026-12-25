import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";

/** pdf.js가 이름으로 찾아 쓰는 파일들. 그림 풀기(wasm)와 한글 글자표만 담는다. */
const WANTED = [
  { dir: "wasm", files: /^(openjpeg|jbig2|qcms_bg)\.wasm$/ },
  { dir: "cmaps", files: /^(Adobe-Korea1|KSC|UniKS).*\.bcmap$/ },
];
const root = join(process.cwd(), "node_modules", "pdfjs-dist");
const list = () => WANTED.flatMap(({ dir, files }) => readdirSync(join(root, dir)).filter((name) => files.test(name)).map((name) => `${dir}/${name}`));

/** 결과 폴더의 pdf/ 아래에 넣는다. 오프라인 목록에는 scripts/offline.ts가 알아서 담는다. */
export function pdfFiles(): Plugin {
  return {
    name: "rulma-pdf-files",
    generateBundle() {
      for (const file of list()) this.emitFile({ type: "asset", fileName: `pdf/${file}`, source: readFileSync(join(root, file)) });
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const file = list().find((one) => request.url?.split("?")[0].endsWith(`/pdf/${one}`));
        if (!file) return next();
        response.end(readFileSync(join(root, file)));
      });
    },
  };
}
