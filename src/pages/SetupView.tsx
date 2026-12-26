import { useMemo, useState } from "react";
import { openFaq, swap } from "../app/nav";
import type { Game } from "../core/library";
import { gameHash } from "../core/route";
import type { GameModule, SetupStep } from "../games/types";
import { ko } from "../ko";
import { Chip, Page, Tile } from "../ui/bits";
import { Icon } from "../ui/Icon";

/** 왼쪽 줄과 오른쪽 줄에 놓는 묶음 */
const COLUMNS: SetupStep["area"][][] = [["shared"], ["personal", "first"]];

export function countsFor(game: Game): number[] {
  const min = game.players?.min ?? 1;
  const max = game.players?.max ?? Math.max(12, min);
  return Array.from({ length: max - min + 1 }, (_, i) => min + i);
}

/**
 * 다른 인원이면 달라지는 단계. 화면에 표시해서 이 인원에만 맞는 수라는 걸 알린다.
 * 혼자 하는 게임은 규칙이 따로라서, 둘 이상일 때는 혼자일 때와 비교하지 않는다.
 */
export function changing(module: GameModule, range: number[], options: string[], now: number): Set<string> {
  const counts = now === 1 ? range : range.filter((count) => count > 1);
  const faces = new Map<string, string[]>();
  for (const count of counts) {
    for (const step of module.setup?.(count, options) ?? []) {
      faces.set(step.id, [...(faces.get(step.id) ?? []), JSON.stringify([step.text, step.counts, step.seats])]);
    }
  }
  const found = new Set<string>();
  for (const [id, mine] of faces) {
    // 적힌 것이 인원마다 다르거나, 몇몇 인원에만 있는 단계
    if (new Set(mine).size > 1 || mine.length * 2 < counts.length) found.add(id);
  }
  return found;
}

export function SetupView({ game, module, onBack }: { game: Game; module: GameModule; onBack: () => void }) {
  const t = ko.setup;
  const [count, setCount] = useState<number | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const counts = countsFor(game);
  const open = game.players?.max === null;
  const steps = count === null ? [] : (module.setup?.(count, options) ?? []);
  const left = steps.filter((step) => !done.includes(step.id)).length;
  const varies = useMemo(() => (count === null ? new Set<string>() : changing(module, countsFor(game), options, count)), [module, game, options, count]);
  // 켜도 이 인원의 세팅이 그대로인 것(점수만 달라지는 규칙)은 묻지 않는다
  const face = (on: string[]) => JSON.stringify(module.setup?.(count!, on));
  const asked = count === null ? [] : [...(module.options ?? []), ...(module.setupOptions ?? [])].filter((option) => face([option.id]) !== face([]));
  const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((one) => one !== id) : [...list, id]);
  const play = () => swap(gameHash(game.id, "play"), options.filter((id) => module.options?.some((option) => option.id === id)));

  return (
    <Page
      title={game.name}
      sub={t.title}
      onBack={onBack}
      className="setup"
      actions={module.faq && <Tile icon="ask" onClick={openFaq}>{ko.game.faq}</Tile>}
    >
      <section className="setup-top">
        <div className="filter-row">
          <h2 id="setup-count">{t.howMany}</h2>
          <div className="segments" role="group" aria-labelledby="setup-count">
            {counts.map((one) => {
              const name = open && one === counts.at(-1) ? t.orMore(one) : ko.common.people(one);
              return <Chip key={one} on={count === one} label={name} onClick={() => { setCount(one); setDone([]); }}>{name.replace(" 이상", "+")}</Chip>;
            })}
          </div>
        </div>
        {asked.length > 0 && (
          <div className="filter-row">
            <h2>{t.options}</h2>
            <div className="names">
              {asked.map((option) => (
                <Chip key={option.id} on={options.includes(option.id)} onClick={() => setOptions(toggle(options, option.id))}>{option.name}</Chip>
              ))}
            </div>
          </div>
        )}
      </section>
      {count === null ? <p className="setup-empty">{t.pickCount}</p> : (
        <>
          <div className="setup-columns">
            {COLUMNS.map((areas) => (
              <div key={areas[0]}>
                {areas.map((area) => {
                  const mine = steps.filter((step) => step.area === area);
                  return mine.length > 0 && (
                    <section key={area}>
                      <h2>{t[area]}</h2>
                      {mine.map((step) => (
                        <Step key={step.id} step={step} varies={varies.has(step.id)} checked={done.includes(step.id)} onClick={() => setDone(toggle(done, step.id))} />
                      ))}
                    </section>
                  );
                })}
              </div>
            ))}
          </div>
          <footer className="setup-foot">
            <p className="hint">{ko.faq.basis(module.setupRulebook ?? module.rulebook)}</p>
            <p className="setup-left" role="status">{left > 0 && t.left(left)}</p>
            <button className={`button${left ? "" : " primary"}`} onClick={play}>{(left ? t.play : t.done)[game.scoring]}</button>
          </footer>
        </>
      )}
    </Page>
  );
}

function Step({ step, varies, checked, onClick }: { step: SetupStep; varies: boolean; checked: boolean; onClick: () => void }) {
  const t = ko.setup;
  const values = step.seats?.map((one, index) => [t.seat(index + 1), one]) ?? step.counts?.map((one) => [one.label, one.count]) ?? [];
  return (
    <button className={`step${checked ? " done" : ""}`} role="checkbox" aria-checked={checked} onClick={onClick}>
      <span className="step-check" aria-hidden="true">{checked && <Icon name="check" size={30} />}</span>
      <span className="step-body">
        <span className="step-line">
          <span className="step-text">{step.text}</span>
          <span className="step-page">{ko.faq.page(step.page)}</span>
        </span>
        {(values.length > 0 || varies) && (
          <span className="step-counts">
            {values.map(([label, value]) => <span key={label}><small>{label}</small><b>{value}</b></span>)}
            {varies && <em>{t.varies}</em>}
          </span>
        )}
        {step.note && <span className="step-note">{step.note}</span>}
      </span>
    </button>
  );
}
