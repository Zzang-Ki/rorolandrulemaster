// games.json(게임 정보표)을 src/games/<id>/info.ts로 옮긴다.
//   node tools/games-to-info.mjs <games.json 경로>
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const KEYS = ["id", "name", "players", "playersSource", "time", "timeSource", "bestPlayers", "difficulty", "weight", "difficultyEstimated", "infoSource", "genres", "expansionOf", "note", "description", "scoring", "result", "winners", "resultNote", "tieBreak", "rulebook"];
// 정보표에는 "점수 없음"이 rank 하나로 적혀 있다. 이긴 사람이나 진 사람만 고르면 되는 게임을 여기서 나눈다.
const WINNERS = { "red-room": "one", "spring-rally": "one", "perudo": "one", "dokojong": "one", "bang": "any", "dead-of-winter": "any" };
const NULL_OK = new Set(["players", "time", "difficulty"]);
const js = (v) => Array.isArray(v) ? `[${v.map(js).join(", ")}]`
  : v && typeof v === "object" ? `{ ${Object.entries(v).filter(([k, x]) => x !== null || k === "max").map(([k, x]) => `${k}: ${js(x)}`).join(", ")} }`
  : JSON.stringify(v);
for (const game of JSON.parse(readFileSync(process.argv[2], "utf8"))) {
  if (WINNERS[game.id] && ["rank", "winner"].includes(game.result)) Object.assign(game, { result: "winner", winners: WINNERS[game.id] });
  if (game.id === "in-a-grove" && game.result === "rank") game.result = "loser";
  const file = new URL(`../src/games/${game.id}/info.ts`, import.meta.url);
  if (!existsSync(file)) throw new Error(`모르는 게임: ${game.id}`);
  // 점수를 언제 적는지는 정보표에 없다. 저장소에 적어 둔 값을 그대로 둔다.
  game.scoring = readFileSync(file, "utf8").match(/^  scoring: "(\w+)"/m)?.[1];
  if (!game.scoring) throw new Error(`scoring이 없는 게임: ${game.id}`);
  const lines = KEYS.filter((k) => game[k] !== undefined && game[k] !== false && (game[k] !== null || NULL_OK.has(k))).map((k) => `  ${k}: ${js(game[k])},`);
  writeFileSync(file, `import type { GameInfo } from "../types";\n\nexport default {\n${lines.join("\n")}\n} satisfies GameInfo;\n`);
}
