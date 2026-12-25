import { getDocument, GlobalWorkerOptions, type PDFDocumentProxy } from "pdfjs-dist/legacy/build/pdf.mjs";
import PdfWorker from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?worker";

// 이 파일은 규칙서를 처음 펼칠 때만 불러온다(무겁다).
const folder = (name: string) => new URL(`./pdf/${name}/`, document.baseURI).href;

export interface OpenPdf {
  doc: PDFDocumentProxy;
  /** 쪽마다 가로를 1로 봤을 때의 세로 */
  ratios: number[];
  close: () => void;
}

export async function openPdf(bytes: ArrayBuffer): Promise<OpenPdf> {
  GlobalWorkerOptions.workerPort ??= new PdfWorker();
  const task = getDocument({ data: new Uint8Array(bytes), wasmUrl: folder("wasm"), cMapUrl: folder("cmaps"), cMapPacked: true });
  const doc = await task.promise;
  const ratios = await Promise.all(
    Array.from({ length: doc.numPages }, async (_, index) => {
      const { width, height } = (await doc.getPage(index + 1)).getViewport({ scale: 1 });
      return height / width;
    }),
  );
  return { doc, ratios, close: () => void task.destroy() };
}
