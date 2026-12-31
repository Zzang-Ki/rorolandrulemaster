import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


/** 사보타지가 이겼을 때 한 사람이 받는 금덩이 */
export const loot = (saboteurs: number) => (saboteurs === 0 ? 0 : saboteurs === 1 ? 4 : saboteurs < 4 ? 3 : 2);

export default sheetGame({
  rulebook: "영어 룰북(20주년판)",
  setup,
  faq,
  setupOptions: [{ id: "expansion", name: "확장판 넣기", kind: "expansion" }],
  rounds: {
    count: 3,
    layout: "rows",
    short: true,
    fields: [
      { id: "end", label: "이번 라운드", kind: "choice", shared: true, page: 8, choices: [{ id: "gold", label: "광부가 금을 찾았어요" }, { id: "fail", label: "금을 못 찾았어요" }] },
      { id: "saboteurs", label: "사보타지는 누구?", kind: "people", shared: true, max: 4, page: 9, hint: "없었으면 비워 둬요.", when: (view) => view.shared.pick("end") === "fail" },
      { id: "gold", label: "금덩이", kind: "count", max: 9, page: 8, when: (view) => view.shared.pick("end") === "gold" },
      {
        id: "loot", label: "금덩이", kind: "auto", when: (view) => view.shared.pick("end") === "fail",
        points: (_, view, id) => (view.shared.list("saboteurs").includes(id) ? loot(view.shared.list("saboteurs").length) : 0),
      },
    ],
    check: (view) => (view.shared.pick("end") ? (view.shared.pick("end") === "gold" ? { text: "광부가 받은 금 카드의 금덩이 수를 적어요" } : null) : { text: "이번 라운드가 어떻게 끝났는지 눌러 주세요", stop: "todo" }),
  },
});
