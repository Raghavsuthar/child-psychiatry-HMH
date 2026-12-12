import { ReactNode, useState } from 'react';
import { CONTENT } from '../data/translations';
import { Language, PageId } from '../types';
import { OpdQrModal } from './OpdQrModal';

const QR_BUTTON_LABEL: Record<Language, string> = {
  en: 'OPD QR Code',
  hi: 'ओपीडी QR कोड',
  gu: 'OPD QR કોડ',
};

interface LayoutProps {
  currentPage: PageId;
  language: Language;
  onNavigate: (page: PageId) => void;
  onLanguageChange: (lang: Language) => void;
  children: ReactNode;
}

const NAV_ORDER: PageId[] = [
  'home',
  'know-the-signs',
  'conditions',
  'myths-facts',
  'for-parents',
  'for-teachers',
  'check-in-tool',
  'find-help',
];

export function Layout({
  currentPage,
  language,
  onNavigate,
  onLanguageChange,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const t = CONTENT[language];

  const langFontClass =
    language === 'hi'
      ? 'font-devanagari'
      : language === 'gu'
      ? 'font-gujarati'
      : 'font-body';

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen flex flex-col bg-surface text-on-surface ${langFontClass}`}>
      {/* Quiet Operational Helpline Ribbon (topmost on desktop, calm high-contrast text links) */}
      <div className="bg-surface-warm border-b border-outline">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-[13px] leading-5">
          <span className="font-medium text-on-surface-muted">
            {t.crisis.desktopLabel}
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href="tel:14416"
              className="inline-flex items-center gap-1.5 font-semibold text-alert hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                call
              </span>
              <span>{t.crisis.teleManas}</span>
            </a>
            <span className="text-outline-strong" aria-hidden="true">·</span>
            <a
              href="tel:1098"
              className="inline-flex items-center gap-1 font-medium text-on-surface hover:text-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              <span>{t.crisis.childline}</span>
            </a>
            <span className="text-outline-strong" aria-hidden="true">·</span>
            <a
              href="tel:112"
              className="inline-flex items-center gap-1 font-medium text-on-surface hover:text-alert hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              <span>{t.crisis.emergency}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Prominent Deep Clinical Teal Hospital Masthead Band */}
      <div className="bg-masthead text-white border-b border-masthead-border">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl py-5 sm:py-6 lg:py-7 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm cursor-pointer group"
          >
            <span
              className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-md bg-white/10 border border-white/20 text-masthead-muted shrink-0 transition-colors duration-150 group-hover:bg-white/15"
              aria-hidden="true"
            >
              <span className="material-symbols-outlined text-[26px] sm:text-[30px]">
                local_hospital
              </span>
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="font-display text-[22px] sm:text-[28px] lg:text-[32px] font-medium tracking-tight text-white leading-tight">
                {t.departmentName}
              </span>
              <span className="text-[15px] sm:text-[17px] lg:text-[19px] font-medium text-masthead-muted leading-snug">
                {t.hospitalName}
              </span>
            </span>
          </button>

          <div className="self-start md:self-center flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setQrModalOpen(true)}
              className="inline-flex items-center gap-2 min-h-tap-min px-4 py-2 rounded-md bg-white text-masthead text-[14px] font-semibold hover:bg-masthead-muted transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer whitespace-nowrap shrink-0"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                qr_code_2
              </span>
              <span>{QR_BUTTON_LABEL[language]}</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('find-help')}
              className="inline-flex items-center gap-2 min-h-tap-min px-4 py-2 rounded-md bg-white/10 border border-white/25 text-white text-[14px] font-semibold hover:bg-white/20 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer whitespace-nowrap shrink-0"
            >
              <span
                className="material-symbols-outlined text-[18px] text-masthead-muted"
                aria-hidden="true"
              >
                location_on
              </span>
              <span>{t.nav['find-help']}</span>
              <span
                className="material-symbols-outlined text-[16px]"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Minimalist Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-surface-card/95 backdrop-blur-sm border-b border-outline">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl h-14 flex items-center justify-between gap-6">
          {/* Compact Single-Line Brand Wordmark for Scroll Orientation */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 min-h-tap-min shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer group"
          >
            <span
              className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-surface-teal border border-outline-teal text-primary shrink-0 transition-colors duration-150 group-hover:bg-primary group-hover:border-primary group-hover:text-on-primary"
              aria-hidden="true"
            >
              <span className="material-symbols-outlined text-[18px]">spa</span>
            </span>
            <span className="font-headline text-[16px] font-medium tracking-tight text-on-surface whitespace-nowrap">
              {t.brandName}
            </span>
          </button>

          {/* Clean Text Navigation (Desktop) */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center gap-5"
          >
            {NAV_ORDER.map((pageId) => {
              const isActive = currentPage === pageId;
              return (
                <button
                  key={pageId}
                  type="button"
                  onClick={() => handleNavClick(pageId)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer ${
                    isActive
                      ? 'text-primary font-semibold after:absolute after:left-0 after:right-0 after:-bottom-[13px] after:h-[2px] after:bg-primary'
                      : 'text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  {t.nav[pageId]}
                </button>
              );
            })}
          </nav>

          {/* Quiet Segmented Language Switcher + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              className="hidden sm:inline-flex items-center p-0.5 rounded-md bg-surface-warm border border-outline"
              role="group"
              aria-label="Language switcher"
            >
              {(['en', 'hi', 'gu'] as Language[]).map((code) => {
                const active = language === code;
                const label = code === 'en' ? 'EN' : code === 'hi' ? 'हिं' : 'ગુ';
                const fontCls =
                  code === 'hi'
                    ? 'font-devanagari'
                    : code === 'gu'
                    ? 'font-gujarati'
                    : 'font-label';
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLanguageChange(code)}
                    aria-pressed={active}
                    className={`px-2.5 py-1 text-[13px] rounded-sm whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${fontCls} ${
                      active
                        ? 'bg-surface-card text-on-surface font-semibold shadow-2xs'
                        : 'text-on-surface-muted hover:text-on-surface'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? t.menuCloseLabel : t.menuOpenLabel}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-outline bg-surface-card text-on-surface hover:bg-surface-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Clean Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Main navigation"
            className="xl:hidden bg-surface-card border-t border-outline px-page-margin py-4 flex flex-col divide-y divide-outline/60"
          >
            {NAV_ORDER.map((pageId) => {
              const isActive = currentPage === pageId;
              return (
                <button
                  key={pageId}
                  type="button"
                  onClick={() => handleNavClick(pageId)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-tap-min py-3 px-2 text-left text-[15px] flex items-center justify-between transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'text-primary font-semibold'
                      : 'text-on-surface hover:text-primary'
                  }`}
                >
                  <span>{t.nav[pageId]}</span>
                  {isActive && (
                    <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
                      arrow_forward
                    </span>
                  )}
                </button>
              );
            })}

            <div
              className="pt-4 mt-2 flex items-center gap-2"
              role="group"
              aria-label="Language switcher"
            >
              {(['en', 'hi', 'gu'] as Language[]).map((code) => {
                const active = language === code;
                const label =
                  code === 'en' ? 'English' : code === 'hi' ? 'हिंदी' : 'ગુજરાતી';
                const fontCls =
                  code === 'hi'
                    ? 'font-devanagari'
                    : code === 'gu'
                    ? 'font-gujarati'
                    : 'font-label';
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLanguageChange(code)}
                    aria-pressed={active}
                    className={`min-h-tap-min px-4 rounded-md text-[14px] transition-colors cursor-pointer ${fontCls} ${
                      active
                        ? 'bg-deep-navy text-on-deep-navy font-semibold'
                        : 'bg-surface-warm text-on-surface'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">{children}</main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-deep-navy text-on-deep-navy border-t border-white/15">
        <div className="max-w-6xl mx-auto px-page-margin lg:px-gutter-xl py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-1.5">
            <h2 className="font-headline text-2xl font-medium text-white tracking-wide">
              {t.departmentName}
            </h2>
            <p className="text-base font-medium text-masthead-muted">
              {t.hospitalName}
            </p>
            <p className="text-sm text-white/75 leading-relaxed pt-2 border-t border-white/15 mt-2">
              {t.footer.addressLineDesktop}
            </p>
            <p className="text-sm text-white/65 leading-relaxed pt-1 max-w-prose">
              {t.footer.disclaimer}
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col lg:items-end gap-4">
            <div
              className="flex flex-wrap lg:justify-end gap-2"
              role="group"
              aria-label="Footer language switcher"
            >
              {(['en', 'hi', 'gu'] as Language[]).map((code) => {
                const active = language === code;
                const label =
                  code === 'en' ? 'English' : code === 'hi' ? 'हिंदी' : 'ગુજરાતી';
                const fontCls =
                  code === 'hi'
                    ? 'font-devanagari'
                    : code === 'gu'
                    ? 'font-gujarati'
                    : 'font-label';
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLanguageChange(code)}
                    aria-pressed={active}
                    className={`min-h-tap-min px-4 rounded-md text-sm transition-colors duration-150 cursor-pointer ${fontCls} ${
                      active
                        ? 'bg-surface text-on-surface font-semibold'
                        : 'border border-white/20 text-white/85 hover:bg-white/10'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setQrModalOpen(true)}
              className="self-start lg:self-end inline-flex items-center gap-2 min-h-tap-min px-4 rounded-md border border-white/25 text-white text-sm font-medium hover:bg-white/10 transition-colors duration-150 cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-[18px] text-masthead-muted"
                aria-hidden="true"
              >
                qr_code_2
              </span>
              <span>{QR_BUTTON_LABEL[language]}</span>
            </button>
          </div>
        </div>
      </footer>

      <OpdQrModal
        isOpen={qrModalOpen}
        language={language}
        onClose={() => setQrModalOpen(false)}
      />
    </div>
  );
}
