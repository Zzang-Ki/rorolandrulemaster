import { parseRoute } from "../core/route";

export interface Moment {
  hash: string;
  /** 화면을 연 뒤로 한 번이라도 누르거나 적었는지 */
  touched: boolean;
  /** 다른 앱이나 탭으로 가서 안 보이는지 */
  hidden: boolean;
  /** 창이 떠 있거나 글자를 적는 중인지 */
  busy: boolean;
}

/**
 * 새 버전으로 바꾸면 화면이 한 번 새로 열린다. 적던 것이 사라지거나 게임 중에 깜박이지 않을 때만 바꾼다.
 * - 열거나 새로고침하고 아직 아무것도 안 눌렀을 때
 * - 로비로 돌아온 순간(hash가 바뀔 때만 물어본다)
 * - 점수를 적거나 세팅을 보는 중이 아닌데 화면을 덮었을 때
 */
export function canSwitch(moment: Moment, justCameHome = false): boolean {
  if (!moment.touched) return true;
  if (moment.busy) return false;
  const route = parseRoute(moment.hash);
  if (justCameHome && route.page === "home") return true;
  if (!moment.hidden || route.page === "settings") return false;
  return route.page === "home" || route.page === "ranking" || route.section === "menu" || route.section === "faq" || route.section === "records";
}

export type Found = "new" | "latest" | "failed";
type Asked = Pick<ServiceWorkerRegistration, "update" | "installing" | "waiting">;

/** 서버에 새 버전이 있는지 묻고, 있으면 다 받을 때까지 기다린다. */
export async function lookForNew(registration: Asked | undefined): Promise<Found> {
  if (!registration) return "failed";
  try {
    await registration.update();
  } catch {
    return "failed";
  }
  const coming = registration.installing;
  if (!coming) return registration.waiting ? "new" : "latest";
  return new Promise((resolve) => {
    const settle = () => {
      if (coming.state === "installing") return;
      coming.removeEventListener("statechange", settle);
      resolve(coming.state === "redundant" ? "failed" : "new");
    };
    coming.addEventListener("statechange", settle);
    settle();
  });
}
