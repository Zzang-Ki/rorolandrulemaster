// games.json(게임 정보표)을 src/games/<id>/info.ts로 옮긴다.
//   node tools/games-to-info.mjs <games.json 경로>
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const KEYS = ["id", "name", "players", "playersSource", "time", "timeSource", "bestPlayers", "difficulty", "weight", "difficultyEstimated", "infoSource", "genres", "expansionOf", "note", "description", "result", "resultNote", "tieBreak", "rulebook"];
const NULL_OK = new Set(["players", "time", "difficulty"]);
const js = (v) => Array.isArray(v) ? `[${v.map(js).join(", ")}]`
  : v && typeof v === "object" ? `{ ${Object.entries(v).filter(([k, x]) => x !== null || k === "max").map(([k, x]) => `${k}: ${js(x)}`).join(", ")} }`
  : JSON.stringify(v);
for (const game of JSON.parse(readFileSync(process.argv[2], "utf8"))) {
  const file = new URL(`../src/games/${game.id}/info.ts`, import.meta.url);
  if (!existsSync(file)) throw new Error(`모르는 게임: ${game.id}`);
  const lines = KEYS.filter((k) => game[k] !== undefined && game[k] !== false && (game[k] !== null || NULL_OK.has(k))).map((k) => `  ${k}: ${js(game[k])},`);
  writeFileSync(file, `import type { GameInfo } from "../types";\n\nexport default {\n${lines.join("\n")}\n} satisfies GameInfo;\n`);
}
