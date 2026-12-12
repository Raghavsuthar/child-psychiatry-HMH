import { useState } from 'react';
import { CONTENT } from '../data/translations';
import { Language, PageId } from '../types';

interface MythsFactsPageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export function MythsFactsPage({ language, onNavigate }: MythsFactsPageProps) {
  const t = CONTENT[language].mythsPage;
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-6xl mx-auto w-full px-page-margin lg:px-gutter-xl py-10 lg:py-16 flex flex-col gap-10 lg:gap-12">
      <section className="flex flex-col gap-3 max-w-2xl pb-6 border-b border-outline">
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
          {t.title}
        </h1>
        <p className="text-body-md lg:text-body-lg text-on-surface-muted">
          {t.sub}
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {t.cards.map((card, idx) => {
          const isFlipped = Boolean(flippedMap[card.id]);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => toggleCard(card.id)}
              aria-pressed={isFlipped}
              className={`group h-full text-left rounded-card p-7 lg:p-8 border flex flex-col justify-between gap-6 min-h-[235px] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                isFlipped
                  ? 'bg-surface-teal border-outline-teal shadow-tile-hover'
                  : 'bg-surface-card border-outline shadow-tile hover:-translate-y-0.5 hover:border-primary hover:shadow-tile-hover'
              }`}
            >
              <div className="flex items-center justify-between w-full pb-3.5 border-b border-outline/80">
                <span
                  className={`text-[13px] font-semibold tabular-nums ${
                    isFlipped ? 'text-primary' : 'text-alert'
                  }`}
                >
                  0{idx + 1} · {isFlipped ? t.factLabel : t.mythLabel}
                </span>
                <span
                  className={`material-symbols-outlined text-[20px] transition-colors duration-150 ${
                    isFlipped
                      ? 'text-primary'
                      : 'text-on-surface-muted group-hover:text-primary'
                  }`}
                  aria-hidden="true"
                >
                  flip
                </span>
              </div>

              {!isFlipped ? (
                <div className="flex flex-col gap-4 flex-1 justify-between">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    {card.mythTitle}
                  </h2>
                  <p className="text-[14px] font-semibold text-primary inline-flex items-center gap-1.5">
                    <span>{t.tapToFlip}</span>
                    <span
                      className="material-symbols-outlined text-[17px] transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-2.5 flex-1 justify-between">
                  <div className="flex flex-col gap-2">
                    <h2 className="font-title text-title-lg text-primary">
                      {card.factTitle}
                    </h2>
                    <p className="text-body-md text-on-surface">
                      {card.factBody}
                    </p>
                  </div>
                  <p className="text-[13px] font-medium text-on-surface-muted pt-3 border-t border-outline-teal/70">
                    {t.tapToReturn}
                  </p>
                </div>
              )}
            </button>
          );
        })}
      </section>

      <section className="bg-surface-warm rounded-card p-8 border border-outline shadow-tile flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <h2 className="font-headline text-headline-md text-on-surface">
          {t.closingTitle}
        </h2>
        <button
          type="button"
          onClick={() => onNavigate('for-parents')}
          className="inline-flex items-center justify-center gap-2 min-h-tap-min px-6 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-md shrink-0 hover:bg-primary-soft transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy cursor-pointer whitespace-nowrap shadow-tile"
        >
          <span>{t.closingCta}</span>
          <span
            className="material-symbols-outlined text-[18px]"
            aria-hidden="true"
          >
            arrow_forward
          </span>
        </button>
      </section>
    </div>
  );
}
