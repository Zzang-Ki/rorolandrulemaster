import { useRef, useState } from "react";
import { useShelf, useShelfActions } from "../app/shelf";
import { useStore } from "../app/store";
import { keepStorage } from "../core/db";
import { addRulebooks, assignRulebook, removeRulebooks, type AddResult } from "../core/rulebooks";
import { ko } from "../ko";
import { SettingRow, Sheet } from "./bits";

const mb = (bytes: number) => `${Math.max(1, Math.round(bytes / 1e6))}MB`;

/** 설정의 "한글 규칙서" 칸: 여러 PDF나 ZIP을 한 번에 넣는다. main이면 버튼이 주황색 */
export function RulebookPanel({ main }: { main: boolean }) {
  const { games, rulebooks: every, write } = useStore();
  const t = ko.rulebook;
  // 보관함에 있는 것은 위 줄(ShelfRow)에서 따로 센다
  const rulebooks = every.filter((book) => !book.shelf);
  const input = useRef<HTMLInputElement>(null);
  const abort = useRef<AbortController>(undefined);
  const [progress, setProgress] = useState<{ done: number; all: number } | null>(null);
  const [result, setResult] = useState<AddResult | null>(null);

  const known = rulebooks.filter((book) => games.some((game) => game.id === book.gameId));
  const lost = rulebooks.filter((book) => !known.includes(book));
  // 결과 창을 띄운 채로 게임을 고르거나 빼면 숫자도 따라 바뀐다
  const added = rulebooks.filter((book) => result?.added.some((one) => one.id === book.id));
  const opened = new Set(added.filter((book) => known.includes(book)).map((book) => book.gameId)).size;
  const size = rulebooks.reduce((sum, book) => sum + book.size, 0);

  const add = async (files: File[]) => {
    if (!files.length) return;
    abort.current = new AbortController();
    setProgress({ done: 0, all: 0 });
    void keepStorage();
    let done: AddResult | undefined;
    await write(async (database) => {
      done = await addRulebooks(database, files, games, new Date().toISOString(), (count, all) => setProgress({ done: count, all }), abort.current?.signal);
    });
    setProgress(null);
    if (done) setResult(done);
  };
  const assign = (id: string, gameId: string) => {
    const game = games.find((one) => one.id === gameId);
    if (game) void write((database) => assignRulebook(database, id, game));
  };

  return (
    <section className="panel">
      <h2>{t.title}</h2>
      <ShelfRow />
      <SettingRow title={rulebooks.length ? t.have(new Set(known.map((book) => book.gameId)).size, rulebooks.length, mb(size)) : t.none} body={t.body}>
        <button className={`button${main ? " primary" : ""}`} onClick={() => input.current?.click()}>{t.add}</button>
        <input
          ref={input} type="file" multiple hidden accept=".pdf,.zip,application/pdf,application/zip" aria-label={t.add}
          onChange={(event) => { const picked = [...(event.target.files ?? [])]; event.target.value = ""; void add(picked); }}
        />
      </SettingRow>
      <p className="panel-note">{t.warning}</p>
      {lost.length > 0 && <Lost books={lost} games={games} onPick={assign} onRemove={(id) => void write((database) => removeRulebooks(database, [id]))} />}

      {progress && (
        <Sheet title={t.adding} onClose={() => abort.current?.abort()}>
          <p className="book-count" role="status">{progress.all ? t.progress(progress.done + 1, progress.all) : t.looking}</p>
          <progress className="book-bar" max={progress.all || 1} value={progress.done} />
          <p>{t.addingBody}</p>
        </Sheet>
      )}
      {result && !progress && (
        <Sheet title={added.length ? t.added(added.length) : t.nothing} onClose={() => setResult(null)}>
          <ul className="status">
            {opened > 0 && <li className="good">{t.addedGames(opened)}</li>}
            {result.foreign > 0 && <li>{t.foreign(result.foreign)}</li>}
            {result.stopped && <li>{t.stopped}</li>}
            {result.full && <li>{t.full}</li>}
            {result.broken.length > 0 && <li>{t.broken(result.broken.join(", "))}</li>}
          </ul>
          {lost.length > 0 && <Lost books={lost} games={games} onPick={assign} onRemove={(id) => void write((database) => removeRulebooks(database, [id]))} />}
        </Sheet>
      )}
    </section>
  );
}

/** 비밀번호 걸린 보관함과의 연결. 주소는 공개 저장소에 적을 수 없어서 연결한 기기에서만 보인다. 끊기는 "지우기" 칸에 있다 */
function ShelfRow() {
  const { games, rulebooks } = useStore();
  const shelf = useShelf();
  const { sync } = useShelfActions();
  const t = ko.shelf;
  if (!shelf) return <SettingRow title={t.off} body={t.how}>{null}</SettingRow>;
  const opened = new Set(rulebooks.filter((book) => book.shelf && games.some((game) => game.id === book.gameId)).map((book) => book.gameId)).size;
  return (
    <SettingRow title={t.have(opened)} body={shelf.state === "ok" ? t.others(shelf.host) : shelf.state === "locked" ? t.locked(shelf.host) : t.offline} status>
      {shelf.state !== "ok" && <button className="button" onClick={() => void sync()}>{t.again}</button>}
    </SettingRow>
  );
}

function Lost({ books, games, onPick, onRemove }: { books: { id: string; fileName: string }[]; games: { id: string; name: string }[]; onPick: (id: string, gameId: string) => void; onRemove: (id: string) => void }) {
  const t = ko.rulebook;
  return (
    <div className="book-lost">
      <b>{t.lost}</b>
      {books.map((book) => (
        <div key={book.id} className="row">
          <span>{book.fileName}</span>
          <select className="field" aria-label={t.which(book.fileName)} value="" onChange={(event) => (event.target.value === "-" ? onRemove(book.id) : onPick(book.id, event.target.value))}>
            <option value="" disabled>{t.pick}</option>
            {games.map((game) => <option key={game.id} value={game.id}>{game.name}</option>)}
            <option value="-">{t.drop}</option>
          </select>
        </div>
      ))}
    </div>
  );
}
