import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { CheckInToolPage } from './pages/CheckInToolPage';
import { ConditionsPage } from './pages/ConditionsPage';
import { FindHelpPage } from './pages/FindHelpPage';
import { ForParentsPage } from './pages/ForParentsPage';
import { ForTeachersPage } from './pages/ForTeachersPage';
import { HomePage } from './pages/HomePage';
import { KnowTheSignsPage } from './pages/KnowTheSignsPage';
import { MythsFactsPage } from './pages/MythsFactsPage';
import { AgeBandId, ConditionId, Language, PageId } from './types';

const VALID_PAGES: PageId[] = [
  'home',
  'know-the-signs',
  'conditions',
  'myths-facts',
  'for-parents',
  'for-teachers',
  'check-in-tool',
  'find-help',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [language, setLanguage] = useState<Language>('en');
  const [selectedAgeBand, setSelectedAgeBand] = useState<AgeBandId>('0-3');
  const [selectedCondition, setSelectedCondition] =
    useState<ConditionId>('autism');
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#\/?/, '') as PageId;
      if (VALID_PAGES.includes(hash)) {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const navigate = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : `#/${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAgeBandFromHome = (age: AgeBandId) => {
    setSelectedAgeBand(age);
    navigate('know-the-signs');
  };

  const handleSelectConditionFromHome = (condition: ConditionId) => {
    setSelectedCondition(condition);
    navigate('conditions');
  };

  const handleOpenParentGuideForCondition = (condition: ConditionId) => {
    setSelectedCondition(condition);
    navigate('for-parents');
  };

  return (
    <>
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Layout
        currentPage={currentPage}
        language={language}
        onNavigate={navigate}
        onLanguageChange={setLanguage}
      >
      {currentPage === 'home' && (
        <HomePage
          language={language}
          onNavigate={navigate}
          onSelectAgeBand={handleSelectAgeBandFromHome}
          onSelectCondition={handleSelectConditionFromHome}
        />
      )}
      {currentPage === 'know-the-signs' && (
        <KnowTheSignsPage
          language={language}
          selectedAgeBand={selectedAgeBand}
          onSelectAgeBand={setSelectedAgeBand}
          onNavigate={navigate}
        />
      )}
      {currentPage === 'conditions' && (
        <ConditionsPage
          language={language}
          selectedCondition={selectedCondition}
          onSelectCondition={setSelectedCondition}
          onOpenParentGuide={handleOpenParentGuideForCondition}
          onNavigate={navigate}
        />
      )}
      {currentPage === 'myths-facts' && (
        <MythsFactsPage language={language} onNavigate={navigate} />
      )}
      {currentPage === 'for-parents' && (
        <ForParentsPage
          language={language}
          selectedCondition={selectedCondition}
          onSelectCondition={setSelectedCondition}
          onOpenClinicalGuide={handleSelectConditionFromHome}
          onNavigate={navigate}
        />
      )}
      {currentPage === 'for-teachers' && (
        <ForTeachersPage language={language} onNavigate={navigate} />
      )}
      {currentPage === 'check-in-tool' && (
        <CheckInToolPage language={language} onNavigate={navigate} />
      )}
      {currentPage === 'find-help' && (
        <FindHelpPage language={language} onNavigate={navigate} />
      )}
      </Layout>
    </>
  );
}
