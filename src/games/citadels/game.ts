import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "한국어 룰북",
  setup,
  faq,
  fields: [
    { id: "cost", label: "건물 비용", kind: "number", page: 6, hint: "지은 건물의 건설 비용을 더해요. 3 + 5처럼 이어서 적어도 돼요." },
    { id: "colors", label: "다섯 종류", kind: "toggle", points: 3, page: 6, hint: "다섯 종류의 건물이 모두 있으면 3점이에요." },
    {
      id: "finished", label: "도시 완성", kind: "choice", page: 6, hint: "가장 먼저 완성하면 4점, 나중에라도 완성하면 2점이에요.",
      choices: [{ id: "first", label: "가장 먼저", points: 4, only: true }, { id: "later", label: "완성", points: 2 }],
    },
    { id: "special", label: "특수 건물", kind: "number", page: 6, hint: "특수 건물이 더 주는 점수만 적어요." },
  ],
  tie: [{ text: "마지막 라운드의 캐릭터 번호가 큰 쪽" }],
});
