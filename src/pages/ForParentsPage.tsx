import { useRef, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import {
  PARENT_DISORDER_GUIDES,
  PARENT_DISORDER_LABELS,
} from '../data/parentDisorderGuides';
import { CONTENT, IMAGES } from '../data/translations';
import { ConditionId, Language, PageId } from '../types';

interface ForParentsPageProps {
  language: Language;
  selectedCondition: ConditionId;
  onSelectCondition: (condition: ConditionId) => void;
  onOpenClinicalGuide: (condition: ConditionId) => void;
  onNavigate: (page: PageId) => void;
}

const DISORDER_ORDER: ConditionId[] = [
  'autism',
  'adhd',
  'learning',
  'anxiety',
  'depression',
  'behaviour',
];

export function ForParentsPage({
  language,
  selectedCondition,
  onSelectCondition,
  onOpenClinicalGuide,
  onNavigate,
}: ForParentsPageProps) {
  const t = CONTENT[language].parentsPage;
  const guideLabels = PARENT_DISORDER_LABELS[language];
  const disorderGuides = PARENT_DISORDER_GUIDES[language];
  const activeGuide = disorderGuides[selectedCondition] ?? disorderGuides.autism;

  const [openGuideId, setOpenGuideId] = useState<string | null>(null);
  const guidePanelRef = useRef<HTMLElement | null>(null);

  const handleSelectDisorder = (id: ConditionId) => {
    onSelectCondition(id);
    if (window.innerWidth < 1024 && guidePanelRef.current) {
      guidePanelRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-6xl mx-auto w-full px-page-margin lg:px-gutter-xl py-10 lg:py-16 flex flex-col gap-14">
      {/* Editorial Intro + Gallery-Framed Photography */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
            {t.title}
          </h1>
          <p className="text-body-md lg:text-body-lg text-on-surface-muted max-w-prose">
            {t.sub}
          </p>
        </div>
        <div className="lg:col-span-7 bg-surface-card rounded-card p-2.5 border border-outline shadow-tile">
          <div className="rounded-md overflow-hidden bg-surface-warm">
            <ResilientImage
              src={IMAGES.parentsHome}
              alt={t.imageAlt}
              className="w-full aspect-[16/9] object-cover"
              fallbackIcon="potted_plant"
              fallbackTone="teal"
            />
          </div>
        </div>
      </section>

      {/* Disorder-by-Disorder Empathetic Parent Guides (All 6 Conditions) */}
      <section
        id="disorder-parent-guides"
        className="pt-10 border-t border-outline flex flex-col gap-8 scroll-mt-24"
      >
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            {guideLabels.sectionTitle}
          </h2>
          <p className="text-body-md text-on-surface-muted">
            {guideLabels.sectionSub}
          </p>
        </div>

        {/* 6-Disorder Selector Tile Strip */}
        <div
          role="tablist"
          aria-label={guideLabels.sectionTitle}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
        >
          {DISORDER_ORDER.map((id, idx) => {
            const item = disorderGuides[id];
            const isSelected = id === activeGuide.id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`parent-guide-tab-${id}`}
                aria-selected={isSelected}
                aria-controls={`parent-guide-panel-${id}`}
                onClick={() => handleSelectDisorder(id)}
                className={`p-4 rounded-card border text-left flex flex-col justify-between gap-2.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                  isSelected
                    ? 'bg-surface-teal border-primary shadow-tile-hover ring-1 ring-primary/15'
                    : 'bg-surface-card border-outline shadow-tile hover:border-primary/70 hover:-translate-y-0.5'
                }`}
              >
                <span
                  className={`text-[12px] font-semibold tabular-nums ${
                    isSelected ? 'text-primary' : 'text-on-surface-muted'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span
                  className={`font-title text-[14px] font-semibold leading-snug ${
                    isSelected ? 'text-primary' : 'text-on-surface'
                  }`}
                >
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Disorder Parent Guide Full Editorial Panel */}
        <article
          ref={guidePanelRef}
          role="tabpanel"
          id={`parent-guide-panel-${activeGuide.id}`}
          aria-labelledby={`parent-guide-tab-${activeGuide.id}`}
          className="bg-surface-card rounded-card border border-outline shadow-tile overflow-hidden flex flex-col scroll-mt-24"
        >
          {/* Top Split: Sympathetic Framed Photograph + Warm Reassurance */}
          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-outline">
            <figure className="lg:col-span-5 bg-surface rounded-md p-2 border border-outline flex flex-col gap-2">
              <div className="rounded-sm overflow-hidden bg-surface-warm">
                <ResilientImage
                  src={activeGuide.image}
                  alt={activeGuide.imageAlt}
                  className="w-full aspect-[4/3] object-cover"
                  fallbackIcon="favorite"
                  fallbackTone="teal"
                />
              </div>
              <figcaption className="px-1.5 pb-1 text-[12.5px] leading-relaxed text-on-surface-muted">
                {activeGuide.imageCaption}
              </figcaption>
            </figure>

            <div className="lg:col-span-7 flex flex-col gap-5">
              <h3 className="font-headline text-headline-md lg:text-headline-lg text-on-surface text-balance">
                {activeGuide.title}
              </h3>

              <div className="bg-surface-teal rounded-md p-5 sm:p-6 border border-outline-teal flex flex-col gap-2">
                <h4 className="font-title text-title-lg text-primary">
                  {activeGuide.reassuranceTitle}
                </h4>
                <p className="text-body-md text-on-surface">
                  {activeGuide.reassuranceBody}
                </p>
              </div>
            </div>
          </div>

          {/* Middle Section: What Helps Most at Home (Numbered Tiles) */}
          <div className="p-6 sm:p-8 lg:p-10 border-b border-outline flex flex-col gap-5">
            <h4 className="font-headline text-headline-md text-on-surface">
              {guideLabels.dailyStepsTitle}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {activeGuide.dailySteps.map((step, i) => (
                <div
                  key={i}
                  className={`bg-surface rounded-md p-5 border border-outline flex items-start gap-3.5 ${
                    activeGuide.dailySteps.length % 2 === 1 &&
                    i === activeGuide.dailySteps.length - 1
                      ? 'md:col-span-2'
                      : ''
                  }`}
                >
                  <span className="text-[13px] font-semibold text-primary tabular-nums pt-0.5 shrink-0">
                    0{i + 1}
                  </span>
                  <p className="text-body-md text-on-surface">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Helpful Words Comparison Table (Joined Hairline Grid) */}
          <div className="p-6 sm:p-8 lg:p-10 border-b border-outline flex flex-col gap-5">
            <h4 className="font-headline text-headline-md text-on-surface">
              {guideLabels.helpfulWordsTitle}
            </h4>
            <div className="rounded-md border border-outline overflow-hidden divide-y divide-outline">
              <div className="hidden sm:grid grid-cols-2 bg-surface-warm divide-x divide-outline text-[13px] font-semibold">
                <div className="px-5 py-3 text-alert">
                  {guideLabels.insteadOfHeading}
                </div>
                <div className="px-5 py-3 text-primary">
                  {guideLabels.trySayingHeading}
                </div>
              </div>
              {activeGuide.helpfulWords.map((pair, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-outline"
                >
                  <div className="p-5 bg-surface-coral/50 flex flex-col gap-1">
                    <span className="sm:hidden text-[12px] font-semibold text-alert">
                      {guideLabels.insteadOfHeading}
                    </span>
                    <p className="text-body-md text-on-surface-muted">
                      {pair.insteadOf}
                    </p>
                  </div>
                  <div className="p-5 bg-surface-teal/40 flex flex-col gap-1">
                    <span className="sm:hidden text-[12px] font-semibold text-primary">
                      {guideLabels.trySayingHeading}
                    </span>
                    <p className="text-body-md text-on-surface font-medium">
                      {pair.trySaying}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Split: School & OPD Partnership + Gentle Parent Self-Care */}
          <div className="p-6 sm:p-8 lg:p-10 bg-surface-warm/60 flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
              <div className="bg-surface-card rounded-md p-6 border border-outline flex flex-col gap-2">
                <h4 className="font-title text-[16px] font-semibold text-primary pb-2.5 border-b border-outline/80">
                  {guideLabels.schoolAndOpdTitle}
                </h4>
                <p className="text-body-md text-on-surface-muted">
                  {activeGuide.schoolAndOpdNote}
                </p>
              </div>
              <div className="bg-surface-card rounded-md p-6 border border-outline flex flex-col gap-2">
                <h4 className="font-title text-[16px] font-semibold text-on-surface pb-2.5 border-b border-outline/80">
                  {guideLabels.parentCareTitle}
                </h4>
                <p className="text-body-md text-on-surface-muted">
                  {activeGuide.parentCareReminder}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenClinicalGuide(activeGuide.id)}
                className="inline-flex items-center justify-center gap-2 min-h-tap-min px-5 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-primary-soft transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy cursor-pointer whitespace-nowrap shadow-tile"
              >
                <span>{guideLabels.readClinicalCta}</span>
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('find-help')}
                className="inline-flex items-center justify-center gap-2 min-h-tap-min px-5 py-2.5 rounded-md bg-surface-card text-on-surface border border-outline font-label text-label-md hover:border-primary hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer whitespace-nowrap"
              >
                <span>{guideLabels.visitOpdCta}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1.5 min-h-tap-min px-4 py-2.5 rounded-md bg-surface-card text-on-surface-muted border border-outline text-[14px] font-medium hover:text-on-surface hover:border-outline-strong transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  print
                </span>
                <span>{guideLabels.printGuideCta}</span>
              </button>
            </div>
          </div>
        </article>
      </section>

      {/* Everyday Practical Tips — Numbered Framed Tiles */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10 border-t border-outline items-stretch">
        {t.tips.map((tip, index) => (
          <article
            key={tip.id}
            className={`h-full bg-surface-card rounded-card p-6 lg:p-8 border border-outline shadow-tile flex flex-col gap-3 ${
              index === t.tips.length - 1 ? 'md:col-span-2' : ''
            }`}
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-outline/80">
              <h2 className="font-title text-title-lg text-primary">
                {tip.title}
              </h2>
              <span className="text-[12px] font-semibold text-on-surface-muted tabular-nums shrink-0">
                0{index + 1}
              </span>
            </div>
            <p className="text-body-md text-on-surface max-w-prose">
              {tip.body}
            </p>
          </article>
        ))}
      </section>

      {/* Short Printable One-Page Routine Templates — Joined Hairline Accordion */}
      <section className="flex flex-col gap-6 pt-10 border-t border-outline">
        <div className="flex flex-col gap-1.5 max-w-2xl">
          <h2 className="font-headline text-headline-md lg:text-headline-lg text-on-surface">
            {t.guidesTitle}
          </h2>
          <p className="text-body-md text-on-surface-muted">{t.guidesSub}</p>
        </div>

        <div className="bg-surface-card rounded-card border border-outline shadow-tile divide-y divide-outline overflow-hidden">
          {t.guides.map((guide, idx) => {
            const isOpen = openGuideId === guide.id;
            return (
              <div key={guide.id}>
                <button
                  type="button"
                  onClick={() => setOpenGuideId(isOpen ? null : guide.id)}
                  aria-expanded={isOpen}
                  className={`w-full px-6 py-5 flex items-center justify-between gap-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary cursor-pointer ${
                    isOpen ? 'bg-surface-teal/40' : 'hover:bg-surface-warm/60'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="text-[12px] font-semibold text-primary tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-title text-[16px] font-semibold text-on-surface">
                      {guide.title}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-primary shrink-0">
                    <span>{t.guideBadge}</span>
                    <span
                      className={`material-symbols-outlined text-[18px] transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-5 border-t border-outline flex flex-col gap-4 bg-surface">
                    <p className="text-[14px] font-semibold text-primary">
                      {guide.subtitle}
                    </p>
                    <ul className="flex flex-col gap-2 list-disc pl-5 text-body-md text-on-surface">
                      {guide.steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1.5 min-h-tap-min px-4 py-2 rounded-md bg-primary text-on-primary text-[14px] font-semibold hover:bg-primary-soft transition-colors duration-150 cursor-pointer"
                      >
                        <span
                          className="material-symbols-outlined text-[18px]"
                          aria-hidden="true"
                        >
                          print
                        </span>
                        <span>{t.printGuideLabel}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setOpenGuideId(null)}
                        className="inline-flex items-center gap-1.5 min-h-tap-min px-4 py-2 rounded-md border border-outline bg-surface-card text-on-surface text-[14px] font-medium hover:bg-surface-warm transition-colors duration-150 cursor-pointer"
                      >
                        <span>{t.closeGuideLabel}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Hopeful Next Step */}
      <section className="bg-surface-teal rounded-card p-8 lg:p-10 border border-outline-teal shadow-tile flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <h2 className="font-headline text-headline-md text-on-surface">
          {t.closingTitle}
        </h2>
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
