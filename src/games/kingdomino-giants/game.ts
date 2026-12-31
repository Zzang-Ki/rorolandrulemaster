import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "영어 룰북(2018년)",
  setup,
  faq,
  fields: [
    { id: "lands", label: "영토", kind: "number", times: true, page: 3, hint: "영토마다 칸 수 × 왕관 수를 적고 이어서 더해요. 거인이 덮은 왕관은 세지 않아요." },
    { id: "quests", label: "퀘스트", kind: "number", page: 4, hint: "펼쳐 둔 퀘스트 두 장으로 받은 점수를 더해요. 중앙 왕국과 조화도 여기서는 퀘스트예요." },
  ],
  tie: [
    { text: "가장 넓은 영토를 가진 쪽", by: (me) => Math.max(0, ...me.pairs("lands").map(([size]) => size)) },
    { text: "왕관이 많은 쪽", by: (me) => me.pairs("lands").reduce((sum, [, crowns]) => sum + crowns, 0) },
  ],
});
