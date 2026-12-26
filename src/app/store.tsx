import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { builtInGames, hasScreen } from "../games";
import { ko } from "../ko";
import { db, type Db } from "../core/db";
import { buildLibrary, type CustomGame, type Game, type GameEdit } from "../core/library";
import type { Roster } from "../core/roster";
import type { StoredRulebook } from "../core/rulebooks";
import { lastPlayedMap, type PlayRecord, type Session } from "../core/session";

interface Data {
  records: PlayRecord[];
  sessions: Session[];
  edits: GameEdit[];
  customGames: CustomGame[];
  /** 게임마다 따로 있는 이름들 */
  rosters: Roster[];
  /** 게임 id → 직접 넣은 사진 */
  photos: Map<string, string>;
  /** 이 기기에 넣어 둔 규칙서(목록만) */
  rulebooks: StoredRulebook[];
}

interface Toast {
  text: string;
  action?: { label: string; run: () => void };
}

interface Store extends Data {
  games: Game[];
  lastPlayed: Map<string, string>;
  /** 저장소에 쓰고 화면을 새로 고친다. 실패하면 알려 준다. */
  write: (work: (db: Db) => Promise<unknown>) => Promise<boolean>;
  toast: (toast: Toast) => void;
}

async function readAll(database: Db): Promise<Data> {
  const [records, sessions, edits, customGames, rosters, photos, rulebooks] = await Promise.all([
    database.getAll("records"),
    database.getAll("sessions"),
    database.getAll("edits"),
    database.getAll("customGames"),
    database.getAll("rosters"),
    database.getAll("photos"),
    database.getAll("rulebooks"),
  ]);
  records.sort((a, b) => b.playedAt.localeCompare(a.playedAt));
  sessions.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  return { records, sessions, edits, customGames, rosters, rulebooks, photos: new Map(photos.map((photo) => [photo.gameId, photo.data])) };
}

const StoreContext = createContext<Store | null>(null);

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error("StoreProvider 안에서만 쓸 수 있다");
  return store;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [slow, setSlow] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const reads = useRef(0);

  const refresh = useCallback(async () => {
    const mine = ++reads.current;
    const next = await readAll(await db());
    if (mine === reads.current) setData(next); // 늦게 온 옛 결과로 덮지 않는다
  }, []);

  useEffect(() => {
    refresh().catch(() => setFailed(true));
    const wait = setTimeout(() => setSlow(true), 4000);
    return () => {
      clearTimeout(wait);
      clearTimeout(timer.current);
    };
  }, [refresh]);

  const showToast = useCallback((next: Toast) => {
    clearTimeout(timer.current);
    setToast(next);
    timer.current = setTimeout(() => setToast(null), next.action ? 8000 : 4000);
  }, []);

  const write = useCallback<Store["write"]>(
    async (work) => {
      try {
        await work(await db());
        await refresh();
        return true;
      } catch (error) {
        console.error(error);
        showToast({ text: ko.error.save });
        return false;
      }
    },
    [refresh, showToast],
  );

  const store = useMemo<Store | null>(
    () =>
      data && {
        ...data,
        games: buildLibrary(builtInGames, data.customGames, data.edits, hasScreen),
        lastPlayed: lastPlayedMap(data.records),
        write,
        toast: showToast,
      },
    [data, write, showToast],
  );

  if (failed) {
    return (
      <main className="message">
        <h1>{ko.error.title}</h1>
        <p>{ko.error.body}</p>
        <button className="button primary" onClick={() => location.reload()}>{ko.error.reload}</button>
      </main>
    );
  }
  if (!store) return <main className="message" aria-busy="true"><p>{slow ? ko.error.slow : ko.common.loading}</p></main>;

  return (
    <StoreContext value={store}>
      {children}
      <div className="toast-area" role="status">
        {toast && (
          <div className="toast">
            <span>{toast.text}</span>
            {toast.action && (
              <button
                className="toast-action"
                data-sound="back"
                onClick={() => {
                  setToast(null);
                  toast.action?.run();
                }}
              >
                {toast.action.label}
              </button>
            )}
          </div>
        )}
      </div>
    </StoreContext>
  );
}
