import type { GameInfo, GameModule } from "./types";

// 게임 폴더를 자동으로 모은다. 새 게임은 폴더만 추가하면 되고 이 파일은 고치지 않는다.
//   src/games/<게임id>/info.ts  기본 정보 → 목록에 나온다
//   src/games/<게임id>/game.ts  전용 화면 → "준비 중"이 사라지고 세팅·점수·FAQ가 열린다
const infos = import.meta.glob<{ default: GameInfo }>("./*/info.ts", { eager: true });
const modules = import.meta.glob<{ default: GameModule<never> }>("./*/game.ts");

export const builtInGames: GameInfo[] = Object.values(infos)
  .map((file) => file.default)
  .sort((a, b) => a.name.localeCompare(b.name, "ko"));

const loaders = new Map(Object.entries(modules).map(([path, load]) => [path.split("/")[1], load]));

export function hasScreen(gameId: string): boolean {
  return loaders.has(gameId);
}

export async function loadGame(gameId: string): Promise<GameModule | null> {
  const load = loaders.get(gameId);
  return load ? ((await load()).default as unknown as GameModule) : null;
}
