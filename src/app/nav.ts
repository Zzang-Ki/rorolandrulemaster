import { useSyncExternalStore } from "react";
import { faqOverHash } from "../core/route";

const CHANGED = "rulma-route";
const subscribe = (listener: () => void) => {
  window.addEventListener("popstate", listener);
  window.addEventListener("hashchange", listener);
  window.addEventListener(CHANGED, listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener("hashchange", listener);
    window.removeEventListener(CHANGED, listener);
  };
};
const tell = () => window.dispatchEvent(new Event(CHANGED));

/** 앱 안에서 몇 번째로 들어온 화면인지. 0이면 뒤로 갔을 때 앱 밖으로 나가 버린다. */
const depth = (): number => (window.history.state as { depth?: number } | null)?.depth ?? 0;

export const useHash = () => useSyncExternalStore(subscribe, () => window.location.hash);

export function go(hash: string) {
  if (window.location.hash === hash) return;
  window.history.pushState({ depth: depth() + 1 }, "", hash);
  tell();
}

/** 지금 화면을 새 화면으로 바꿔치기한다. 뒤로 가기에 남지 않는다. */
export function swap(hash: string, options?: string[]) {
  window.history.replaceState({ depth: depth(), options }, "", hash);
  tell();
}

export function back(fallback: string) {
  if (depth() > 0) window.history.back();
  else swap(fallback);
}

/** 세팅에서 켠 확장판을 게임 시작 화면으로 넘긴다 */
export const handedOptions = (): string[] => (window.history.state as { options?: string[] } | null)?.options ?? [];

/** 보던 화면 위에 FAQ를 겹쳐 연다 */
export const openFaq = () => go(faqOverHash(window.location.hash));
