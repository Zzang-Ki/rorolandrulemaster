import type { PDFDocumentProxy } from "pdfjs-dist/legacy/build/pdf.mjs";
import { useEffect, useRef, useState } from "react";
import { stageScale } from "../app/stage";
import { useStore } from "../app/store";
import { db } from "../core/db";
import type { Game } from "../core/library";
import type { OpenPdf } from "../core/pdf";
import { booksOf } from "../core/rulebooks";
import { fetchBook, savedShelf, ShelfLocked } from "../core/shelf";
import { ko } from "../ko";
import { Chip, Page, Tile } from "../ui/bits";

/** 쪽 하나의 가로(화면 틀 기준 px). 첫 칸은 두 쪽씩 나란히 */
const WIDTHS = [810, 1100, 1640, 2400];
const GAP = 20;
/** 한 쪽을 그리는 가장 큰 가로. 더 크면 패드 메모리가 모자랄 수 있다 */
const MAX_PIXELS = 3200;

/** 이 기기에 넣어 둔 규칙서를 앱 안에서 펼쳐 본다 */
export function RulebookView({ game, onBack }: { game: Game; onBack: () => void }) {
  const books = booksOf(useStore().rulebooks, game.id);
  const [picked, setPicked] = useState<string | null>(null);
  const book = books.find((one) => one.id === picked) ?? books[0];
  const [pdf, setPdf] = useState<OpenPdf | null>(null);
  const [failed, setFailed] = useState("");
  /** 보관함에서 받는 중이면 몇 %인지 */
  const [got, setGot] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [page, setPage] = useState(1);
  const scroller = useRef<HTMLDivElement>(null);
  const t = ko.rulebook;
  const id = book?.id;
  const shelved = !!book?.shelf;

  useEffect(() => {
    if (!id) return;
    let left = false;
    let opened: OpenPdf | undefined;
    setPdf(null);
    setFailed("");
    setGot(null);
    setPage(1);
    void (async () => {
      try {
        const database = await db();
        const [{ openPdf }, file] = await Promise.all([import("../core/pdf"), database.get("rulebookFiles", id)]);
        let bytes = file?.bytes;
        const shelf = savedShelf();
        if (!bytes && book.shelf && shelf) {
          setGot(0);
          bytes = await fetchBook(database, shelf, book, (percent) => !left && setGot(percent));
        }
        if (!bytes) throw new Error("규칙서 파일이 없다");
        if (left) return;
        setGot(null);
        opened = await openPdf(bytes);
        if (left) return opened.close();
        // 접힌 종이를 펼친 것처럼 옆으로 긴 쪽은 처음부터 화면 가득
        setZoom(opened.ratios[0] < 0.8 ? 2 : 1);
        setPdf(opened);
      } catch (error) {
        console.error(error);
        if (!left) setFailed(error instanceof ShelfLocked ? ko.shelf.locked(savedShelf()?.host ?? "") : shelved ? ko.shelf.failed : t.failed);
      }
    })();
    return () => {
      left = true;
      opened?.close();
    };
  }, [id]);

  /** 화면 한가운데에 걸린 쪽 */
  const pageAt = () => {
    const box = scroller.current;
    if (!box) return 1;
    const middle = box.scrollTop + box.clientHeight / 2;
    const all = [...box.querySelectorAll<HTMLElement>(".sheet-page")];
    return Math.max(1, all.filter((one) => one.offsetTop <= middle).length);
  };
  const resize = (next: number) => {
    const at = page;
    setZoom(next);
    requestAnimationFrame(() => {
      const box = scroller.current;
      const target = box?.querySelectorAll<HTMLElement>(".sheet-page")[at - 1];
      if (box && target) box.scrollTo(Math.max(0, (box.scrollWidth - box.clientWidth) / 2), target.offsetTop - GAP);
    });
  };

  return (
    <Page
      title={game.name} sub={!book || book.main ? ko.game.rulebook : `${ko.game.rulebook}, ${book.title}`} onBack={onBack} className="book"
      actions={pdf && (
        <>
          <span className="book-page">{t.page(page, pdf.doc.numPages)}</span>
          <Tile icon="minus" label={t.smaller} disabled={zoom === 0} onClick={() => resize(zoom - 1)} />
          <Tile icon="plus" label={t.bigger} disabled={zoom === WIDTHS.length - 1} onClick={() => resize(zoom + 1)} />
        </>
      )}
    >
      {books.length > 1 && (
        <div className="names book-tabs">{books.map((one) => <Chip key={one.id} on={one.id === book.id} onClick={() => setPicked(one.id)}>{one.title}</Chip>)}</div>
      )}
      <div ref={scroller} className="book-scroll" onScroll={() => setPage(pageAt())}>
        {!book || failed ? <p className="book-message">{failed || t.failed}</p> : !pdf ? <p className="book-message" aria-busy="true">{got === null ? t.opening : ko.shelf.getting(got)}</p> : (
          <div className="book-pages" style={{ width: zoom === 0 ? WIDTHS[0] * 2 + GAP : WIDTHS[zoom], gap: GAP }}>
            {pdf.ratios.map((ratio, index) => <PdfPage key={`${book.id}-${index}`} doc={pdf.doc} number={index + 1} width={WIDTHS[zoom]} ratio={ratio} root={scroller} />)}
          </div>
        )}
      </div>
    </Page>
  );
}

/** 보이는 근처의 쪽만 그리고, 멀어지면 지워서 메모리를 아낀다 */
function PdfPage({ doc, number, width, ratio, root }: { doc: PDFDocumentProxy; number: number; width: number; ratio: number; root: React.RefObject<HTMLDivElement | null> }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { root: root.current, rootMargin: "60% 0px" });
    if (box.current) watch.observe(box.current);
    return () => watch.disconnect();
  }, [root]);

  useEffect(() => {
    if (!near) return;
    let left = false;
    let stop = () => {};
    const canvas = document.createElement("canvas");
    void (async () => {
      const page = await doc.getPage(number);
      if (left) return;
      // 화면 틀이 줄어든 만큼, 기기 화소만큼 맞춰 또렷하게 그린다
      const pixels = Math.min(MAX_PIXELS, Math.round(width * stageScale(window.innerWidth, window.innerHeight) * window.devicePixelRatio));
      const viewport = page.getViewport({ scale: pixels / page.getViewport({ scale: 1 }).width });
      canvas.width = Math.round(viewport.width);
      canvas.height = Math.round(viewport.height);
      const drawing = page.render({ canvas, viewport });
      stop = () => drawing.cancel();
      await drawing.promise;
      if (!left) box.current?.replaceChildren(canvas);
    })().catch((error) => {
      if (!left) console.error(error);
    });
    return () => {
      left = true;
      stop();
    };
  }, [doc, number, near, width]);

  // 멀어진 쪽의 그림은 지운다. 크기만 바꿀 때는 새로 그릴 때까지 옛 그림을 늘려서 보여 준다
  useEffect(() => {
    if (!near) box.current?.replaceChildren();
  }, [near]);

  return <div ref={box} className="sheet-page" role="img" aria-label={ko.rulebook.pageLabel(number)} style={{ width, height: Math.round(width * ratio) }} />;
}
