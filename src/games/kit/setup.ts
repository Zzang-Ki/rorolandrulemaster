import type { SetupStep } from "../types";

// 게임마다 setup.ts를 짧게 쓰기 위한 도우미. 단계 하나가 한 줄이다.

type Counts = Record<string, number | string>;
type More = Pick<SetupStep, "seats" | "note">;

const step = (area: SetupStep["area"]) => (id: string, page: number, text: string, counts?: Counts, more?: More): SetupStep => ({
  id, area, page, text, ...more,
  ...(counts && { counts: Object.entries(counts).map(([label, count]) => ({ label, count })) }),
});

/** 가운데에 놓기 */
export const shared = step("shared");
/** 한 사람씩 갖기 */
export const personal = step("personal");
/** 선 플레이어 정하기 */
export const first = step("first");

/** 이 인원에는 필요 없는 단계는 false로 두면 빠진다 */
export const setupOf = (make: (count: number, options: string[]) => (SetupStep | false)[]) => (count: number, options: string[]): SetupStep[] =>
  make(count, options).filter((one) => one !== false);
