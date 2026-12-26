import { useEffect, useSyncExternalStore } from "react";
import { forgetShelf, savedShelf, saveShelf, shelfInHash, ShelfLocked, syncShelf } from "../core/shelf";
import { ko } from "../ko";
import { swap, useHash } from "./nav";
import { useStore } from "./store";

type State = "ok" | "locked" | "offline";
let state: State = "ok";
const listeners = new Set<() => void>();
const tell = (next: State) => {
  state = next;
  for (const listener of listeners) listener();
};
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
const now = () => {
  const shelf = savedShelf();
  return shelf ? `${state} ${shelf.host}` : "";
};

/** 규칙서 보관함과의 연결. 연결한 적이 없으면 null */
export function useShelf(): { state: State; host: string } | null {
  const [found, host] = useSyncExternalStore(subscribe, now).split(" ");
  return host ? { state: found as State, host } : null;
}

export function useShelfActions() {
  const { games, write } = useStore();
  const sync = async (): Promise<State> => {
    const shelf = savedShelf();
    if (!shelf) return "ok";
    let result: State = "ok";
    const done = await write(async (database) => {
      try {
        await syncShelf(database, shelf, games, new Date().toISOString());
      } catch (error) {
        console.error(error);
        result = error instanceof ShelfLocked ? "locked" : "offline";
      }
    });
    if (!done) result = "offline";
    tell(result);
    return result;
  };
  /** 연결을 끊는다. 돌려주는 것을 부르면 다시 이어진다 */
  const leave = async (): Promise<(() => void) | null> => {
    const shelf = savedShelf();
    const done = await write(async (database) => {
      const tx = database.transaction(["rulebooks", "rulebookFiles"], "readwrite");
      for (const book of await tx.objectStore("rulebooks").getAll()) {
        if (!book.shelf) continue;
        await tx.objectStore("rulebooks").delete(book.id);
        await tx.objectStore("rulebookFiles").delete(book.id);
      }
      await tx.done;
    });
    if (!done || !shelf) return null;
    forgetShelf();
    tell("ok");
    return () => {
      saveShelf(shelf);
      void sync();
    };
  };
  return { sync, leave };
}

/** 앱을 열 때와 인터넷이 돌아올 때 목록을 맞추고, 보관함에서 돌아온 주소를 받아 연결한다 */
export function useShelfSync() {
  const { toast } = useStore();
  const { sync } = useShelfActions();
  const hash = useHash();

  useEffect(() => {
    if (!hash.startsWith("#store=")) return;
    const found = shelfInHash(hash);
    const before = savedShelf();
    swap("#/settings"); // 열쇠가 주소창과 방문 기록에 남지 않게 바로 지운다
    if (!found) return toast({ text: ko.shelf.badLink });
    if (before && before.host !== found.host) return toast({ text: ko.shelf.other });
    saveShelf(found);
    void sync().then((result) => toast({ text: result === "ok" ? ko.shelf.connected : result === "locked" ? ko.shelf.badLink : ko.shelf.offline }));
  }, [hash]);

  useEffect(() => {
    const again = () => void sync();
    if (savedShelf() && !window.location.hash.startsWith("#store=")) again();
    window.addEventListener("online", again);
    return () => window.removeEventListener("online", again);
  }, []);
}
