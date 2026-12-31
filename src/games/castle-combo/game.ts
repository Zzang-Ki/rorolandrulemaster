import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "영어 룰북(2024년)",
  setup,
  faq,
  fields: [
    { id: "cards", label: "캐릭터 9명", kind: "number", page: 10, hint: "카드마다 받는 점수를 이어서 더해요. 지갑에 넣지 않은 금화는 점수가 아니에요." },
    { id: "keys", label: "열쇠", kind: "number", unit: "개", page: 10, hint: "1개에 1점이에요." },
  ],
  tie: [{ text: "남은 금화가 많은 쪽" }],
});
