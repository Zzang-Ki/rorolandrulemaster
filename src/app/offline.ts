import { useSyncExternalStore } from "react";

interface OfflineState {
  ready: boolean;
  waiting: ServiceWorker | null;
}
let state: OfflineState = { ready: false, waiting: null };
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

export function startOffline() {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  const workers = navigator.serviceWorker;
  let switching = false;
  workers.addEventListener("controllerchange", () => {
    if (switching) window.location.reload();
  });
  apply = () => {
    switching = true;
    state.waiting?.postMessage("use-new-version");
  };
  void workers.ready.then(() => set({ ready: true }));
  window.addEventListener("load", async () => {
    try {
      const registration = await workers.register("./sw.js");
      const check = () => {
        // 처음 설치할 때는 바꿀 옛 버전이 없으니 알리지 않는다
        if (registration.waiting && workers.controller) set({ waiting: registration.waiting });
      };
      check();
      registration.addEventListener("updatefound", () => {
        registration.installing?.addEventListener("statechange", check);
      });
    } catch (error) {
      console.error(error);
    }
  });
}
