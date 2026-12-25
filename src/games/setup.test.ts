import { expect, it, describe } from "vitest";
import { changing, countsFor } from "../pages/SetupView";
import type { Game } from "../core/library";
import type { GameInfo, GameModule } from "./types";

const modules = import.meta.glob<{ default: GameModule }>("./*/game.ts", { eager: true });
const infos = import.meta.glob<{ default: GameInfo }>("./*/info.ts", { eager: true });
const games = Object.entries(modules).map(([path, { default: module }]) => {
  const id = path.split("/")[1];
  const info = infos[`./${id}/info.ts`].default;
  return { id, module, info, counts: countsFor(info as unknown as Game) };
});
const of = (id: string) => games.find((game) => game.id === id)!;
/** 게임의 한 단계에 적힌 개수들. 단계가 없으면 undefined */
const nums = (id: string, count: number, step: string, options: string[] = []) => {
  const found = of(id).module.setup!(count, options).find((one) => one.id === step);
  return found && (found.seats ?? Object.fromEntries((found.counts ?? []).map((one) => [one.label, one.count])));
};
/** 인원마다 한 가지 수 */
const row = (id: string, step: string, label: string, options: string[] = []) =>
  of(id).counts.map((count) => (nums(id, count, step, options) as Record<string, string | number> | undefined)?.[label]);

it("룰북이 있는 게임은 모두 세팅이 있다", () => {
  expect(games).toHaveLength(45);
  expect(games.filter((game) => !game.module.setup).map((game) => game.id)).toEqual([]);
});

describe.each(games)("$id", ({ module, counts }) => {
  const options = [[], ...[...(module.options ?? []), ...(module.setupOptions ?? [])].map((option) => [option.id])];
  it("어느 인원이든 단계가 빠짐없이 나온다", () => {
    for (const on of options) {
      for (const count of counts) {
        const steps = module.setup!(count, on);
        expect(new Set(steps.map((step) => step.id)).size).toBe(steps.length);
        expect(steps.some((step) => step.area === "shared")).toBe(true);
        expect(steps.some((step) => step.area !== "shared")).toBe(true);
        for (const step of steps) {
          const said = JSON.stringify(step);
          expect(said).not.toMatch(/undefined|NaN|null/);
          expect(step.page).toBeGreaterThan(0);
          for (const one of step.counts ?? []) expect(String(one.count).length).toBeGreaterThan(0);
          if (step.seats) expect(step.seats).toHaveLength(count);
        }
      }
    }
  });
});

