import { useMemo, type ReactNode } from "react";
import { back, go } from "../app/nav";
import { useStore } from "../app/store";
import { MIN_PLAYS, rankingsOf, topThree, type GameKing, type RankingKind, type Row } from "../core/ranking";
import { gameHash } from "../core/route";
import { ko } from "../ko";
import { ART } from "../ui/art";
import { Empty, Page, Thumb } from "../ui/bits";

type PeopleKind = Exclude<RankingKind, "games">;
const KINDS: PeopleKind[] = ["rate", "wins", "solo", "team", "coop", "streak", "plays"];
const t = ko.ranking;

/** 순위를 정한 값: "62%", "14승", "5연승", "32판" */
function valueText(kind: PeopleKind, row: Row): string {
  if (kind === "wins") return t.winsOf(row.value);
  if (kind === "streak") return t.streakOf(row.value);
  if (kind === "plays") return t.playsOf(row.value);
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

/** 랭킹마다 카드 한 장. 모든 등수가 "등수 이름 값" 순서이고 1등만 크다. 3등까지만 보여 준다. 모두 저장된 기록으로 그때그때 센다. */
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
    <Page title={t.title} sub={t.rule(MIN_PLAYS)} onBack={leave} className="ranking">
      {KINDS.map((kind) => <People key={kind} kind={kind} rows={rankings.rows[kind]} />)}
      <Games games={rankings.games.slice(0, 3)} />
    </Page>
  );
}

function Card({ kind, children }: { kind: RankingKind; children: ReactNode }) {
  return (
    <section className="ranking-card" aria-label={t.names[kind]}>
      <h2>{t.names[kind]}</h2>
      <p className="ranking-hint">{t.hints[kind]}</p>
      {children}
    </section>
  );
}

function People({ kind, rows }: { kind: PeopleKind; rows: Row[] }) {
  const [first, ...rest] = topThree(rows);
  if (!first) return <Card kind={kind}><p className="ranking-none">{t.empty[kind](MIN_PLAYS)}</p></Card>;
  const king = nameList(first.map((row) => row.name), 11);
  return (
    <Card kind={kind}>
      <ol>
        <li className="ranking-first">
          <span className="ranking-rank"><img src={ART.crown} alt="" />{t.rank(1)}</span>
          <b className={`ranking-king${sized(king, 3, 5)}`}>{king}</b>
          <b className="ranking-value">{valueText(kind, first[0])}</b>
        </li>
        {rest.map((group) => {
          const names = nameList(group.map((row) => row.name), 7);
          return (
            <li key={group[0].rank} className="ranking-row">
              <span className="ranking-rank">{t.rank(group[0].rank!)}</span>
              <span className={`ranking-name${sized(names, 7, 8)}`}>{names}</span>
              <b className="ranking-value">{valueText(kind, group[0])}</b>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}

/** 많이 한 세 게임의 왕. 누르면 그 게임의 기록이 열린다. */
function Games({ games }: { games: GameKing[] }) {
  if (!games.length) return <Card kind="games"><p className="ranking-none">{t.empty.games(MIN_PLAYS)}</p></Card>;
  return (
    <Card kind="games">
      <ul>
        {games.map((game) => {
          const names = nameList(game.names, 7);
          return (
            <li key={game.gameId}>
              <button className="ranking-game" onClick={() => go(gameHash(game.gameId, "records"))}>
                <Thumb gameId={game.gameId} size={60} />
                <span>
                  <small>{game.gameName}</small>
                  <b className={`ranking-name${sized(names, 7, 8)}`}>{names}</b>
                </span>
                <b className="ranking-value">{t.winsOf(game.wins)}</b>
              </button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
