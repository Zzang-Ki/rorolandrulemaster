import { useMemo } from "react";
import { back, go } from "../app/nav";
import { useStore } from "../app/store";
import { MIN_PLAYS, rankingsOf, topThree, type GameRanking, type RankingKind, type Row } from "../core/ranking";
import { gameHash } from "../core/route";
import { ko } from "../ko";
import { ART } from "../ui/art";
import { Empty, Page, Thumb } from "../ui/bits";

const KINDS: RankingKind[] = ["rate", "wins", "solo", "team", "coop", "streak"];
const t = ko.ranking;

/** 순위를 정한 값: "62%", "14승", "5연승" */
function valueText(kind: RankingKind, row: Row): string {
  if (kind === "wins") return t.winsOf(row.value);
  if (kind === "streak") return t.streakOf(row.value);
  return t.percent(row.value);
}

/** 같은 등수가 여럿이면 자리(글자 수)가 되는 만큼 이름을 적고 나머지는 "외 N명" */
function nameList(names: string[], room: number): string {
  let shown = names.length;
  while (shown > 1 && names.slice(0, shown).join(", ").length > room) shown--;
  return shown < names.length ? t.others(names.slice(0, shown).join(", "), names.length - shown) : names.join(", ");
}
/** 긴 이름은 글씨를 줄인다. 그래도 길면 1등만 두 줄로 넘긴다. */
const sized = (text: string, large: number, middle: number) => (text.length <= large ? "" : text.length <= middle ? " long" : " longer");

/** 모두 저장된 기록으로 그때그때 센다. 위에는 랭킹 여섯 장, 점선 아래에는 게임마다 한 장. */
export function RankingPage() {
  const { records, games } = useStore();
  const rankings = useMemo(() => rankingsOf(records, games), [records, games]);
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
      <div className="ranking-part">
        <header><h2>{t.kinds}</h2><p>{t.rule(MIN_PLAYS)}</p></header>
        <div className="ranking-cards">
          {KINDS.map((kind) => <KindCard key={kind} kind={kind} rows={rankings.rows[kind]} />)}
        </div>
      </div>
      {rankings.games.length > 0 && (
        <div className="ranking-part">
          <header><h2>{t.games}</h2><p>{t.gamesHint}</p></header>
          <div className="ranking-cards">
            {rankings.games.map((game) => <GameCard key={game.gameId} game={game} />)}
          </div>
        </div>
      )}
    </Page>
  );
}

function KindCard({ kind, rows }: { kind: RankingKind; rows: Row[] }) {
  const top = topThree(rows);
  return (
    <section className="ranking-card" aria-label={t.names[kind]}>
      <h3>{t.names[kind]}</h3>
      <p className="ranking-hint">{t.hints[kind]}</p>
      {top.length ? <TopThree groups={top} text={(row) => valueText(kind, row)} /> : <p className="ranking-none">{t.empty[kind](MIN_PLAYS)}</p>}
    </section>
  );
}

/** 카드 어디를 눌러도 그 게임의 기록이 열린다 */
function GameCard({ game }: { game: GameRanking }) {
  return (
    <section className="ranking-card" aria-label={game.gameName}>
      <button className="ranking-game" aria-label={t.openRecords(game.gameName)} onClick={() => go(gameHash(game.gameId, "records"))}>
        <Thumb gameId={game.gameId} size={72} />
        <span>
          <b>{game.gameName}</b>
          <small>{t.playsOf(game.plays)}</small>
        </span>
      </button>
      <TopThree groups={topThree(game.rows)} text={(row) => t.winsOf(row.value)} />
    </section>
  );
}

/** 모든 등수가 "등수 이름 값" 순서이고 1등만 크다. 같은 등수는 한 줄에 함께 적는다. */
function TopThree({ groups: [first, ...rest], text }: { groups: Row[][]; text: (row: Row) => string }) {
  const king = nameList(first.map((row) => row.name), 16);
  return (
    <ol>
      <li className="ranking-first">
        <span className="ranking-rank"><img src={ART.crown} alt="" />{t.rank(1)}</span>
        <b className={`ranking-king${sized(king, 6, 11)}`}>{king}</b>
        <b className="ranking-value">{text(first[0])}</b>
      </li>
      {rest.map((group) => {
        const names = nameList(group.map((row) => row.name), 13);
        return (
          <li key={group[0].rank} className="ranking-row">
            <span className="ranking-rank">{t.rank(group[0].rank!)}</span>
            <span className={`ranking-name${sized(names, 13, 17)}`}>{names}</span>
            <b className="ranking-value">{text(group[0])}</b>
          </li>
        );
      })}
    </ol>
  );
}