// 아래 수는 룰북의 표를 그대로 옮긴 것이다. 세팅의 계산식이 아니라 룰북과 맞춰 본다.
describe("룰북의 인원별 수", () => {
  it.each<[id: string, step: string, label: string, values: (string | undefined)[], options?: string[]]>([
    ["splendor", "nobles", "귀족 타일", ["3장", "4장", "5장"]],
    ["splendor", "gems", "보석 5색", ["4개씩", "5개씩", "7개씩"]],
    ["bang", "roles", "무법자", ["2장", "2장", "3장", "3장"]],
    ["bang", "roles", "부관", [undefined, "1장", "1장", "2장"]],
    ["century-new-world", "settlers", "판 위", ["7개", "6개", "6개"]],
    ["century-spice-road", "coins", "금화", ["4개", "6개", "8개", "10개"]],
    ["century-spice-road", "coins", "은화", ["4개", "6개", "8개", "10개"]],
    ["coffee-rush", "kit", "미플", ["2개", "1개", "1개"]],
    ["la-vina", "aisle", "통로 칸", ["5칸", "4칸", "5칸", "6칸"]],
    ["la-vina", "wineries", "와이너리 카드", ["5장", "6장", "7장", "8장"]],
    ["la-vina", "shop", "대형 바구니", ["1장", "2장", "3장", "3장"]],
    ["la-vina", "shop", "도구 종류마다", ["1개", "2개", "3개", "3개"]],
    ["la-vina", "barrels", "통 토큰", ["7개", "6개", "6개", "5개"]],
    ["la-vina", "picker", "말", ["2개", "1개", "1개", "1개"]],
    ["saboteur", "roles", "방해꾼", [undefined, "1장", "1장", "2장", "2장", "3장", "3장", "3장", "4장", undefined, undefined]],
    ["saboteur", "roles", "광부", [undefined, "3장", "4장", "4장", "5장", "5장", "6장", "7장", "7장", undefined, undefined]],
    ["saboteur", "hand", "카드", ["6장", "6장", "6장", "6장", "5장", "5장", "4장", "4장", "4장", "6장", "6장"]],
    ["saboteur", "hand", "카드", Array(11).fill("6장"), ["expansion"]],
    ["seven-wonders", "guilds", "보라색 카드", ["5장", "6장", "7장", "8장", "9장"]],
    ["seven-wonders", "ages", "쓰는 카드", ["3+", "3+, 4+", "3+, 4+, 5+", "3+, 4+, 5+, 6+", "3+, 4+, 5+, 6+, 7+"]],
    ["spring-rally", "deck", "쓰는 숫자", ["2~10", "2~13", "1~15"]],
    ["acquire", "mode", "보너스", ["2대 주주까지", ...Array(4).fill("3대 주주까지")]],
    ["bandits-payday", "bosses", "간부 타일", ["2개", "3개", "4개"]],
    ["pictures", "spare", "남는 세트", ["2개", "1개", undefined]],
    ["kingdomino", "kings", "왕", ["2개", "1개", "1개"]],
    ["kingdomino-giants", "kings", "왕", ["2개", "1개", "1개", "1개"]],
    ["kingdomino-giants", "discard", "버리는 도미노", ["1개", "2개", "1개", undefined]],
    ["modern-art", "hand", "카드", ["10장", "9장", "8장"]],
    ["decrypto", "teams", "팀", ["2 : 1", "2 : 2", "3 : 2", "3 : 3", "4 : 3", "4 : 4"]],
    ["the-gang", "chips", "쓰는 칩", ["12개", "16개", "20개", "24개"]],
    ["grand-austria-hotel", "dice", "주사위", ["10개", "12개", "14개"]],
    ["libertalia", "loot", "칸마다", [undefined, "3개", "3개", "4개", "5개", "6개"]],
    ["marco-polo-2", "black", "검은색 주사위", ["4개", "5개", "6개"]],
    ["marco-polo-2", "character", "펼치는 캐릭터", ["3개", "4개", "5개"]],
    ["viticulture", "spaces", "행동마다", ["맨 왼쪽 칸", "맨 왼쪽 칸", "왼쪽, 가운데 칸", "왼쪽, 가운데 칸", "세 칸 모두", "세 칸 모두"]],
    ["citadels", "characters", "캐릭터", ["8장", "9장", "8장", "8장", "8장", "8장", "9장"]],
    ["citadels", "goal", "건물", ["8채", "8채", "7채", "7채", "7채", "7채", "7채"]],
    ["citadels", "discard", "앞면으로", [undefined, undefined, "2장", "1장", undefined, undefined, undefined]],
    ["ark-nova", "projects", "펼치는 카드", ["3장", "3장", "3장", "4장"]],
    ["dominion", "treasure", "동", ["46장", "39장", "32장"]],
    ["dominion", "victory", "속주", ["8장", "12장", "12장"]],
    ["dominion", "curse", "저주", ["10장", "20장", "30장"]],
    ["clank-catacombs", "start", "임무 완수 토큰", ["2개", "3개", "4개"]],
    ["caverna", "extra", "추가 게임판", [undefined, undefined, "작은 판", undefined, "큰 판 5인 면", "큰 판 6~7인 면", "큰 판 6~7인 면 + 작은 판"]],
    ["caverna", "third", "쓰는 면", ["1~3인", "1~3인", "1~3인", "4~7인", "4~7인", "4~7인", "4~7인"]],
    ["caverna", "cards", "3주기", [undefined, "2장", "3장", "3장", "3장", "3장", "3장"]],
    ["spyfall-2", "spies", "스파이", ["1명", "1명", "1명", "1명", "1명", "1명", "2명", "2명", "2명", "2명"]],
    ["spyfall-2", "time", "추천 시간", ["6분", "6분", "7분", "7분", "8분", "8분", "9분", "9분", "10분", "10분"]],
    ["fairy-ring", "cards", "쓰는 숫자", ["2", "2, 3", "2, 3, 4"]],
    ["spirit-island", "fear", "공포 마커", ["4개", "8개", "12개", "16개"]],
    ["dead-of-winter", "secrets", "일반", [undefined, "6장", "8장", "10장"]],
    ["dead-of-winter", "secrets", "일반", Array(4).fill(undefined), ["coop"]],
    ["dead-of-winter", "start-items", "초기 아이템", ["7장", "5장", "5장", "5장"]],
    ["terraforming-mars", "production", "생산력", ["0", "1", "1", "1", "1"]],
    ["terraforming-mars", "production", "생산력", Array(5).fill("0"), ["corporate"]],
    ["terraforming-mars", "rating", "등급", ["14", "20", "20", "20", "20"]],
  ])("%s %s %s", (id, step, label, values, options) => expect(row(id, step, label, options)).toEqual(values));

  it("앉은 차례마다 다른 것", () => {
    expect(nums("century-new-world", 4, "start")).toEqual(["노랑 3", "노랑 4", "노랑 4", "노랑 3 + 빨강 1"]);
    expect(nums("century-spice-road", 5, "start")).toEqual(["노랑 3", "노랑 4", "노랑 4", "노랑 3 + 빨강 1", "노랑 3 + 빨강 1"]);
    expect(nums("caverna", 7, "food")).toEqual(["1개", "1개", "2개", "3개", "3개", "3개", "3개"]);
    expect(nums("caverna", 1, "food")).toEqual({ "음식": "2개" });
    expect(nums("clank-catacombs", 4, "clank")).toEqual(["3개", "2개", "1개", "0개"]);
    expect(nums("la-vina", 2, "prestige")).toEqual(["1점", "3점"]);
    expect(nums("la-vina", 5, "prestige")).toEqual(["1점", "2점", "3점", "4점", "5점"]);
    expect(nums("ark-nova", 4, "score")).toEqual(["매력 0", "매력 1", "매력 2", "매력 3"]);
    expect(nums("ark-nova", 1, "score")).toEqual({ "매력": "20" });
  });

  it("위대한 달무티: 나눈 카드를 모두 더하면 80장", () => {
    for (const count of of("great-dalmuti").counts) {
      const dealt = nums("great-dalmuti", count, "cards") as Record<string, string>;
      const extra = 80 % count;
      const cards = Object.values(dealt).map((one) => parseInt(one));
      expect(extra ? cards[0] * extra + cards[1] * (count - extra) : cards[0] * count).toBe(80);
    }
  });

  it("인원에 따라 생기고 없어지는 단계", () => {
    const has = (id: string, step: string) => of(id).counts.filter((count) => nums(id, count, step) !== undefined);
    expect(has("catan", "red")).toEqual([3]);
    expect(has("crazy-time", "teams")).toEqual([8, 9, 10, 11, 12, 13, 14]);
    expect(has("ticket-to-ride-berlin", "double")).toEqual([2]);
    expect(has("ark-nova", "block")).toEqual([2]);
    expect(has("marco-polo-2", "block")).toEqual([2, 3]);
    expect(has("libertalia", "cadet")).toEqual([2]);
    expect(has("viticulture", "automa")).toEqual([1]);
    expect(has("terraforming-mars", "neutral")).toEqual([1]);
  });
});

it("인원에 따라 달라지는 단계에만 표시한다", () => {
  const splendor = of("splendor");
  expect([...changing(splendor.module, splendor.counts, [], 3)].sort()).toEqual(["gems", "nobles"]);
  expect(changing(of("concept").module, of("concept").counts, [], 4).size).toBe(0);
  const caverna = of("caverna");
  expect(changing(caverna.module, caverna.counts, [], 4).has("event")).toBe(false);
  expect(changing(caverna.module, caverna.counts, [], 4).has("harvest")).toBe(true);
  const saboteur = of("saboteur");
  expect([...changing(saboteur.module, saboteur.counts.filter((count) => count > 2 && count < 11), [], 6)].sort()).toEqual(["hand", "roles"]);
});
