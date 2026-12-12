import { ResilientImage } from '../components/ResilientImage';
import { PSYCHIATRY_OVERVIEW } from '../data/evidenceBasedData';
import { CONTENT, IMAGES } from '../data/translations';
import { AgeBandId, ConditionId, Language, PageId } from '../types';

interface HomePageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
  onSelectAgeBand: (age: AgeBandId) => void;
  onSelectCondition: (condition: ConditionId) => void;
}

const AGE_ICONS: Record<AgeBandId, string> = {
  '0-3': 'child_care',
  '3-6': 'toys',
  '6-12': 'auto_stories',
  '12-18': 'diversity_3',
};

export function HomePage({
  language,
  onNavigate,
  onSelectAgeBand,
  onSelectCondition,
}: HomePageProps) {
  const t = CONTENT[language];
  const h = t.home;
  const psychiatry = PSYCHIATRY_OVERVIEW[language];
  const ageGroups = t.knowTheSigns.ageGroups;
  const conditions = t.conditionsPage.items;

  const quickTiles: Array<{
    id: PageId;
    index: string;
    title: string;
    meta: string;
  }> = [
    {
      id: 'know-the-signs',
      index: '01',
      title: t.nav['know-the-signs'],
      meta: `${ageGroups[0].ageRange} – ${ageGroups[ageGroups.length - 1].ageRange}`,
    },
    {
      id: 'conditions',
      index: '02',
      title: t.nav.conditions,
      meta: `${conditions.length} · ${t.brandName}`,
    },
    {
      id: 'check-in-tool',
      index: '03',
      title: t.nav['check-in-tool'],
      meta: t.checkInPage.privacyTag,
    },
    {
      id: 'find-help',
      index: '04',
      title: t.nav['find-help'],
      meta: t.hospitalName,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Minimalist Editorial Hero */}
      <section className="max-w-6xl mx-auto w-full px-page-margin lg:px-gutter-xl pt-10 pb-12 lg:pt-14 lg:pb-16 flex flex-col gap-10 lg:gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              {h.heroTitle}
            </h1>
            <p className="text-body-md lg:text-body-lg text-on-surface-muted text-pretty max-w-prose">
              {h.heroSub}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('know-the-signs')}
                className="inline-flex items-center justify-center gap-2 min-h-tap-min px-6 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-primary-soft transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy cursor-pointer whitespace-nowrap shadow-tile"
              >
                <span>{h.ctaSigns}</span>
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
                className="inline-flex items-center justify-center gap-2 min-h-tap-min px-6 py-2.5 rounded-md bg-surface-card text-on-surface border border-outline font-label text-label-md hover:border-primary hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy cursor-pointer whitespace-nowrap shadow-tile"
              >
                <span>{h.ctaHelp}</span>
              </button>
            </div>
          </div>

          <figure className="lg:col-span-6 bg-surface-card rounded-card p-2.5 border border-outline shadow-tile flex flex-col gap-2.5">
            <div className="rounded-md overflow-hidden bg-surface-warm">
              <ResilientImage
                src={IMAGES.heroFamily}
                alt={h.heroImageAlt}
                className="w-full aspect-[4/3] object-cover"
                fallbackIcon="menu_book"
                fallbackTone="teal"
              />
            </div>
            <figcaption className="px-2 pb-1 text-[13px] text-on-surface-muted flex items-center justify-between gap-4">
              <span>{h.heroImageAlt}</span>
            </figcaption>
          </figure>
        </div>

        {/* Full-Width Joined 4-Tile Clinical Wayfinding Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-surface-card rounded-card border border-outline shadow-tile divide-y sm:divide-y-0 sm:divide-x divide-outline overflow-hidden">
          {quickTiles.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => onNavigate(tile.id)}
              className="group p-5 text-left flex flex-col justify-between gap-2.5 hover:bg-surface-teal/40 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="text-[12px] font-semibold text-primary tabular-nums">
                  {tile.index}
                </span>
                <span
                  className="material-symbols-outlined text-[16px] text-on-surface-muted group-hover:text-primary transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-title text-[15px] font-semibold text-on-surface group-hover:text-primary transition-colors duration-150">
                  {tile.title}
                </span>
                <span className="text-[13px] text-on-surface-muted truncate">
                  {tile.meta}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Age Groups: Is it a phase or something more? */}
      <section className="border-t border-outline">
        <div className="max-w-6xl mx-auto w-full px-page-margin lg:px-gutter-xl py-14 lg:py-20 flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {h.ageSectionTitle}
            </h2>
            <p className="text-body-md text-on-surface-muted">{h.ageSectionSub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {ageGroups.map((age) => (
              <button
                key={age.id}
                type="button"
                onClick={() => onSelectAgeBand(age.id)}
                className="group h-full bg-surface-card rounded-card p-6 border border-outline shadow-tile text-left flex flex-col justify-between gap-6 hover:-translate-y-0.5 hover:border-primary hover:shadow-tile-hover transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface-warm border border-outline text-primary group-hover:bg-surface-teal group-hover:border-outline-teal transition-colors duration-150">
                      <span
                        className="material-symbols-outlined text-[20px]"
                        aria-hidden="true"
                      >
                        {AGE_ICONS[age.id]}
                      </span>
                    </span>
                    <span className="text-[13px] font-semibold text-primary tabular-nums">
                      {age.ageRange}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-title text-title-lg text-on-surface group-hover:text-primary transition-colors duration-150">
                      {age.label}
                    </h3>
                    <p className="text-body-md text-on-surface-muted">
                      {age.desktopSummary}
                    </p>
                  </div>
                </div>
                <div className="pt-3.5 border-t border-outline/80 flex items-center justify-between text-[13px] font-semibold text-primary">
                  <span>{h.ctaSigns}</span>
                  <span
                    className="material-symbols-outlined text-[18px] transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Common Concerns Index */}
      <section className="bg-surface-warm border-t border-outline">
        <div className="max-w-6xl mx-auto w-full px-page-margin lg:px-gutter-xl py-14 lg:py-20 flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {h.conditionsTitle}
            </h2>
            <p className="text-body-md text-on-surface-muted">
              {h.conditionsSubMobile}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {conditions.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCondition(item.id)}
                className="group h-full bg-surface-card rounded-card p-6 border border-outline shadow-tile flex flex-col justify-between gap-5 text-left hover:-translate-y-0.5 hover:border-primary hover:shadow-tile-hover transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[12px] font-semibold text-primary tabular-nums">
                    0{idx + 1}
                  </span>
                  <span
                    className="material-symbols-outlined text-on-surface-muted group-hover:text-primary shrink-0 text-[18px] transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-title text-title-lg text-on-surface group-hover:text-primary transition-colors duration-150">
                    {item.shortTitle}
                  </span>
                  <span className="text-[14px] text-on-surface-muted leading-relaxed">
                    {item.shortSubtitle}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Evidence-Based Child & Adolescent Psychiatry Feature */}
      <section className="border-t border-outline">
        <div className="max-w-6xl mx-auto w-full px-page-margin lg:px-gutter-xl py-14 lg:py-20 flex flex-col gap-12">
          {/* Editorial Split with Matte-Framed Play Therapy Photography */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                {psychiatry.sectionTitle}
              </h2>
              <p className="text-body-lg text-primary font-medium">
                {psychiatry.sectionSubtitle}
              </p>
              <p className="text-body-md text-on-surface-muted max-w-prose">
                {psychiatry.introParagraph}
              </p>
            </div>

            <div className="lg:col-span-6 bg-surface-card rounded-card p-2.5 border border-outline shadow-tile">
              <div className="rounded-md overflow-hidden bg-surface-warm">
                <ResilientImage
                  src={IMAGES.playTherapy}
                  alt="Young child engaging in gentle play therapy with natural wooden blocks"
                  className="w-full aspect-[4/3] object-cover"
                  fallbackIcon="psychology"
                  fallbackTone="teal"
                />
              </div>
            </div>
          </div>

          {/* 4 Pillars of Evidence-Based Care — Architectural Hairline Tile Grid */}
          <div className="flex flex-col gap-5">
            <h3 className="font-headline text-headline-md text-on-surface">
              {psychiatry.principlesTitle}
            </h3>
            <div className="bg-surface-card rounded-card border border-outline shadow-tile grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-outline overflow-hidden">
              {psychiatry.principles.map((pillar, idx) => (
                <article
                  key={pillar.title}
                  className="p-6 lg:p-7 flex flex-col gap-3"
                >
                  <span className="text-[13px] font-semibold text-primary tabular-nums pb-2.5 border-b border-outline/70">
                    0{idx + 1}
                  </span>
                  <h4 className="font-title text-title-lg text-on-surface">
                    {pillar.title}
                  </h4>
                  <p className="text-body-md text-on-surface-muted">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Multidisciplinary Team + Therapy vs. Medication */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-8 border-t border-outline items-start">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-headline-md text-on-surface">
                  {psychiatry.teamTitle}
                </h3>
                <p className="text-body-md text-on-surface-muted">
                  {psychiatry.teamSubtitle}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
                {psychiatry.teamMembers.map((member) => (
                  <article
                    key={member.role}
                    className="h-full bg-surface-card rounded-card p-6 border border-outline shadow-tile flex flex-col gap-3"
                  >
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface-teal border border-outline-teal text-primary shrink-0">
                      <span
                        className="material-symbols-outlined text-[20px]"
                        aria-hidden="true"
                      >
                        {member.icon}
                      </span>
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <h4 className="font-title text-title-lg text-on-surface leading-snug">
                        {member.role}
                      </h4>
                      <p className="text-body-md text-on-surface-muted">
                        {member.focus}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              <article className="bg-surface-card rounded-card p-6 lg:p-7 border border-outline shadow-tile flex flex-col gap-4">
                <h3 className="font-headline text-headline-md text-on-surface pb-3.5 border-b border-outline">
                  {psychiatry.therapyVsMedsTitle}
                </h3>
                <ul className="flex flex-col gap-3 list-disc pl-5 text-body-md text-on-surface-muted">
                  {psychiatry.therapyVsMedsPoints.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </article>

              <article className="bg-surface-warm rounded-card p-6 border border-outline flex flex-col gap-3">
                <h3 className="font-title text-title-lg text-on-surface pb-2.5 border-b border-outline">
                  {psychiatry.guidelinesTitle}
                </h3>
                <p className="text-[14px] text-on-surface-muted">
                  {psychiatry.guidelinesNote}
                </p>
                <ul className="flex flex-col gap-2 list-disc pl-5 text-[14px] leading-relaxed text-on-surface">
                  {psychiatry.guidelinesList.map((ref, i) => (
                    <li key={i}>{ref}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Myths vs Facts + What Happens at the Child OPD */}
      <section className="bg-surface-warm border-t border-outline">
        <div className="max-w-6xl mx-auto w-full px-page-margin lg:px-gutter-xl py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* 3 Myths 3 Facts — Clean Hairline Editorial Card */}
          <div className="lg:col-span-5 bg-surface-card rounded-card p-6 lg:p-8 border border-outline shadow-tile flex flex-col gap-6">
            <h2 className="font-headline text-headline-md text-on-surface pb-4 border-b border-outline">
              {h.mythsBoxTitle}
            </h2>
            <div className="flex flex-col divide-y divide-outline">
              {h.mythsTeaser.map((item, idx) => (
                <div
                  key={idx}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col gap-1.5"
                >
                  <span className="text-[14px] font-semibold text-alert">
                    {item.myth}
                  </span>
                  <span className="text-body-md text-on-surface">
                    {item.fact}
                  </span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('myths-facts')}
              className="inline-flex items-center justify-center gap-2 min-h-tap-min px-5 py-2.5 rounded-md bg-deep-navy text-on-deep-navy font-label text-label-md hover:opacity-90 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <span>{h.mythsCtaDesktop}</span>
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </button>
          </div>

          {/* 4-Step Child OPD */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                {h.opdTitle}
              </h2>
              <p className="text-body-md text-on-surface-muted">
                {h.opdSubMobile}
              </p>
            </div>

            <div className="bg-surface-card rounded-card p-2.5 border border-outline shadow-tile">
              <div className="rounded-md overflow-hidden bg-surface-warm">
                <ResilientImage
                  src={IMAGES.opdTalk}
                  alt={h.opdImageAlt}
                  className="w-full aspect-[16/9] object-cover"
                  fallbackIcon="medical_services"
                  fallbackTone="navy"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              {h.opdSteps.map((step, idx) => (
                <div
                  key={step.title}
                  className="h-full bg-surface-card rounded-card p-5 border border-outline shadow-tile flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-3 pb-2 border-b border-outline/70">
                    <h3 className="font-title text-title-lg text-primary">
                      {step.title}
                    </h3>
                    <span className="text-[12px] font-semibold text-on-surface-muted tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-body-md text-on-surface-muted">
                    {step.mobileDesc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Calm Closing CTA */}
      <section className="border-t border-outline">
        <div className="max-w-6xl mx-auto w-full px-page-margin lg:px-gutter-xl py-14 lg:py-20">
          <div className="bg-surface-teal rounded-card p-8 lg:p-12 border border-outline-teal shadow-tile flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-xl">
              <h2 className="font-headline text-headline-md lg:text-headline-lg text-on-surface text-balance">
                {h.closingTitle}
              </h2>
              <p className="text-body-md text-on-surface-muted">{h.closingSub}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('check-in-tool')}
              className="inline-flex items-center justify-center gap-2 min-h-tap-min px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-md shrink-0 hover:bg-primary-soft transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy cursor-pointer whitespace-nowrap shadow-tile"
            >
              <span>{h.closingCta}</span>
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
