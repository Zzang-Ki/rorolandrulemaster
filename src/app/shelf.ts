import { useEffect } from "react";
import { savedShelf, saveShelf, shelfInHash, ShelfLocked, syncShelf } from "../core/shelf";
import { ko } from "../ko";
import { swap, useHash } from "./nav";
import { useStore } from "./store";

/** 앱을 열 때와 인터넷이 돌아올 때 규칙서 목록을 맞추고, 보관함에서 돌아온 주소를 받아 연결한다. 설정에는 아무것도 없다 */
export function useShelfSync() {
  const { games, write, toast } = useStore();
  const hash = useHash();

  const sync = async (): Promise<"ok" | "locked" | "offline"> => {
    const shelf = savedShelf();
    if (!shelf) return "ok";
    let result: "ok" | "locked" | "offline" = "ok";
    const done = await write(async (database) => {
      try {
        await syncShelf(database, shelf, games, new Date().toISOString());
      } catch (error) {
        console.error(error);
        result = error instanceof ShelfLocked ? "locked" : "offline";
      }
    });
    return done ? result : "offline";
  };

  useEffect(() => {
    if (!hash.startsWith("#store=")) return;
    const found = shelfInHash(hash);
    swap("#/"); // 열쇠가 주소창과 방문 기록에 남지 않게 바로 지운다
    if (!found) return toast({ text: ko.shelf.badLink });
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
