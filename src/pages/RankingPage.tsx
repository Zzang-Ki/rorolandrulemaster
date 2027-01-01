import { useMemo, useState } from "react";
import { back, go } from "../app/nav";
import { useStore } from "../app/store";
import { MIN_PLAYS, rankingsOf, type RankingKind, type Rankings, type Row } from "../core/ranking";
import { gameHash } from "../core/route";
import { ko } from "../ko";
import { ART } from "../ui/art";
import { Empty, Page, Thumb } from "../ui/bits";

const KINDS: RankingKind[] = ["rate", "wins", "solo", "team", "coop", "streak", "plays", "games"];
const t = ko.ranking;
/** 게임 기록을 보고 돌아와도 보던 랭킹이 그대로 나온다 */
let lastKind: RankingKind = "rate";

/** 순위를 정한 값: "62%", "14승", "5연승", "32판" */
function valueText(kind: RankingKind, row: Row): string {
  if (kind === "wins") return t.winsOf(row.value);
  if (kind === "streak") return t.streakOf(row.value);
  if (kind === "plays") return t.playsOf(row.value);
  return t.percent(row.value);
}

/** 이름 옆의 작은 글씨: 그 값이 어디서 나왔는지 */
function basis(kind: RankingKind, row: Row): string {
  if (kind === "plays") return "";
  if (kind === "streak") return row.now > 1 ? t.streakNow(row.now) : "";
  return kind === "wins" ? t.playsOf(row.plays) : t.winsIn(row.plays, row.wins);
}

/** 왼쪽 목록에 이름과 함께 보여 줄 지금의 왕 */
function kingOf(kind: RankingKind, { rows, games }: Rankings): { who: string; value: string } | null {
  if (kind === "games") return games.length ? { who: games[0].gameName, value: nameList(games[0].names) } : null;
  const first = rows[kind].filter((row) => row.rank === 1);
  return first.length ? { who: nameList(first.map((row) => row.name)), value: valueText(kind, first[0]) } : null;
}
const nameList = (names: string[]) => (names.length > 2 ? t.others(names[0], names.length - 1) : names.join(", "));

/** 왼쪽에서 랭킹을 고르면 오른쪽에 순위가 나온다. 모두 저장된 기록으로 그때그때 센다. */
export function RankingPage() {
  const { records, games } = useStore();
  const rankings = useMemo(() => rankingsOf(records, games), [records, games]);
  const [kind, setKind] = useState<RankingKind>(lastKind);
  const leave = () => back("#/");

  if (!rankings.rows.wins.length && !rankings.rows.coop.length) {
    return (
      <Page title={t.title} onBack={leave}>
        <Empty art="norec" width={420} title={t.emptyTitle} body={t.emptyBody}>
          <button className="button primary" data-sound="card" onClick={() => go("#/")}>{t.pick}</button>
        </Empty>
      </Page>
    );
  }
  return (
    <Page title={t.title} onBack={leave} className="ranking">
      <nav className="ranking-kinds">
        {KINDS.map((one) => {
          const king = kingOf(one, rankings);
          return (
            <button key={one} className={`ranking-kind${one === kind ? " on" : ""}`} aria-pressed={one === kind} onClick={() => { lastKind = one; setKind(one); }}>
              <h2>{t.names[one]}</h2>
              {king ? <p><span>{king.who}</span> <b>{king.value}</b></p> : <p className="none">{t.none}</p>}
            </button>
          );
        })}
      </nav>
      <section className="ranking-board" key={kind}>
        <header>
          <h2>{t.names[kind]}</h2>
          <p>{t.rules[kind](MIN_PLAYS)}</p>
        </header>
        {kind === "games" ? <GameKings games={rankings.games} /> : <People kind={kind} rows={rankings.rows[kind]} />}
        {kind !== "plays" && kind !== "coop" && <p className="ranking-note">{t.notes}</p>}
      </section>
    </Page>
  );
}

function People({ kind, rows }: { kind: Exclude<RankingKind, "games">; rows: Row[] }) {
  const placed = rows.filter((row) => row.rank !== null);
  const below = ["rate", "solo", "team", "coop"].includes(kind) ? rows.filter((row) => row.plays < MIN_PLAYS) : [];
  return (
    <div className="ranking-list">
      {placed.length ? (
        <ol>
          {placed.map((row) => (
            <li key={row.name} className={row.rank === 1 ? "first" : ""}>
              {row.rank === 1 && <img src={ART.crown} alt="" />}
              <b className="ranking-rank">{t.rank(row.rank!)}</b>
              <span className="ranking-name">{row.name}</span>
              <small>{basis(kind, row)}</small>
              <b className="ranking-value">{valueText(kind, row)}</b>
            </li>
          ))}
        </ol>
      ) : <p className="ranking-empty">{t.empty[kind](MIN_PLAYS)}</p>}
      {below.length > 0 && (
        <>
          <h3>{t.below}</h3>
          <ul>
            {below.map((row) => (
              <li key={row.name} className="below">
                <span className="ranking-name">{row.name}</span>
                <small>{t.winsIn(row.plays, row.wins)}</small>
                <span className="ranking-more">{t.more(MIN_PLAYS - row.plays)}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

/** 게임마다 한 줄. 많이 한 게임이 위에 오고, 누르면 그 게임의 기록이 열린다. */
function GameKings({ games }: { games: Rankings["games"] }) {
  if (!games.length) return <div className="ranking-list"><p className="ranking-empty">{t.empty.games()}</p></div>;
  return (
    <div className="ranking-list">
      <ul>
        {games.map((game) => (
          <li key={game.gameId}>
            <button onClick={() => go(gameHash(game.gameId, "records"))}>
              <Thumb gameId={game.gameId} size={56} />
              <span className="ranking-game">{game.gameName}</span>
              <span className="ranking-name">{nameList(game.names)}</span>
              <small>{t.winsIn(game.plays, game.wins)}</small>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
