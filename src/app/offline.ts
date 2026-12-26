import { useSyncExternalStore } from "react";
import { canSwitch, lookForNew, type Found } from "./switching";

interface OfflineState {
  ready: boolean;
  /** 새 버전을 다 받아 둬서 바꾸기만 하면 되는지 */
  waiting: boolean;
}
let state: OfflineState = { ready: false, waiting: false };
const listeners = new Set<() => void>();
const set = (next: Partial<OfflineState>) => {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
};

export const useOffline = () =>
  useSyncExternalStore(
    (listener) => (listeners.add(listener), () => listeners.delete(listener)),
    () => state,
  );

let apply = () => {};
export const applyNewVersion = () => apply();

let ask = async (): Promise<Found> => "failed";
/** 설정의 "새 버전 확인". 새 버전이 있으면 다 받을 때까지 기다린다. */
export const checkNewVersion = () => ask();

const HOUR = 60 * 60 * 1000;

export function startOffline() {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  const workers = navigator.serviceWorker;
  let registration: ServiceWorkerRegistration | undefined;
  let controlled = workers.controller !== null;
  let replaced = false;
  let switching = false;
  let touched = false;
  let checkedAt = Date.now();

  apply = () => {
    if (switching || !state.waiting) return;
    switching = true;
    // 다른 탭이 먼저 바꿨으면 다시 열기만 하면 된다
    if (replaced || !registration?.waiting) window.location.reload();
    else registration.waiting.postMessage("use-new-version");
  };

  ask = async () => {
    if (state.waiting) return "new";
    checkedAt = Date.now();
    const found = await lookForNew(registration);
    return state.waiting ? "new" : found;
  };

  const typing = () => document.activeElement instanceof HTMLElement && document.activeElement.matches("input, textarea, select");
  const consider = (justCameHome = false) => {
    if (!state.waiting) return;
    const busy = document.querySelector("dialog[open]") !== null || typing();
    if (canSwitch({ hash: window.location.hash, touched, hidden: document.hidden, busy }, justCameHome)) apply();
  };
  const found = () => {
    // 처음 설치할 때는 바꿀 옛 버전이 없으니 알리지 않는다
    if (!replaced && !(registration?.waiting && registration.active)) return;
    set({ waiting: true });
    consider();
  };

  workers.addEventListener("controllerchange", () => {
    if (switching) return window.location.reload();
    if (controlled) {
      replaced = true;
      found();
    }
    controlled = true;
  });
  const touch = () => (touched = true);
  window.addEventListener("pointerdown", touch, { capture: true, once: true });
  window.addEventListener("keydown", touch, { capture: true, once: true });
  // 저장이 끝나고 로비가 그려질 틈을 준다
  window.addEventListener("hashchange", () => window.setTimeout(() => consider(true), 300));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return consider();
    // 패드에서는 앱을 며칠씩 켜 두니, 다시 볼 때 새 버전이 있는지 물어본다
    if (Date.now() - checkedAt < HOUR) return;
    checkedAt = Date.now();
    registration?.update().catch(() => undefined);
  });

  void workers.ready.then(() => set({ ready: true }));
  window.addEventListener("load", async () => {
    try {
      registration = await workers.register("./sw.js");
      found();
      registration.addEventListener("updatefound", () => {
        registration?.installing?.addEventListener("statechange", found);
      });
    } catch (error) {
      console.error(error);
    }
  });
}
