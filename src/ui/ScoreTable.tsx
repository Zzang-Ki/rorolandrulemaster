import type { PlayRecord } from "../core/session";
import { ko } from "../ko";

const minus = (value: number) => `${value}`.replace("-", "−");

/** 전용 점수판으로 끝낸 게임의 항목별 점수 */
export function ScoreTable({ record }: { record: PlayRecord }) {
  const { summary, players } = record;
  if (!summary?.breakdown.length) return null;
  const byId = new Map(players.map((player) => [player.id, player]));
  const order = [...summary.standings].sort((a, b) => a.rank - b.rank);
  return (
    <section className="score-table">
      {summary.tieNote && <p className="hint">{summary.tieNote}</p>}
      <table aria-label={ko.play.table}>
        <thead>
          <tr><td />{order.map((s) => <th key={s.playerId} scope="col">{byId.get(s.playerId)?.name}</th>)}</tr>
        </thead>
        <tbody>
          {summary.breakdown.map((row) => (
            <tr key={row.label}><th scope="row">{row.label}</th>{order.map((s) => <td key={s.playerId}>{minus(row.values[s.playerId] ?? 0)}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
