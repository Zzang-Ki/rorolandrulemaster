/**
 * 주소는 전부 # 뒤에 둔다. 어디에 올려도 돌고, 안드로이드의 뒤로 가기로 겹쳐 띄운 창이 닫힌다.
 *   #/                             홈
 *   #/settings                     설정
 *   #/ranking                      랭킹
 *   #/game/<id>                    게임 메뉴
 *   #/game/<id>/setup|play|log|faq|records|rulebook
 *   #/game/<id>/log/<기록 id>       적어 둔 한 판 고치기
 * 그 뒤에 /faq를 붙이면 보던 화면 위에 겹쳐 뜬다. 아래 화면은 그대로 살아 있다.
 *   #/game/<id>/play/faq
 */
export type Section = "menu" | "setup" | "play" | "log" | "faq" | "records" | "rulebook";
export type Route =
  | { page: "home" }
  | { page: "settings" }
  | { page: "ranking" }
  | { page: "game"; gameId: string; section: Section; faqOver: boolean; recordId?: string };

const SECTIONS: Section[] = ["setup", "play", "log", "faq", "records", "rulebook"];

export function parseRoute(hash: string): Route {
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (parts[0] === "settings") return { page: "settings" };
  if (parts[0] === "ranking") return { page: "ranking" };
  if (parts[0] !== "game" || !parts[1]) return { page: "home" };
  let gameId: string;
  try {
    gameId = decodeURIComponent(parts[1]);
  } catch {
    return { page: "home" };
  }
  const section = SECTIONS.find((name) => name === parts[2]) ?? "menu";
  const faqOver = (section === "setup" || section === "play") && parts[3] === "faq";
  return { page: "game", gameId, section, faqOver, ...(section === "log" && parts[3] && { recordId: parts[3] }) };
}

export const gameHash = (gameId: string, section: Section = "menu") =>
  `#/game/${encodeURIComponent(gameId)}${section === "menu" ? "" : `/${section}`}`;

export const faqOverHash = (hash: string) => `${hash.replace(/\/$/, "")}/faq`;
