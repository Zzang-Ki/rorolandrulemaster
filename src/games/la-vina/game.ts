import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


const VALUES = [1, 5, 10, 50];

export default sheetGame({
  rulebook: "영어 룰북",
  setup,
  faq,
  fields: [{
    id: "fame", label: "명성 토큰", kind: "parts", page: 22, hint: "토큰 개수만 적으면 점수는 저절로 나와요.",
    parts: VALUES.map((value) => ({ id: `v${value}`, label: `${value}점 토큰` })), points: (me) => VALUES.reduce((sum, value) => sum + me.part("fame", `v${value}`) * value, 0),
  }],
  tie: [{ text: "마지막 라운드에 포도밭을 먼저 나간 사람" }],
});
