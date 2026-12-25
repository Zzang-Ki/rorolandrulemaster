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

interface Entry {
  /** 앱 안에서 몇 번째로 들어온 화면인지. 0이면 뒤로 갔을 때 앱 밖으로 나가 버린다. */
  depth?: number;
  /** 바로 앞에 보던 화면 */
  from?: string;
  /** 세팅에서 켠 확장판 */
  options?: string[];
}
const entry = (): Entry => (window.history.state as Entry | null) ?? {};
const depth = () => entry().depth ?? 0;

export const useHash = () => useSyncExternalStore(subscribe, () => window.location.hash);

export function go(hash: string) {
  if (window.location.hash === hash) return;
  window.history.pushState({ depth: depth() + 1, from: window.location.hash || "#/" } satisfies Entry, "", hash);
  tell();
}

/** 지금 화면을 새 화면으로 바꿔치기한다. 뒤로 가기에 남지 않는다. */
export function swap(hash: string, options?: string[]) {
  window.history.replaceState({ ...entry(), depth: depth(), options } satisfies Entry, "", hash);
  tell();
}

export function back(fallback: string) {
  if (depth() > 0) window.history.back();
  else swap(fallback);
}

/**
 * 한 단계 위 화면(parent)으로 나간다. 바로 앞이 그 화면이나 그 안쪽이면 뒤로 가고, 아니면 바꿔치기한다.
 * 검색으로 다른 게임에서 건너왔어도 "로비"는 늘 로비로, "닫기"는 늘 그 게임 안으로 간다.
 */
export function leaveTo(parent: string) {
  const { from } = entry();
  if (depth() > 0 && from && (from === parent || (parent !== "#/" && from.startsWith(`${parent}/`)))) window.history.back();
  else swap(parent);
}

/** 세팅에서 켠 확장판을 게임 시작 화면으로 넘긴다 */
export const handedOptions = (): string[] => entry().options ?? [];

/** 보던 화면 위에 FAQ를 겹쳐 연다 */
export const openFaq = () => go(faqOverHash(window.location.hash));
