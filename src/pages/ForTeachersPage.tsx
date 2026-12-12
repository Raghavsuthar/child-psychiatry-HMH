import { ResilientImage } from '../components/ResilientImage';
import { CONTENT, IMAGES } from '../data/translations';
import { Language, PageId } from '../types';

interface ForTeachersPageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export function ForTeachersPage({
  language,
  onNavigate,
}: ForTeachersPageProps) {
  const t = CONTENT[language].teachersPage;

  return (
    <div className="max-w-6xl mx-auto w-full px-page-margin lg:px-gutter-xl py-10 lg:py-16 flex flex-col gap-12 lg:gap-14">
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
              src={IMAGES.teachersCare}
              alt={t.imageAlt}
              className="w-full aspect-[16/9] object-cover"
              fallbackIcon="school"
              fallbackTone="amber"
            />
          </div>
        </div>
      </section>

      {/* 4 Teacher Guidance Tiles */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10 border-t border-outline items-stretch">
        {t.sections.map((section, idx) => (
          <article
            key={section.id}
            className="h-full bg-surface-card rounded-card p-6 lg:p-8 border border-outline shadow-tile flex flex-col gap-3.5"
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-outline/80">
              <h2 className="font-title text-title-lg text-on-surface">
                {section.title}
              </h2>
              <span className="text-[12px] font-semibold text-primary tabular-nums shrink-0">
                0{idx + 1}
              </span>
            </div>
            <p className="text-body-md text-on-surface-muted">{section.body}</p>
          </article>
        ))}
      </section>

      {/* Hopeful Next Step */}
      <section className="bg-surface-teal rounded-card p-8 lg:p-10 border border-outline-teal shadow-tile flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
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
