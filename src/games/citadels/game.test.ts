import { expect, it } from "vitest";
import { play } from "../kit/testing";
import game from "./game";

it("룰북 예시: 먼저 완성한 사람 28점, 나중에 완성한 사람 29점", () => {
  const { totals, winners } = play(game, 4, {
    main: { 가영: { cost: "4+1+2+3+5+4+2", colors: true, finished: "first" }, 나영: { cost: "3+2+3+3+2+6+6", finished: "later", special: "2" } },
  });
  expect(totals).toMatchObject({ 가영: 28, 나영: 29 });
  expect(winners).toEqual(["나영"]);
});
