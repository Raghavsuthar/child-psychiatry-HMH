import { useState } from 'react';
import { CONTENT } from '../data/translations';
import { AgeBandId, Language, PageId } from '../types';

interface CheckInToolPageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export function CheckInToolPage({ language, onNavigate }: CheckInToolPageProps) {
  const t = CONTENT[language].checkInPage;
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [selectedAge, setSelectedAge] = useState<AgeBandId>('6-12');
  const [ans1, setAns1] = useState<'yes' | 'sometimes' | 'no' | null>(null);
  const [ans2, setAns2] = useState<'yes' | 'sometimes' | 'no' | null>(null);

  const widthClasses = ['w-1/4', 'w-2/4', 'w-3/4', 'w-full'];
  const anyConcern =
    (ans1 !== null && ans1 !== 'no') || (ans2 !== null && ans2 !== 'no');

  const handleAgeSelect = (age: AgeBandId) => {
    setSelectedAge(age);
    setStep(1);
  };

  const handleAns1 = (val: 'yes' | 'sometimes' | 'no') => {
    setAns1(val);
    setStep(2);
  };

  const handleAns2 = (val: 'yes' | 'sometimes' | 'no') => {
    setAns2(val);
    setStep(3);
  };

  const handleRestart = () => {
    setAns1(null);
    setAns2(null);
    setStep(0);
  };

  return (
    <div className="max-w-3xl mx-auto w-full px-page-margin lg:px-gutter-xl py-10 lg:py-16 flex flex-col gap-10">
      <section className="flex flex-col gap-3 pb-6 border-b border-outline">
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
          {t.title}
        </h1>
        <p className="text-body-md lg:text-body-lg text-on-surface-muted">
          {t.sub}
        </p>
      </section>

      {/* Calm NOT a diagnosis tile */}
      <div
        role="alert"
        className="bg-surface-teal rounded-card p-6 border border-outline-teal shadow-tile flex items-start gap-4"
      >
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface-card border border-outline-teal text-primary shrink-0">
          <span
            className="material-symbols-outlined text-[20px]"
            aria-hidden="true"
          >
            info
          </span>
        </span>
        <div className="flex flex-col gap-1">
          <span className="font-title text-title-lg text-on-surface">
            {t.notDiagnosisTitle}
          </span>
          <span className="text-body-md text-on-surface-muted">
            {t.notDiagnosisBody}
          </span>
        </div>
      </div>

      {/* Step-by-step Framed Check-in Card */}
      <section className="bg-surface-card rounded-card p-6 sm:p-8 lg:p-10 border border-outline shadow-tile flex flex-col gap-8">
        {/* Progress Header */}
        <div className="flex flex-col gap-2.5 pb-6 border-b border-outline">
          <div className="flex items-center justify-between gap-4 text-[13px]">
            <span className="font-semibold text-primary tabular-nums">
              {step < 3 ? t.stepOfLabel(step + 1, 4) : t.finalStepLabel}
            </span>
            <span className="text-on-surface-muted">{t.privacyTag}</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-surface-warm overflow-hidden">
            <div
              className={`h-full bg-primary rounded-full transition-all duration-200 ${widthClasses[step]}`}
            />
          </div>
        </div>

        {/* Step 0: Age Band */}
        {step === 0 && (
          <div className="flex flex-col gap-5">
            <h2 className="font-headline text-headline-md text-on-surface">
              {t.q0Title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {t.ageOptions.map((opt, idx) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleAgeSelect(opt.id)}
                  className="group min-h-tap-min p-4 rounded-md bg-surface text-on-surface border border-outline font-medium text-body-md text-left flex items-center justify-between gap-3 hover:border-primary hover:bg-surface-teal/40 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[12px] font-semibold text-primary tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{opt.label}</span>
                  </div>
                  <span
                    className="material-symbols-outlined text-[18px] text-on-surface-muted group-hover:text-primary transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: Tailored Question 1 */}
        {step === 1 && (
          <div className="flex flex-col gap-5">
            <h2 className="font-headline text-headline-md text-on-surface">
              {t.q1ByAge[selectedAge]}
            </h2>
            <div className="flex flex-col gap-3">
              {t.q1Options.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleAns1(opt.value)}
                  className="group min-h-tap-min px-5 py-4 rounded-md bg-surface text-on-surface border border-outline font-medium text-body-md text-left flex items-center justify-between gap-3 hover:border-primary hover:bg-surface-teal/50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                  <span>{opt.label}</span>
                  <span
                    className="material-symbols-outlined text-[18px] text-on-surface-muted group-hover:text-primary"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>
              ))}
            </div>
            <div>
              <button
                type="button"
                onClick={() => setStep(0)}
                className="inline-flex items-center gap-1.5 min-h-tap-min text-[14px] font-medium text-on-surface-muted hover:text-on-surface cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  arrow_back
                </span>
                <span>{t.backLabel}</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Question 2 */}
        {step === 2 && (
          <div className="flex flex-col gap-5">
            <h2 className="font-headline text-headline-md text-on-surface">
              {t.q2Title}
            </h2>
            <div className="flex flex-col gap-3">
              {t.q2Options.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleAns2(opt.value)}
                  className="group min-h-tap-min px-5 py-4 rounded-md bg-surface text-on-surface border border-outline font-medium text-body-md text-left flex items-center justify-between gap-3 hover:border-primary hover:bg-surface-teal/50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                  <span>{opt.label}</span>
                  <span
                    className="material-symbols-outlined text-[18px] text-on-surface-muted group-hover:text-primary"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>
              ))}
            </div>
            <div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 min-h-tap-min text-[14px] font-medium text-on-surface-muted hover:text-on-surface cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  arrow_back
                </span>
                <span>{t.backLabel}</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Result */}
        {step === 3 && (
          <div className="flex flex-col gap-6">
            <div className="bg-surface-teal rounded-md p-6 border border-outline-teal flex flex-col gap-2">
              <h2 className="font-headline text-headline-md text-on-surface">
                {anyConcern ? t.resultConcernTitle : t.resultSteadyTitle}
              </h2>
              <p className="text-body-md text-on-surface">
                {anyConcern ? t.resultConcernBody : t.resultSteadyBody}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('find-help')}
                className="inline-flex items-center justify-center gap-2 min-h-tap-min px-6 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-primary-soft transition-colors duration-150 cursor-pointer shadow-tile"
              >
                <span>{t.findHelpCta}</span>
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="min-h-tap-min px-5 py-2.5 rounded-md border border-outline bg-surface-card text-on-surface font-label text-label-md hover:bg-surface-warm transition-colors duration-150 cursor-pointer"
              >
                {t.startOverBtn}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Hopeful Next Step */}
      <section className="bg-surface-warm rounded-card p-8 border border-outline shadow-tile flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="font-headline text-headline-md text-on-surface">
          {t.closingTitle}
        </h2>
        <button
          type="button"
          onClick={() => onNavigate('for-parents')}
          className="inline-flex items-center justify-center gap-2 min-h-tap-min px-5 py-2.5 rounded-md bg-deep-navy text-on-deep-navy font-label text-label-md hover:opacity-90 transition-opacity duration-150 shrink-0 cursor-pointer whitespace-nowrap"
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
