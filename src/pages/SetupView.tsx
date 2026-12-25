import { useState } from "react";
import { openFaq, swap } from "../app/nav";
import type { Game } from "../core/library";
import { gameHash } from "../core/route";
import type { GameModule, SetupStep } from "../games/types";
import { ko } from "../ko";
import { Chip, Page, Tile } from "../ui/bits";
import { Icon } from "../ui/Icon";

const AREAS: SetupStep["area"][] = ["shared", "personal", "first"];

export function countsFor(game: Game): number[] {
  const min = game.players?.min ?? 1;
  const max = game.players?.max ?? Math.max(12, min);
  return Array.from({ length: max - min + 1 }, (_, i) => min + i);
}

export function SetupView({ game, module, onBack }: { game: Game; module: GameModule; onBack: () => void }) {
  const t = ko.setup;
  const [count, setCount] = useState<number | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const all = count === null ? [] : (module.setup?.(count, options) ?? []);
  const steps = AREAS.flatMap((area) => all.filter((step) => step.area === area));
  const finished = steps.filter((step) => done.includes(step.id)).length;
  const now = steps.find((step) => !done.includes(step.id));

  return (
    <Page
      gameId={game.id}
      title={game.name}
      sub={t.title}
      onBack={onBack}
      actions={module.faq && <Tile icon="ask" onClick={openFaq}>{ko.game.faq}</Tile>}
    >
      <div className="setup">
        <aside>
          <h2>{t.howMany}</h2>
          <div className="names">
            {countsFor(game).map((one) => (
              <Chip key={one} on={count === one} onClick={() => { setCount(one); setDone([]); }}>{ko.common.people(one)}</Chip>
            ))}
          </div>
          {!!module.options?.length && (
            <>
              <h2>{t.options}</h2>
              <div className="names">
                {module.options.map((option) => (
                  <Chip key={option.id} on={options.includes(option.id)} onClick={() => setOptions(options.includes(option.id) ? options.filter((id) => id !== option.id) : [...options, option.id])}>
                    {option.name}
                  </Chip>
                ))}
              </div>
            </>
          )}
          {steps.length > 0 && <p className="setup-progress">{t.progress(finished, steps.length)}</p>}
        </aside>
        <div className="setup-steps">
          {count === null && <p className="setup-empty">{t.pickCount}</p>}
          {AREAS.map((area) => {
            const mine = steps.filter((step) => step.area === area);
            return mine.length > 0 && (
              <section key={area}>
                <h2>{t[area]}</h2>
                {mine.map((step) => {
                  const checked = done.includes(step.id);
                  return (
                    <div key={step.id} className={`step${checked ? " done" : ""}${step === now ? " now" : ""}`}>
                      <button
                        className="step-main"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => setDone(checked ? done.filter((id) => id !== step.id) : [...done, step.id])}
                      >
                        <span className="step-check" aria-hidden="true">{checked && <Icon name="check" size={30} />}</span>
                        <span className="step-text">
                          {step.text}
                          {step.counts?.map((one) => <b key={one.label}>{one.label} {one.count}</b>)}
                        </span>
                      </button>
                      <span className="step-page">{ko.faq.page(step.page)}</span>
                    </div>
                  );
                })}
              </section>
            );
          })}
          {steps.length > 0 && !now && <button className="button primary" onClick={() => swap(gameHash(game.id, "play"), options)}>{t.done}</button>}
          {steps.length > 0 && <p className="hint">{ko.faq.basis(module.rulebook)}</p>}
        </div>
      </div>
    </Page>
  );
}
