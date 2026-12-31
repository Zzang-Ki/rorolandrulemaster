import { sheetGame, type View } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

const HEISTS = [1, 2, 3, 4, 5];
const GOAL = 3;
const alarms = (view: View) => (view.has("master") ? 2 : 3);
const tally = (view: View, upTo = HEISTS.length) => {
  const done = HEISTS.slice(0, upTo).map((n) => view.shared.pick(`h${n}`));
  return { done: done.filter(Boolean).length, vaults: done.filter((one) => one === "ok").length, alarms: done.filter((one) => one === "fail").length };
};
const over = (view: View, upTo?: number) => {
  const now = tally(view, upTo);
  return now.vaults >= GOAL || now.alarms >= alarms(view);
};

export default sheetGame({
  rulebook: "한국어 룰북(2024년)",
  setup,
  faq,
  units: "together",
  options: [{ id: "master", name: "대도 규칙 (두 번 실패하면 패배)", kind: "variant" }],
  layout: "rows",
  fields: HEISTS.map((n) => ({
    id: `h${n}`, label: `${n}번째 작전`, kind: "choice" as const, shared: true, page: 9,
    choices: [{ id: "ok", label: "성공, 금고 열기" }, { id: "fail", label: "실패, 경보 울림" }],
    when: (view: View) => tally(view, n - 1).done === n - 1 && !over(view, n - 1),
  })),
  waiting: "금고 세 개를 열면 승리예요",
  outcome: (view) => {
    if (!over(view)) return null;
    const now = tally(view);
    const won = now.vaults >= GOAL;
    return { log: { type: "coop", won }, say: won ? "금고 세 개를 열었어요. 승리!" : `경보가 ${now.alarms}번 울렸어요. 이번에는 졌어요`, details: [{ label: "작전", text: `성공 ${now.vaults}번, 실패 ${now.alarms}번` }] };
  },
});
