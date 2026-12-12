import { useRef } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import {
  CONDITION_UI_LABELS,
  DETAILED_CONDITIONS,
} from '../data/evidenceBasedData';
import {
  PARENT_DISORDER_GUIDES,
  PARENT_DISORDER_LABELS,
} from '../data/parentDisorderGuides';
import { CONTENT } from '../data/translations';
import { ConditionId, Language, PageId } from '../types';

interface ConditionsPageProps {
  language: Language;
  selectedCondition: ConditionId;
  onSelectCondition: (condition: ConditionId) => void;
  onOpenParentGuide: (condition: ConditionId) => void;
  onNavigate: (page: PageId) => void;
}

export function ConditionsPage({
  language,
  selectedCondition,
  onSelectCondition,
  onOpenParentGuide,
  onNavigate,
}: ConditionsPageProps) {
  const t = CONTENT[language].conditionsPage;
  const ui = CONDITION_UI_LABELS[language];
  const parentLabels = PARENT_DISORDER_LABELS[language];
  const parentGuide = PARENT_DISORDER_GUIDES[language][selectedCondition];
  const activeItem =
    t.items.find((item) => item.id === selectedCondition) ?? t.items[0];
  const details = DETAILED_CONDITIONS[language][activeItem.id];
  const detailRef = useRef<HTMLElement | null>(null);

  const handleConditionPick = (id: ConditionId) => {
    onSelectCondition(id);
    if (window.innerWidth < 1024 && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const visualAsset = {
    src: parentGuide.image,
    alt: parentGuide.imageAlt,
  };

  return (
    <div className="max-w-6xl mx-auto w-full px-page-margin lg:px-gutter-xl py-10 lg:py-16 flex flex-col gap-10 lg:gap-12">
      {/* Minimalist Page Header */}
      <section className="flex flex-col gap-3 max-w-2xl pb-6 border-b border-outline">
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
          {t.title}
        </h1>
        <p className="text-body-md lg:text-body-lg text-on-surface-muted">
          {t.subDesktop}
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Structured Selector Tile Rail */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 bg-surface-card rounded-card border border-outline shadow-tile divide-y divide-outline overflow-hidden">
          {t.items.map((item, idx) => {
            const isActive = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleConditionPick(item.id)}
                aria-pressed={isActive}
                className={`w-full p-5 text-left flex items-center justify-between gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary cursor-pointer ${
                  isActive
                    ? 'bg-surface-teal text-on-surface'
                    : 'bg-surface-card text-on-surface hover:bg-surface-warm/60'
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span
                    className={`text-[12px] font-semibold tabular-nums pt-0.5 shrink-0 ${
                      isActive ? 'text-primary' : 'text-on-surface-muted'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span
                      className={`font-title text-[16px] font-semibold ${
                        isActive ? 'text-primary' : 'text-on-surface'
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="text-[13px] text-on-surface-muted">
                      {item.shortSubtitle}
                    </span>
                  </div>
                </div>
                <span
                  className={`material-symbols-outlined text-[18px] shrink-0 transition-transform duration-150 ${
                    isActive
                      ? 'text-primary translate-x-0.5'
                      : 'text-on-surface-muted/70'
                  }`}
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Editorial Evidence-Based Clinical Detail Column */}
        <article
          ref={detailRef}
          id="condition-detail"
          className="lg:col-span-8 bg-surface-card rounded-card p-6 sm:p-8 lg:p-10 border border-outline shadow-tile flex flex-col gap-8 scroll-mt-24"
        >
          {/* Header + Framed Contextual Photo + Joined Quick-Facts Tile Strip */}
          <div className="flex flex-col gap-6 border-b border-outline pb-8">
            <div className="flex flex-col gap-2">
              <p className="text-[13px] font-semibold text-primary">
                {details.classificationNote}
              </p>
              <h2 className="font-headline text-headline-md lg:text-headline-lg text-on-surface text-balance">
                {details.clinicalName}
              </h2>
            </div>

            <div className="rounded-md p-2 bg-surface border border-outline">
              <div className="rounded-sm overflow-hidden bg-surface-warm">
                <ResilientImage
                  src={visualAsset.src}
                  alt={visualAsset.alt}
                  className="w-full h-52 sm:h-64 object-cover"
                  fallbackIcon="psychology"
                  fallbackTone="teal"
                />
              </div>
            </div>

            {/* Joined 2-Column Hairline Metadata Tiles */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 rounded-md border border-outline bg-surface divide-y sm:divide-y-0 sm:divide-x divide-outline overflow-hidden">
              <div className="p-4 sm:p-5 flex flex-col gap-1">
                <dt className="text-[12px] font-semibold text-primary">
                  {ui.quickFactsLabels.prevalence}
                </dt>
                <dd className="text-body-md text-on-surface">
                  {details.prevalence}
                </dd>
              </div>
              <div className="p-4 sm:p-5 flex flex-col gap-1">
                <dt className="text-[12px] font-semibold text-primary">
                  {ui.quickFactsLabels.onset}
                </dt>
                <dd className="text-body-md text-on-surface">
                  {details.typicalOnset}
                </dd>
              </div>
            </dl>
          </div>

          {/* 1. What It Is + Presentations */}
          <div className="flex flex-col gap-4">
            <h3 className="font-headline text-headline-md text-on-surface">
              {t.sectionLabels.what}
            </h3>
            <p className="text-body-md text-on-surface max-w-prose">
              {activeItem.what}
            </p>
            <div className="pt-2 flex flex-col gap-2.5">
              <h4 className="text-[15px] font-semibold text-primary">
                {ui.subtypesLabel}
              </h4>
              <ul className="flex flex-col gap-2.5 list-disc pl-5 text-body-md text-on-surface-muted">
                {details.subtypesOrForms.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* 2. Detailed Signs Across Settings */}
          <div className="flex flex-col gap-3 border-t border-outline pt-8">
            <h3 className="font-headline text-headline-md text-on-surface">
              {ui.signsBulletsLabel}
            </h3>
            <p className="text-body-md text-on-surface-muted max-w-prose">
              {activeItem.signs}
            </p>
            <ul className="flex flex-col gap-2.5 list-disc pl-5 text-body-md text-on-surface">
              {details.detailedSigns.map((sign, i) => (
                <li key={i}>{sign}</li>
              ))}
            </ul>
          </div>

          {/* 3. Evidence-Based Causes & Myths Ruled Out */}
          <div className="flex flex-col gap-3 border-t border-outline pt-8">
            <h3 className="font-headline text-headline-md text-on-surface">
              {ui.causesBulletsLabel}
            </h3>
            <ul className="flex flex-col gap-2.5 list-disc pl-5 text-body-md text-on-surface">
              {details.causesEvidence.map((cause, i) => (
                <li key={i}>{cause}</li>
              ))}
            </ul>
          </div>

          {/* 4. Clinical Assessment & Screening Tools */}
          <div className="flex flex-col gap-3 border-t border-outline pt-8">
            <h3 className="font-headline text-headline-md text-on-surface">
              {ui.assessmentToolsLabel}
            </h3>
            <p className="text-body-md text-on-surface-muted max-w-prose">
              {activeItem.assessed}
            </p>
            <ul className="flex flex-col gap-2.5 list-disc pl-5 text-body-md text-on-surface">
              {details.assessmentTools.map((tool, i) => (
                <li key={i}>{tool}</li>
              ))}
            </ul>
          </div>

          {/* 5. Evidence-Based Treatment & First-Line Support */}
          <div className="flex flex-col gap-4 border-t border-outline pt-8">
            <h3 className="font-headline text-headline-md text-on-surface">
              {ui.treatmentsBulletsLabel}
            </h3>
            <ul className="flex flex-col gap-2.5 list-disc pl-5 text-body-md text-on-surface">
              {details.evidenceBasedTreatments.map((tx, i) => (
                <li key={i}>{tx}</li>
              ))}
            </ul>
            <div className="bg-surface-warm rounded-md p-5 border border-outline mt-1 flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-primary">
                {ui.coOccurringLabel}
              </span>
              <p className="text-body-md text-on-surface">
                {details.coOccurring}
              </p>
            </div>
          </div>

          {/* 6. Practical Evidence-Based Home Support */}
          <div className="bg-surface-teal rounded-md p-6 border border-outline-teal flex flex-col gap-4">
            <h3 className="font-title text-title-lg text-on-surface">
              {ui.homeStrategiesLabel}
            </h3>
            <ul className="flex flex-col gap-2 list-disc pl-5 text-body-md text-on-surface">
              {details.homeStrategies.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenParentGuide(activeItem.id)}
                className="inline-flex items-center justify-center gap-2 min-h-tap-min px-5 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-primary-soft transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy cursor-pointer shadow-tile"
              >
                <span>{parentLabels.viewParentGuideFromCondition}</span>
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          {/* 7. When to Seek Prompt Specialist Care */}
          <div
            role="alert"
            className="bg-surface-coral rounded-md p-6 border border-outline-alert flex items-start gap-4"
          >
            <span
              className="material-symbols-outlined text-alert shrink-0 mt-0.5"
              aria-hidden="true"
            >
              health_and_safety
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-lg text-alert">
                {ui.urgentHelpLabel}
              </h3>
              <p className="text-body-md text-on-surface">
                {details.whenToSeekUrgentHelp}
              </p>
            </div>
          </div>

          {/* Evidence Attribution */}
          <p className="text-[13px] text-on-surface-muted pt-4 border-t border-outline">
            {ui.evidenceFooterNote}
          </p>
        </article>
      </section>

      {/* Hopeful Next Step */}
      <section className="bg-surface-warm rounded-card p-8 border border-outline shadow-tile flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <h2 className="font-headline text-headline-md text-on-surface">
          {t.closingTitle}
        </h2>
        <button
          type="button"
          onClick={() => onNavigate('find-help')}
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
