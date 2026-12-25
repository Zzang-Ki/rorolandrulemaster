import { useRef, useState } from "react";
import { useStore } from "../app/store";
import { keepStorage } from "../core/db";
import { addRulebooks, assignRulebook, removeRulebooks, type AddResult } from "../core/rulebooks";
import { ko } from "../ko";
import { Sheet } from "./bits";

const mb = (bytes: number) => `${Math.max(1, Math.round(bytes / 1e6))}MB`;

/** 설정의 "한글 규칙서" 칸: 여러 PDF나 ZIP을 한 번에 넣는다 */
export function RulebookPanel() {
  const { games, rulebooks, write, toast } = useStore();
  const t = ko.rulebook;
  const input = useRef<HTMLInputElement>(null);
  const abort = useRef<AbortController>(undefined);
  const [progress, setProgress] = useState<{ done: number; all: number } | null>(null);
  const [result, setResult] = useState<AddResult | null>(null);
  const [asking, setAsking] = useState(false);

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
  const clear = async () => {
    setAsking(false);
    if (await write((database) => removeRulebooks(database, rulebooks.map((book) => book.id)))) toast({ text: t.cleared });
  };

  return (
    <section className="panel">
      <h2>{t.title}</h2>
      <p>{t.body}</p>
      {rulebooks.length > 0 && <p><b>{t.have(new Set(known.map((book) => book.gameId)).size, rulebooks.length, mb(size))}</b></p>}
      <div className="row">
        <button className="button primary" onClick={() => input.current?.click()}>{t.add}</button>
        {rulebooks.length > 0 && !asking && <button className="button" onClick={() => setAsking(true)}>{t.clear}</button>}
        {asking && <><button className="button" onClick={() => void clear()}>{t.clearSure}</button><button className="button" onClick={() => setAsking(false)}>{t.clearNo}</button></>}
        <input
          ref={input} type="file" multiple hidden accept=".pdf,.zip,application/pdf,application/zip" aria-label={t.add}
          onChange={(event) => { const picked = [...(event.target.files ?? [])]; event.target.value = ""; void add(picked); }}
        />
      </div>
      <p className="hint">{t.warning}</p>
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
