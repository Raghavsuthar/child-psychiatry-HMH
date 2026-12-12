import { HospitalLocationMap } from '../components/HospitalLocationMap';
import { OpdQrCard } from '../components/OpdQrCard';
import { ResilientImage } from '../components/ResilientImage';
import { CONTENT, IMAGES } from '../data/translations';
import { Language, PageId } from '../types';

interface FindHelpPageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export function FindHelpPage({ language, onNavigate }: FindHelpPageProps) {
  const site = CONTENT[language];
  const t = site.findHelpPage;

  return (
    <div className="max-w-6xl mx-auto w-full px-page-margin lg:px-gutter-xl py-10 lg:py-16 flex flex-col gap-12">
      {/* Intro + Matte-Framed OPD Consultation Photo */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col gap-4">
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
              src={IMAGES.opdTalk}
              alt="Calm child psychiatry outpatient clinic consultation room"
              className="w-full aspect-[16/9] object-cover"
              fallbackIcon="medical_services"
              fallbackTone="teal"
            />
          </div>
        </div>
      </section>

      {/* How to Reach + What to Bring / Expect */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-10 border-t border-outline">
        <div className="lg:col-span-7 bg-surface-card rounded-card border border-outline shadow-tile overflow-hidden flex flex-col justify-between">
          <div className="p-6 lg:p-8 flex flex-col gap-5">
            <h2 className="font-headline text-headline-md text-on-surface pb-4 border-b border-outline">
              {t.reachTitle}
            </h2>
            <dl className="flex flex-col divide-y divide-outline">
              <div className="py-3.5 first:pt-0 flex flex-col gap-1">
                <dt className="text-[12px] font-semibold text-primary">
                  {t.addressLabel}
                </dt>
                <dd className="text-body-md text-on-surface">
                  {t.addressValue}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col gap-1">
                <dt className="text-[12px] font-semibold text-primary">
                  {t.timingsLabel}
                </dt>
                <dd className="text-body-md text-on-surface-muted">
                  {t.timingsValue}
                </dd>
              </div>
              <div className="py-3.5 last:pb-0 flex flex-col gap-1">
                <dt className="text-[12px] font-semibold text-primary">
                  {t.phoneLabel}
                </dt>
                <dd className="text-body-md text-on-surface-muted">
                  {t.phoneValue}
                </dd>
              </div>
            </dl>
          </div>

          <HospitalLocationMap
            language={language}
            hospitalName={site.hospitalName}
            departmentName={site.departmentName}
          />
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <article className="bg-surface-card rounded-card p-6 lg:p-7 border border-outline shadow-tile flex flex-col gap-3.5">
            <h2 className="font-title text-title-lg text-primary pb-3 border-b border-outline">
              {t.bringTitle}
            </h2>
            <ul className="flex flex-col gap-2.5 list-disc pl-5 text-body-md text-on-surface-muted">
              {t.bringItems.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="bg-surface-teal rounded-card p-6 lg:p-7 border border-outline-teal shadow-tile flex flex-col gap-2.5 flex-1">
            <h2 className="font-title text-title-lg text-on-surface pb-3 border-b border-outline-teal">
              {t.expectTitle}
            </h2>
            <p className="text-body-md text-on-surface">{t.expectBody}</p>
          </article>
        </div>
      </section>

      {/* OPD Desk QR Code Poster */}
      <section
        id="opd-qr-code"
        className="pt-10 border-t border-outline"
      >
        <OpdQrCard language={language} />
      </section>

      {/* Common Questions (Joined Hairline Accordion) + 24x7 Helplines */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-10 border-t border-outline">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <h2 className="font-headline text-headline-md text-on-surface">
            {t.faqTitle}
          </h2>
          <div className="bg-surface-card rounded-card border border-outline shadow-tile divide-y divide-outline overflow-hidden">
            {t.faqs.map((faq) => (
              <details
                key={faq.id}
                className="group"
                open={faq.defaultOpen}
              >
                <summary className="flex items-center justify-between gap-4 min-h-tap-min px-6 py-4 cursor-pointer list-none hover:bg-surface-warm/50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary">
                  <span className="font-title text-[16px] font-semibold text-on-surface">
                    {faq.question}
                  </span>
                  <span
                    className="material-symbols-outlined text-primary transition-transform duration-200 group-open:rotate-180 shrink-0"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="px-6 pb-5 pt-3 border-t border-outline/70 bg-surface">
                  <p className="text-body-md text-on-surface-muted">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-surface-coral rounded-card p-6 lg:p-8 border border-outline-alert shadow-tile flex flex-col gap-5">
          <h2 className="font-headline text-headline-md text-alert pb-3 border-b border-outline-alert">
            {t.helplinesTitleDesktop}
          </h2>

          <div className="flex flex-col gap-3">
            <a
              href="tel:14416"
              className="inline-flex items-center justify-center gap-2 min-h-tap-min px-5 py-2.5 rounded-md bg-alert text-on-alert font-label text-label-md hover:opacity-95 transition-opacity duration-150 shadow-tile"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                call
              </span>
              <span>{t.callTeleManas}</span>
            </a>
            <a
              href="tel:1098"
              className="inline-flex items-center justify-center gap-2 min-h-tap-min px-5 py-2.5 rounded-md bg-surface-card text-on-surface border border-outline-alert font-label text-label-md hover:bg-surface-warm transition-colors duration-150"
            >
              <span
                className="material-symbols-outlined text-alert text-[18px]"
                aria-hidden="true"
              >
                call
              </span>
              <span>{t.callChildline}</span>
            </a>
            <a
              href="tel:112"
              className="inline-flex items-center justify-center gap-2 min-h-tap-min px-5 py-2.5 rounded-md bg-surface-card text-on-surface border border-outline-alert font-label text-label-md hover:bg-surface-warm transition-colors duration-150"
            >
              <span
                className="material-symbols-outlined text-alert text-[18px]"
                aria-hidden="true"
              >
                emergency
              </span>
              <span>{t.callEmergency}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Hopeful Closing */}
      <section className="bg-surface-warm rounded-card p-8 border border-outline shadow-tile flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <h2 className="font-headline text-headline-md text-on-surface">
          {t.closingTitle}
        </h2>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center justify-center gap-2 min-h-tap-min px-6 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-md shrink-0 hover:bg-primary-soft transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy cursor-pointer whitespace-nowrap shadow-tile"
        >
          <span>{t.closingCta}</span>
        </button>
      </section>
    </div>
  );
}
