import type { PlayRecord } from "../core/session";
import { ko } from "../ko";
import { PlayerTag } from "./bits";

export function ResultView({ record }: { record: PlayRecord }) {
  const { summary, players } = record;
  if (!summary) return <p className="sheet-note">{ko.records.played}</p>;
  const byId = new Map(players.map((player) => [player.id, player]));
  const order = [...summary.standings].sort((a, b) => a.rank - b.rank);
  return (
    <div className="result">
      <ol className="ranking">
        {order.map((standing) => (
          <li key={standing.playerId} className={standing.rank === 1 ? "winner" : ""}>
            <span className="rank">{standing.rank}</span>
            {byId.has(standing.playerId) && <PlayerTag player={byId.get(standing.playerId)!} big />}
            {standing.rank === 1 && <span className="tag best">{ko.play.winner}</span>}
            <b className="total">{standing.total}</b>
          </li>
        ))}
      </ol>
      {summary.tieNote && <p className="note">{summary.tieNote}</p>}
      {summary.breakdown.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><td />{order.map((s) => <th key={s.playerId} scope="col">{byId.get(s.playerId)?.name}</th>)}</tr>
            </thead>
            <tbody>
              {summary.breakdown.map((row) => (
                <tr key={row.label}><th scope="row">{row.label}</th>{order.map((s) => <td key={s.playerId}>{row.values[s.playerId] ?? 0}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
