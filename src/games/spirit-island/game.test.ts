import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("이기면 난이도 × 5 + 10 + 남은 카드 × 2, 다한과 오염은 사람 수로 나눈다", () => {
  const { outcome } = play(game, 2, { main: { shared: { end: "won", level: 4, left: 3, dahan: "9", blight: "5" } } });
  expect(outcome).toMatchObject({ log: { type: "coop", won: true }, details: [{ label: "점수", text: "38점" }] });
});

it("지면 난이도 × 2 + 나온 카드. 테마 보드는 난이도 3을 더한다", () => {
  const { outcome } = play(game, 4, { main: { shared: { end: "lost", level: 2, thematic: true, gone: 9, dahan: "3", blight: "13" } } });
  expect(outcome).toMatchObject({ log: { won: false }, details: [{ text: "16점" }] });
});
