import { useState } from "react";
import { FAQ_GROUPS, type FaqItem } from "../games/types";
import { ko } from "../ko";
import { Page } from "./bits";
import { Icon } from "./Icon";

export function searchFaq(items: FaqItem[], words: string): FaqItem[] {
  const parts = words.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    const text = [item.question, item.answer, item.detail, item.example].join(" ").toLowerCase();
    return parts.every((part) => text.includes(part));
  });
}

export function FaqView({ gameId, items, rulebook, title, onBack }: { gameId: string; items: FaqItem[]; rulebook: string; title: string; onBack: () => void }) {
  const [words, setWords] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const t = ko.faq;
  const found = searchFaq(items, words);
  const groups = [
    { name: t.watchOut, items: found.filter((item) => item.watchOut) },
    ...FAQ_GROUPS.map((group) => ({ name: group as string, items: found.filter((item) => !item.watchOut && item.group === group) })),
  ].filter((group) => group.items.length);

  return (
    <Page gameId={gameId} title={title} sub={ko.game.faq} onBack={onBack} actions={
      <label className="search">
        <Icon name="search" size={26} />
        <input type="search" value={words} placeholder={t.search} aria-label={t.search} onChange={(event) => setWords(event.target.value)} />
      </label>
    }>
      <div className="faq">
        {!groups.length && <p className="hint">{t.none}</p>}
        {groups.map((group) => (
          <section key={group.name} className={group.name === t.watchOut ? "watch-out" : ""}>
            <h2>{group.name}</h2>
            {group.items.map((item) => (
              <article key={item.id}>
                <button className="faq-question" aria-expanded={open === item.id} onClick={() => setOpen(open === item.id ? null : item.id)}>{item.question}<Icon name={open === item.id ? "up" : "down"} size={26} /></button>
                {open === item.id && (
                  <div className="faq-answer">
                    <p className="faq-short">{item.answer}</p>
                    {item.detail && <p>{item.detail}</p>}
                    {item.example && <p className="faq-example"><b>{t.example}</b> {item.example}</p>}
                    {item.page !== undefined && <p className="faq-source">{t.page(item.page)}</p>}
                    {item.source && <p className="faq-source">{t.source(item.source)}</p>}
                  </div>
                )}
              </article>
            ))}
          </section>
        ))}
        <p className="faq-source">{t.basis(rulebook)}</p>
      </div>
    </Page>
  );
}
