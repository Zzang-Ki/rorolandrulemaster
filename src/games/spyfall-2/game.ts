import { sheetGame, type View } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

const how = (view: View) => view.shared.pick("how");
const spies = (view: View) => view.shared.list("spies");

/** 한 라운드에 한 사람이 받는 점수 */
export function spyScore(view: View, id: string): number {
  const spy = spies(view).includes(id);
  switch (how(view)) {
    case "hidden":
      return spy ? 2 : 0;
    case "wrong":
      return spy ? 4 : 0;
    case "guess":
      return spy ? 2 + (view.shared.list("guessed").includes(id) ? 2 : 0) : 0;
    case "miss":
      return spy ? 0 : 1;
    case "found": {
      // 들키지 않은 다른 스파이는 일반인처럼 받는다
      const caught = spies(view).length === 1 ? spy : view.shared.list("caught").includes(id);
      return caught ? 0 : 1 + (view.shared.list("accuser").includes(id) ? 1 : 0);
    }
    default:
      return 0;
  }
}

export default sheetGame({
  rulebook: "영어 룰북",
  setup,
  faq,
  rounds: {
    layout: "rows",
    fields: [
      { id: "spies", label: "스파이는 누구?", kind: "people", shared: true, max: 2, page: 3 },
      {
        id: "how", label: "어떻게 끝났어요?", kind: "choice", shared: true, page: 7,
        choices: [
          { id: "found", label: "스파이를 찾아냈어요" }, { id: "miss", label: "스파이가 장소를 못 맞혔어요" }, { id: "guess", label: "스파이가 장소를 맞혔어요" },
          { id: "wrong", label: "다른 사람을 지목했어요" }, { id: "hidden", label: "끝까지 못 찾았어요" },
        ],
      },
      { id: "guessed", label: "장소를 맞힌 스파이", kind: "people", shared: true, max: 2, page: 7, among: spies, when: (view) => how(view) === "guess" },
      { id: "caught", label: "들킨 스파이", kind: "people", shared: true, max: 1, page: 8, among: spies, when: (view) => how(view) === "found" && spies(view).length === 2 },
      { id: "accuser", label: "먼저 지목한 사람", kind: "people", shared: true, max: 1, page: 8, hint: "1점을 더 받아요.", when: (view) => how(view) === "found" },
      { id: "score", label: "점수", kind: "auto", points: (_, view, id) => spyScore(view, id) },
    ],
    check: (view) => {
      const missing = !spies(view).length ? "스파이였던 사람을 눌러 주세요"
        : !how(view) ? "어떻게 끝났는지 눌러 주세요"
          : how(view) === "guess" && !view.shared.list("guessed").length ? "장소를 맞힌 스파이를 눌러 주세요"
            : how(view) === "found" && spies(view).length === 2 && !view.shared.list("caught").length ? "들킨 스파이를 눌러 주세요" : null;
      return missing ? { text: missing, stop: "todo" } : null;
    },
  },
});
