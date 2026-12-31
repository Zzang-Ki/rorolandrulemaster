import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "영어 룰북(2024년)",
  setup,
  faq,
  options: [
    { id: "middle", name: "중앙 왕국 +10", kind: "variant" },
    { id: "harmony", name: "조화 +5", kind: "variant" },
  ],
  fields: [
    { id: "lands", label: "영토", kind: "number", times: true, page: 7, hint: "영토마다 칸 수 × 왕관 수를 적고 이어서 더해요. 왕관이 없는 영토는 0점이에요." },
    { id: "middle", label: "중앙 왕국", kind: "toggle", points: 10, page: 8, hint: "성이 왕국 한가운데 있으면 10점이에요.", when: (view) => view.has("middle") },
    { id: "harmony", label: "조화", kind: "toggle", points: 5, page: 8, hint: "버린 도미노 없이 왕국을 다 채우면 5점이에요.", when: (view) => view.has("harmony") },
  ],
  tie: [
    { text: "가장 넓은 영토를 가진 쪽", by: (me) => Math.max(0, ...me.pairs("lands").map(([size]) => size)) },
    { text: "왕관이 많은 쪽", by: (me) => me.pairs("lands").reduce((sum, [, crowns]) => sum + crowns, 0) },
  ],
});
