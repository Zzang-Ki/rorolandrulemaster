import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

export default sheetGame({
  rulebook: "영어 룰북",
  setup,
  faq,
  layout: "rows",
  fields: [
    {
      id: "winner", label: "누가 이겼어요?", kind: "people", shared: true, max: 1, page: 6,
      hint: "결승선을 두 번째로 지난 순간 이겨요. 세 라운드가 끝나도 없으면 맨 앞에 있는 사람이 이겨요.",
    },
  ],
  waiting: "이긴 사람을 눌러 주세요",
  outcome: (view) => {
    const [winner] = view.shared.list("winner");
    return winner ? { log: { type: "winner", picked: [winner] }, say: `${view.name(winner)}의 승리로 적을게요` } : null;
  },
});
