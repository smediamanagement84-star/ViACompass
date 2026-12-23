import { useEffect, useRef, useState } from 'react';
import { CountryGuideView } from './components/CountryGuideView';
import { Header } from './components/Header';
import { ServicesPriceList } from './components/ServicesPriceList';
import { DESTINATIONS, GUIDE_TABS } from './data/destinations';
import { GuideTabId } from './types/counselling';

const CHECKLIST_STORAGE_KEY = 'viaabroad_checklist_v2';
const THEME_STORAGE_KEY = 'viaabroad_theme_v1';

const VALID_COUNTRY_IDS = new Set(DESTINATIONS.map((d) => d.id));
const VALID_TAB_IDS = new Set(GUIDE_TABS.map((t) => t.id));

function parseUrlState(): { countryId: string; tab: GuideTabId } {
  try {
    const params = new URLSearchParams(window.location.search);
    const countryParam = params.get('country');
    const tabParam = params.get('tab') as GuideTabId | null;
    return {
      countryId:
        countryParam && VALID_COUNTRY_IDS.has(countryParam)
          ? countryParam
          : 'australia',
      tab: tabParam && VALID_TAB_IDS.has(tabParam) ? tabParam : 'all',
    };
  } catch {
    return { countryId: 'australia', tab: 'all' };
  }
}

function loadCheckedDocs(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {};
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore
    }
    return 'light';
  });

  const initialUrlState = useRef(parseUrlState());
  const [selectedCountryId, setSelectedCountryId] = useState<string>(
    initialUrlState.current.countryId
  );
  const [activeTab, setActiveTab] = useState<GuideTabId>(
    initialUrlState.current.tab
  );
  const [baselineOpen, setBaselineOpen] = useState<boolean>(false);
  const [checkedDocs, setCheckedDocs] =
    useState<Record<string, boolean>>(loadCheckedDocs);

  const baselineRef = useRef<HTMLElement | null>(null);
  const dossierRef = useRef<HTMLDivElement | null>(null);
  const sectionTabsRef = useRef<HTMLDivElement | null>(null);
  const servicesRef = useRef<HTMLElement | null>(null);
  const isFirstUrlSyncRef = useRef(true);
  const isPoppingRef = useRef(false);

  useEffect(() => {
    const handlePopState = () => {
      const next = parseUrlState();
      isPoppingRef.current = true;
      setSelectedCountryId(next.countryId);
      setActiveTab(next.tab);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (isFirstUrlSyncRef.current) {
      isFirstUrlSyncRef.current = false;
      return;
    }
    if (isPoppingRef.current) {
      isPoppingRef.current = false;
      return;
    }
    try {
      const params = new URLSearchParams(window.location.search);
      params.set('country', selectedCountryId);
      params.set('tab', activeTab);
      const nextSearch = `?${params.toString()}`;
      if (window.location.search !== nextSearch) {
        window.history.pushState(
          null,
          '',
          `${window.location.pathname}${nextSearch}${window.location.hash}`
        );
      }
    } catch {
      // ignore
    }
  }, [selectedCountryId, activeTab]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedDocs));
    } catch {
      // ignore
    }
  }, [checkedDocs]);

  const handleToggleDoc = (itemId: string) => {
    setCheckedDocs((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const handleResetCountryDocs = (_countryId: string, itemIds: string[]) => {
    setCheckedDocs((prev) => {
      const next = { ...prev };
      for (const id of itemIds) {
        delete next[id];
      }
      return next;
    });
  };

  const handleJumpSection = (tab: GuideTabId) => {
    setActiveTab(tab);
    requestAnimationFrame(() => {
      if (tab === 'all') {
        dossierRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        sectionTabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleJumpBaseline = () => {
    setBaselineOpen(true);
    baselineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleJumpServices = () => {
    servicesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePrintGuide = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC] transition-colors duration-200">
      <Header
        activeTab={activeTab}
        onJumpSection={handleJumpSection}
        onJumpBaseline={handleJumpBaseline}
        onJumpServices={handleJumpServices}
        onPrintGuide={handlePrintGuide}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-5">
        <CountryGuideView
          selectedCountryId={selectedCountryId}
          onSelectCountry={(id) => setSelectedCountryId(id)}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          baselineOpen={baselineOpen}
          onToggleBaseline={() => setBaselineOpen((v) => !v)}
          baselineRef={baselineRef}
          dossierRef={dossierRef}
          sectionTabsRef={sectionTabsRef}
          checkedDocs={checkedDocs}
          onToggleDoc={handleToggleDoc}
          onResetCountryDocs={handleResetCountryDocs}
          theme={theme}
          onToggleTheme={() =>
            setTheme((t) => (t === 'light' ? 'dark' : 'light'))
          }
        />

        <ServicesPriceList sectionRef={servicesRef} />
      </main>

      <footer className="no-print border-t border-[#E2E0DC] dark:border-[#1E293B] bg-white dark:bg-[#111827] mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
          <span>
            ViACompass — Study Abroad Country Guide for Nepali Students (A–Z)
          </span>
          <span>
            Verify final embassy fee schedules, Ministry of Education, Science and
            Technology (MoEST) No Objection Certificate (NOC) rules, and university
            deadlines prior to lodgement.
          </span>
        </div>
      </footer>
    </div>
  );
}
