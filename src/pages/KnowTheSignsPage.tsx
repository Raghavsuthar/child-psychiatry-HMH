import { CONTENT } from '../data/translations';
import { AgeBandId, Language, PageId } from '../types';

interface KnowTheSignsPageProps {
  language: Language;
  selectedAgeBand: AgeBandId;
  onSelectAgeBand: (age: AgeBandId) => void;
  onNavigate: (page: PageId) => void;
}

const AGE_ICONS: Record<AgeBandId, string> = {
  '0-3': 'child_care',
  '3-6': 'toys',
  '6-12': 'auto_stories',
  '12-18': 'diversity_3',
};

export function KnowTheSignsPage({
  language,
  selectedAgeBand,
  onSelectAgeBand,
  onNavigate,
}: KnowTheSignsPageProps) {
  const t = CONTENT[language].knowTheSigns;
  const activeGroup =
    t.ageGroups.find((g) => g.id === selectedAgeBand) ?? t.ageGroups[0];

  return (
    <div className="max-w-6xl mx-auto w-full px-page-margin lg:px-gutter-xl py-10 lg:py-16 flex flex-col gap-10 lg:gap-12">
      <section className="flex flex-col gap-3 max-w-2xl pb-6 border-b border-outline">
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
          {t.title}
        </h1>
        <p className="text-body-md lg:text-body-lg text-on-surface-muted">
          {t.subDesktop}
        </p>
      </section>

      {/* Desktop 2x2 Framed Tile Grid */}
      <section className="hidden lg:grid grid-cols-2 gap-6 items-stretch">
        {t.ageGroups.map((group) => {
          const isHighlighted = group.id === selectedAgeBand;
          return (
            <article
              key={group.id}
              onClick={() => onSelectAgeBand(group.id)}
              className={`h-full bg-surface-card rounded-card overflow-hidden flex flex-col justify-between transition-all duration-150 cursor-pointer ${
                isHighlighted
                  ? 'border border-primary shadow-tile-hover ring-1 ring-primary/15'
                  : 'border border-outline shadow-tile hover:border-primary/70 hover:shadow-tile-hover'
              }`}
            >
              <div className="p-8 flex flex-col gap-5">
                <div className="flex items-center justify-between gap-4 border-b border-outline pb-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-md border shrink-0 transition-colors duration-150 ${
                        isHighlighted
                          ? 'bg-surface-teal border-outline-teal text-primary'
                          : 'bg-surface-warm border-outline text-primary'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[20px]"
                        aria-hidden="true"
                      >
                        {AGE_ICONS[group.id]}
                      </span>
                    </span>
                    <h2 className="font-headline text-headline-md text-on-surface">
                      {group.panelTitle}
                    </h2>
                  </div>
                  <span className="text-[13px] font-semibold text-primary whitespace-nowrap tabular-nums">
                    {group.ageRange}
                  </span>
                </div>
                <ul className="flex flex-col gap-2.5 list-disc pl-5 text-body-md text-on-surface">
                  {group.signs.map((sign, i) => (
                    <li key={i}>{sign}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-surface-coral px-8 py-5 border-t border-outline-alert">
                <p className="text-[13px] font-semibold text-alert mb-1">
                  {t.whenToSeeLabel}
                </p>
                <p className="text-body-md text-on-surface">
                  {group.whenToSeeDesktop}
                </p>
              </div>
            </article>
          );
        })}
      </section>

      {/* Mobile Age-Group Segmented Tabs */}
      <section className="lg:hidden flex flex-col gap-6">
        <div
          role="tablist"
          aria-label="Age groups"
          className="grid grid-cols-2 gap-1.5 bg-surface-warm p-1.5 rounded-md border border-outline"
        >
          {t.ageGroups.map((group) => {
            const isSelected = group.id === selectedAgeBand;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                id={`tab-${group.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${group.id}`}
                onClick={() => onSelectAgeBand(group.id)}
                className={`min-h-tap-min px-3 py-2 rounded-sm text-[14px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                  isSelected
                    ? 'bg-surface-card text-primary border border-outline shadow-tile'
                    : 'text-on-surface-muted hover:text-on-surface'
                }`}
              >
                {group.tabLabel}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${activeGroup.id}`}
          aria-labelledby={`tab-${activeGroup.id}`}
          className="bg-surface-card rounded-card border border-outline shadow-tile overflow-hidden flex flex-col"
        >
          <div className="p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-outline">
              <h2 className="font-headline text-headline-md text-on-surface">
                {activeGroup.panelTitle}
              </h2>
              <span className="text-[13px] font-semibold text-primary tabular-nums whitespace-nowrap">
                {activeGroup.ageRange}
              </span>
            </div>
            <ul className="flex flex-col gap-2.5 list-disc pl-5 text-body-md text-on-surface">
              {activeGroup.signs.map((sign, i) => (
                <li key={i}>{sign}</li>
              ))}
            </ul>
          </div>

          <div
            role="alert"
            className="bg-surface-coral p-6 border-t border-outline-alert flex items-start gap-3"
          >
            <span
              className="material-symbols-outlined text-alert shrink-0 mt-0.5"
              aria-hidden="true"
            >
              health_and_safety
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-lg text-alert">
                {t.whenToSeeLabel}
              </h3>
              <p className="text-body-md text-on-surface">
                {activeGroup.whenToSeeMobile}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hopeful Next Step CTA */}
      <section className="bg-surface-teal rounded-card p-8 lg:p-10 border border-outline-teal shadow-tile flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex flex-col gap-1.5 max-w-xl">
          <h2 className="font-headline text-headline-md text-on-surface">
            {t.closingTitle}
          </h2>
          <p className="text-body-md text-on-surface-muted">{t.closingSub}</p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('check-in-tool')}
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
