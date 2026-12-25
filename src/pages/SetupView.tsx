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

/** 다른 인원이면 달라지는 단계. 화면에 표시해서 이 인원에만 맞는 수라는 걸 알린다. */
export function changing(module: GameModule, counts: number[], options: string[]): Set<string> {
  const seen = new Map<string, string>();
  const found = new Set<string>();
  const all = counts.map((count) => module.setup?.(count, options) ?? []);
  for (const steps of all) {
    for (const step of steps) {
      const face = JSON.stringify([step.text, step.counts, step.seats]);
      if (seen.has(step.id) && seen.get(step.id) !== face) found.add(step.id);
      seen.set(step.id, face);
      if (all.some((other) => !other.some((one) => one.id === step.id))) found.add(step.id);
    }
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
  const varies = useMemo(() => changing(module, counts, options), [module, game, options]);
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
              return <Chip key={one} on={count === one} label={name} onClick={() => { setCount(one); setDone([]); }}>{counts.length > 8 ? name.replace("명", "").replace(" 이상", "+") : name}</Chip>;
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
            <button className={`button${left ? "" : " primary"}`} onClick={play}>{left ? t.play : t.done}</button>
          </footer>
        </>
      )}
    </Page>
  );
}

function Step({ step, varies, checked, onClick }: { step: SetupStep; varies: boolean; checked: boolean; onClick: () => void }) {
  const t = ko.setup;
  return (
    <button className={`step${checked ? " done" : ""}`} role="checkbox" aria-checked={checked} onClick={onClick}>
      <span className="step-check" aria-hidden="true">{checked && <Icon name="check" size={30} />}</span>
      <span className="step-body">
        <span className="step-text">{step.text}</span>
        {!!step.counts?.length && (
          <span className="step-counts">
            {step.counts.map((one) => <span key={one.label}><small>{one.label}</small><b>{one.count}</b></span>)}
          </span>
        )}
        {step.seats && (
          <span className="step-counts">
            {step.seats.map((one, index) => <span key={index}><small>{t.seat(index + 1)}</small><b>{one}</b></span>)}
          </span>
        )}
        {step.note && <span className="step-note">{step.note}</span>}
        <span className="step-foot">
          {varies && <em>{t.varies}</em>}
          <span>{ko.faq.page(step.page)}</span>
        </span>
      </span>
    </button>
  );
}
