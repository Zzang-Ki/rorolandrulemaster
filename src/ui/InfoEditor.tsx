import { useState } from "react";
import { useStore } from "../app/store";
import type { Game, GameEdit } from "../core/library";
import { GENRES, type Difficulty, type Genre } from "../games/types";
import { ko } from "../ko";
import { Chip, Die, GENRE_LOOK, Sheet, Stepper } from "./bits";

const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((other) => other !== item) : [...list, item]);

/** 인원·시간은 박스를 보고 맞추고, 난이도·장르·추천 인원은 우리 집에 맞게 바꾼다. */
export function InfoEditor({ game, onClose }: { game: Game; onClose: () => void }) {
  const { edits, write } = useStore();
  const t = ko.edit;
  const [knows, setKnows] = useState(game.players !== null && game.time !== null);
  const [players, setPlayers] = useState(game.players ?? { min: 2, max: 4 as number | null });
  const [time, setTime] = useState(game.time ?? { min: 30, max: 30 });
  const [best, setBest] = useState(game.bestPlayers);
  const [difficulty, setDifficulty] = useState(game.difficulty);
  const [genres, setGenres] = useState<Genre[]>(game.genres);
  const top = players.max ?? 12;
  const counts = Array.from({ length: Math.max(0, top - players.min + 1) }, (_, i) => players.min + i);
  const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

  const save = async () => {
    const before = edits.find((edit) => edit.gameId === game.id);
    // 손대지 않은 값은 적지 않는다. 그래야 나중에 원본이 정확해지면 그 값이 보인다.
    // 다만 "확인 필요"였던 인원·시간을 그대로 저장하면 박스와 같다고 확인해 준 것으로 본다.
    const edit: GameEdit = {
      ...before,
      gameId: game.id,
      ...(knows && (!same(players, game.players) || game.playersSource.from === "unchecked") && { players }),
      ...(knows && (!same(time, game.time) || game.timeSource.from === "unchecked") && { time }),
      ...(!same(best, game.bestPlayers) && { bestPlayers: best.filter((count) => counts.includes(count)).sort((a, b) => a - b) }),
      ...(difficulty !== null && difficulty !== game.difficulty && { difficulty }),
      ...(!same(genres, game.genres) && { genres }),
      updatedAt: new Date().toISOString(),
    };
    if (await write((db) => db.put("edits", edit))) onClose();
  };
  const reset = async () => {
    if (await write((db) => db.delete("edits", game.id))) onClose();
  };

  return (
    <Sheet title={`${game.name} ${t.title}`} onClose={onClose} wide>
      <div className="editor">
        <section>
          <p className="hint">{t.boxHint}</p>
          {game.players === null || game.time === null ? <Chip on={knows} onClick={() => setKnows(!knows)}>{t.known}</Chip> : null}
          {knows && (
            <>
              <Stepper label={t.min} value={players.min} min={1} max={top} onChange={(min) => setPlayers({ ...players, min })} />
              {players.max !== null && <Stepper label={t.max} value={players.max} min={players.min} max={20} onChange={(max) => setPlayers({ ...players, max })} />}
              <Chip on={players.max === null} onClick={() => setPlayers({ ...players, max: players.max === null ? Math.max(8, players.min) : null })}>{t.noMax}</Chip>
              <Stepper label={t.timeMin} value={time.min} min={5} max={time.max} step={5} text={t.minutes(time.min)} onChange={(min) => setTime({ ...time, min })} />
              <Stepper label={t.timeMax} value={time.max} min={time.min} max={360} step={5} text={t.minutes(time.max)} onChange={(max) => setTime({ ...time, max })} />
              <Chip on={!!time.perPlayer} onClick={() => setTime({ min: time.min, max: time.max, ...(!time.perPlayer && { perPlayer: true }) })}>{t.perPlayer}</Chip>
            </>
          )}
        </section>
        <section>
          <p className="hint">{t.suggestHint}</p>
          <h3>{ko.game.best}</h3>
          <div className="chips wrap">
            {counts.map((count) => <Chip key={count} label={ko.common.people(count)} on={best.includes(count)} onClick={() => setBest(toggle(best, count))}>{count}</Chip>)}
          </div>
          <h3>{ko.filter.difficulty}</h3>
          <div className="chips five">
            {([1, 2, 3, 4, 5] as Difficulty[]).map((level) => (
              <Chip key={level} label={`${ko.filter.difficulty} ${level}, ${ko.filter.difficultyNames[level - 1]}`} on={difficulty === level} onClick={() => setDifficulty(level)}><Die value={level} size={36} /></Chip>
            ))}
          </div>
          <h3>{ko.filter.genres}</h3>
          <div className="chips wrap">
            {GENRES.map((genre) => <Chip key={genre} on={genres.includes(genre)} onClick={() => setGenres(toggle(genres, genre))}><span aria-hidden="true">{GENRE_LOOK[genre].icon}</span> {genre}</Chip>)}
          </div>
        </section>
      </div>
      <footer className="sheet-foot">
        {edits.some((edit) => edit.gameId === game.id) && <button className="button" onClick={reset}>{t.reset}</button>}
        <button className="button primary" onClick={save}>{ko.common.save}</button>
      </footer>
    </Sheet>
  );
}
