import { useState } from "react";
import { Chip, PlayerTag, Sheet, Stepper } from "../../ui/bits";
import type { GameScreenProps } from "../types";
import { ROUNDS } from "./rules";
import {
  allBid, BONUSES, bonusLeft, closeRound, cycleLoot, editEntry, finished, lootsWith, openResult, rawBonus, scoreEntry, wonRange, wonTotal,
  type Entry, type State,
} from "./score";
import "./screen.css";

const signed = (points: number) => (points > 0 ? `+${points}` : `${points}`).replace("-", "−");

export function Screen({ state, context, summary, onChange, onFinish }: GameScreenProps<State>) {
  const { players, options } = context;
  const live = state.rounds.length - 1;
  /** 끝난 라운드를 눌러 고치는 중이면 그 번호 */
  const [fixing, setFixing] = useState<number | null>(null);
  const [bonusFor, setBonusFor] = useState<string | null>(null);
  // 되돌리기로 라운드가 줄어들었으면 고치던 자리는 버린다
  const index = fixing !== null && state.rounds[fixing]?.step === "done" ? fixing : live;
  const round = state.rounds[index];
  const [rebid, setRebid] = useState(false);
  const step = round.step === "bid" || rebid ? "bid" : "result";
  const over = state.rounds[live].step === "done";
  const range = wonRange(round, context);
  const won = wonTotal(round);
  const fits = won >= range.min && won <= range.max;

  // 순서는 라운드가 바뀔 때만 바뀐다. 입력하는 도중에는 줄이 움직이지 않는다.
  const rank = new Map(summary.standings.map((standing) => [standing.playerId, standing]));
  const rows = finished(state).length ? summary.standings.map((s) => players.find((p) => p.id === s.playerId)!) : players;

  const set = (id: string, change: Partial<Entry>) => onChange(editEntry(state, index, id, change));
  const goTo = (next: number | null) => {
    setFixing(next);
    setRebid(false);
  };
  const close = () => {
    if (index === live) onChange(closeRound(state, index, context));
    goTo(null);
  };
  const bonusPlayer = players.find((player) => player.id === bonusFor);

  return (
    <div className="sk">
      <nav className="sk-rounds" aria-label="라운드">
        {Array.from({ length: ROUNDS }, (_, i) => {
          const one = state.rounds[i];
          return (
            <button
              key={i}
              className={`sk-round${i === index ? " now" : ""}${one?.step === "done" ? " done" : ""}`}
              disabled={!one}
              aria-label={`${i + 1}라운드${one?.step === "done" ? " 고치기" : ""}`}
              aria-current={i === index ? "step" : undefined}
              onClick={() => goTo(i === live && !over ? null : i)}
            >
              {i + 1}
            </button>
          );
        })}
        <p className="sk-now">
          <b>{index + 1}라운드</b> {round.cards}장씩
        </p>
      </nav>

      <ol className={`sk-rows${finished(state).length ? "" : " unranked"}`} style={{ "--rows": players.length } as React.CSSProperties}>
        {rows.map((player) => {
          const entry = round.entries[player.id];
          const score = scoreEntry(round, player.id, options);
          const bonus = rawBonus(entry);
          const extras = round.loots.filter((pair) => pair.includes(player.id)).length + (entry.bet ? 1 : 0);
          return (
            <li key={player.id} className="sk-row">
              <span className="sk-rank">{finished(state).length ? rank.get(player.id)!.rank : ""}</span>
              <PlayerTag player={player} big />
              {step === "bid" ? (
                <div className="sk-bids" role="group" aria-label={`${player.name} 예측`}>
                  {Array.from({ length: round.cards + 1 }, (_, n) => (
                    <Chip key={n} label={`${player.name} 예측 ${n}`} on={entry.bid === n} onClick={() => set(player.id, { bid: n })}>{n}</Chip>
                  ))}
                  {options.includes("cannonball") && (
                    <Chip label={`${player.name} 대포알`} on={entry.cannonball} onClick={() => set(player.id, { cannonball: !entry.cannonball })}>💣</Chip>
                  )}
                </div>
              ) : (
                <div className="sk-result">
                  <span className="sk-bid">예측 <b>{entry.bid}</b>{entry.cannonball && " 💣"}</span>
                  <div className="sk-won" role="group" aria-label={`${player.name} 딴 수`}>
                    <button className="round" aria-label={`${player.name} 딴 수 줄이기`} disabled={entry.won <= 0} onClick={() => set(player.id, { won: entry.won - 1 })}>−</button>
                    <output className={entry.won === entry.bid ? "hit" : "miss"}>{entry.won}</output>
                    <button className="round" aria-label={`${player.name} 딴 수 늘리기`} disabled={entry.won >= round.cards} onClick={() => set(player.id, { won: entry.won + 1 })}>+</button>
                  </div>
                  <button
                    className={`button sk-bonus${bonus && !score.bonus ? " lost" : ""}`}
                    aria-label={`${player.name} 보너스`}
                    onClick={() => setBonusFor(player.id)}
                  >
                    {bonus || extras ? <>보너스 {signed(score.bonus + score.extra)}</> : "보너스"}
                  </button>
                  <span className={`sk-gain${score.total < 0 ? " minus" : ""}`}>{signed(score.total)}</span>
                </div>
              )}
              <b className="sk-total" aria-label={`${player.name} 총점`}>{signed(rank.get(player.id)!.total).replace("+", "")}</b>
            </li>
          );
        })}
      </ol>

      <footer className="sk-foot">
        {step === "bid" ? (
          <>
            <p>다 같이 손가락을 편 다음 예측을 눌러요</p>
            {finished(state).length > 0 && !rebid && !over && <button className="button quiet" onClick={onFinish}>여기까지만 하고 끝내기</button>}
            {rebid ? (
              <button className="button primary big" onClick={() => setRebid(false)}>예측 다 고쳤어요</button>
            ) : (
              <button className="button primary big" disabled={!allBid(round)} onClick={() => onChange(openResult(state, index))}>딴 수 적기</button>
            )}
          </>
        ) : (
          <>
            <p className={fits ? "" : "sk-warn"} role="status">
              딴 수 합계 {won} / {round.cards}
              {fits ? " ✓" : won > range.max ? ` · ${won - range.max}승 많아요` : ` · ${range.min - won}승 모자라요`}
            </p>
            <button className="button" onClick={() => setRebid(true)}>예측 고치기</button>
            {index !== live && <button className="button primary big" onClick={close}>다 고쳤어요</button>}
            {index === live && !over && (
              <button className="button primary big" onClick={close}>{index + 1 === ROUNDS ? "마지막 라운드 끝" : `${index + 2}라운드로`}</button>
            )}
            {over && index === live && <button className="button primary big" onClick={onFinish}>결과 보기</button>}
          </>
        )}
      </footer>

      {bonusPlayer && (
        <Sheet title={`${bonusPlayer.name} 보너스`} onClose={() => setBonusFor(null)} wide>
          <div className="sk-sheet">
            <section>
              {BONUSES.map((bonus) => {
                const entry = round.entries[bonusPlayer.id];
                const value = entry.bonus[bonus.id] ?? 0;
                return (
                  <div key={bonus.id} className="sk-bonus-row">
                    <span className="sk-bonus-icon" aria-hidden="true">{bonus.icon}</span>
                    <div>
                      <Stepper
                        label={`${bonus.name} +${bonus.points}`}
                        value={value}
                        min={0}
                        max={Math.max(value, bonusLeft(round, bonusPlayer.id, bonus.id))}
                        onChange={(next) => set(bonusPlayer.id, { bonus: { ...entry.bonus, [bonus.id]: next } })}
                      />
                      <p className="hint">{bonus.hint}</p>
                    </div>
                  </div>
                );
              })}
            </section>
            {(options.includes("loot") || options.includes("abilities")) && (
              <section>
                {options.includes("loot") && (
                  <>
                    <h3>약탈품 동맹 +20</h3>
                    <p className="hint">둘 다 예측을 맞히면 함께 받아요</p>
                    <div className="chips wrap">
                      {players.filter((other) => other.id !== bonusPlayer.id).map((other) => {
                        const count = lootsWith(round, bonusPlayer.id, other.id);
                        return (
                          <Chip key={other.id} on={count > 0} onClick={() => onChange(cycleLoot(state, index, bonusPlayer.id, other.id))}>
                            {other.name}{count > 1 && ` ×${count}`}
                          </Chip>
                        );
                      })}
                    </div>
                  </>
                )}
                {options.includes("abilities") && (
                  <>
                    <h3>라스칼 내기</h3>
                    <p className="hint">맞히면 얻고, 틀리면 잃어요</p>
                    <div className="chips wrap">
                      {([0, 10, 20] as const).map((bet) => (
                        <Chip key={bet} on={round.entries[bonusPlayer.id].bet === bet} onClick={() => set(bonusPlayer.id, { bet })}>{bet}점</Chip>
                      ))}
                    </div>
                  </>
                )}
              </section>
            )}
          </div>
        </Sheet>
      )}
    </div>
  );
}
