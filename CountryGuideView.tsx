import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  FileCheck2,
  HelpCircle,
  Moon,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Stamp,
  Sun,
  UserCheck,
} from 'lucide-react';
import {
  BASELINE_NEPAL_DOCS,
  DESTINATIONS,
  GUIDE_TABS,
} from '../data/destinations';
import {
  ChecklistTemplateItem,
  CountryGuide,
  CurrencyCode,
  GuideTabId,
} from '../types/counselling';
import { CountryFlag } from './CountryFlag';
import { RichText } from './RichText';

interface SectionStyle {
  dot: string;
  tabActive: string;
  cardBorder: string;
  snapshotAccent: string;
  headerBg: string;
  badgeBg: string;
  headingText: string;
  labelText: string;
}

const SECTION_STYLES: Record<Exclude<GuideTabId, 'all'>, SectionStyle> = {
  '1': {
    dot: 'bg-[#1D4ED8] dark:bg-[#60A5FA]',
    tabActive:
      'border-[#1D4ED8] dark:border-[#60A5FA] text-[#1D4ED8] dark:text-[#60A5FA]',
    cardBorder: 'border-[#BFDBFE] dark:border-[#1E3A8A]',
    snapshotAccent: 'border-t-2 border-t-[#1D4ED8] dark:border-t-[#60A5FA]',
    headerBg: 'bg-[#EFF6FF] dark:bg-[#1E3A8A]/25',
    badgeBg: 'bg-[#1D4ED8] dark:bg-[#2563EB] text-white',
    headingText: 'text-[#1E3A8A] dark:text-[#93C5FD]',
    labelText: 'text-[#1E40AF] dark:text-[#93C5FD]',
  },
  '2': {
    dot: 'bg-[#047857] dark:bg-[#34D399]',
    tabActive:
      'border-[#047857] dark:border-[#34D399] text-[#047857] dark:text-[#34D399]',
    cardBorder: 'border-[#A7F3D0] dark:border-[#065F46]',
    snapshotAccent: 'border-t-2 border-t-[#047857] dark:border-t-[#34D399]',
    headerBg: 'bg-[#ECFDF5] dark:bg-[#064E3B]/25',
    badgeBg: 'bg-[#047857] dark:bg-[#059669] text-white',
    headingText: 'text-[#065F46] dark:text-[#6EE7B7]',
    labelText: 'text-[#065F46] dark:text-[#6EE7B7]',
  },
  '3': {
    dot: 'bg-[#4338CA] dark:bg-[#818CF8]',
    tabActive:
      'border-[#4338CA] dark:border-[#818CF8] text-[#4338CA] dark:text-[#818CF8]',
    cardBorder: 'border-[#C7D2FE] dark:border-[#312E81]',
    snapshotAccent: 'border-t-2 border-t-[#4338CA] dark:border-t-[#818CF8]',
    headerBg: 'bg-[#EEF2FF] dark:bg-[#312E81]/25',
    badgeBg: 'bg-[#4338CA] dark:bg-[#4F46E5] text-white',
    headingText: 'text-[#312E81] dark:text-[#A5B4FC]',
    labelText: 'text-[#3730A3] dark:text-[#A5B4FC]',
  },
  '4': {
    dot: 'bg-[#475569] dark:bg-[#94A3B8]',
    tabActive:
      'border-[#475569] dark:border-[#94A3B8] text-[#334155] dark:text-[#CBD5E1]',
    cardBorder: 'border-[#CBD5E1] dark:border-[#334155]',
    snapshotAccent: 'border-t-2 border-t-[#475569] dark:border-t-[#94A3B8]',
    headerBg: 'bg-[#F1F5F9] dark:bg-[#1E293B]/60',
    badgeBg: 'bg-[#475569] dark:bg-[#475569] text-white',
    headingText: 'text-[#1E293B] dark:text-[#E2E8F0]',
    labelText: 'text-[#334155] dark:text-[#CBD5E1]',
  },
  '5': {
    dot: 'bg-[#0F766E] dark:bg-[#2DD4BF]',
    tabActive:
      'border-[#0F766E] dark:border-[#2DD4BF] text-[#0F766E] dark:text-[#2DD4BF]',
    cardBorder: 'border-[#99F6E4] dark:border-[#115E59]',
    snapshotAccent: 'border-t-2 border-t-[#0F766E] dark:border-t-[#2DD4BF]',
    headerBg: 'bg-[#F0FDFA] dark:bg-[#134E4A]/25',
    badgeBg: 'bg-[#0F766E] dark:bg-[#0D9488] text-white',
    headingText: 'text-[#115E59] dark:text-[#5EEAD4]',
    labelText: 'text-[#115E59] dark:text-[#5EEAD4]',
  },
  '6': {
    dot: 'bg-[#7E22CE] dark:bg-[#C084FC]',
    tabActive:
      'border-[#7E22CE] dark:border-[#C084FC] text-[#7E22CE] dark:text-[#C084FC]',
    cardBorder: 'border-[#E9D5FF] dark:border-[#581C87]',
    snapshotAccent: 'border-t-2 border-t-[#7E22CE] dark:border-t-[#C084FC]',
    headerBg: 'bg-[#FAF5FF] dark:bg-[#581C87]/25',
    badgeBg: 'bg-[#7E22CE] dark:bg-[#9333EA] text-white',
    headingText: 'text-[#6B21A8] dark:text-[#D8B4FE]',
    labelText: 'text-[#6B21A8] dark:text-[#D8B4FE]',
  },
  '7': {
    dot: 'bg-[#BE123C] dark:bg-[#FB7185]',
    tabActive:
      'border-[#BE123C] dark:border-[#FB7185] text-[#BE123C] dark:text-[#FB7185]',
    cardBorder: 'border-[#FECDD3] dark:border-[#881337]',
    snapshotAccent: 'border-t-2 border-t-[#BE123C] dark:border-t-[#FB7185]',
    headerBg: 'bg-[#FFF1F2] dark:bg-[#881337]/25',
    badgeBg: 'bg-[#BE123C] dark:bg-[#E11D48] text-white',
    headingText: 'text-[#9F1239] dark:text-[#FDA4AF]',
    labelText: 'text-[#9F1239] dark:text-[#FDA4AF]',
  },
};

const CHECKLIST_CATEGORY_COLORS: Record<
  ChecklistTemplateItem['category'],
  string
> = {
  'Baseline Nepal': 'text-[#475569] dark:text-[#94A3B8]',
  Academic: 'text-[#1D4ED8] dark:text-[#60A5FA]',
  Financial: 'text-[#047857] dark:text-[#34D399]',
  Government: 'text-[#4338CA] dark:text-[#818CF8]',
  Prepared: 'text-[#334155] dark:text-[#CBD5E1]',
};

const RATE_ANCHORS: Record<CurrencyCode, string> = {
  AUD: '1 Australian Dollar (AUD) ≈ NRS 91',
  CAD: '1 Canadian Dollar (CAD) ≈ NRS 99',
  DKK: '1 Danish Krone (DKK) ≈ NRS 19.6',
  EUR: '1 Euro (EUR) ≈ NRS 148',
  INR: '1 Indian Rupee (INR) = NRS 1.60 (fixed peg)',
  JPY: '10 Japanese Yen (JPY) ≈ NRS 9.1',
  NZD: '1 New Zealand Dollar (NZD) ≈ NRS 81',
  USD: '1 US Dollar (USD) ≈ NRS 136',
  AED: '1 UAE Dirham (AED) ≈ NRS 37',
  GBP: '1 British Pound (£ / GBP) ≈ NRS 174',
};

interface CountryGuideViewProps {
  selectedCountryId: string;
  onSelectCountry: (id: string) => void;
  activeTab: GuideTabId;
  onSelectTab: (tab: GuideTabId) => void;
  baselineOpen: boolean;
  onToggleBaseline: () => void;
  baselineRef: React.RefObject<HTMLElement | null>;
  dossierRef: React.RefObject<HTMLDivElement | null>;
  sectionTabsRef: React.RefObject<HTMLDivElement | null>;
  checkedDocs: Record<string, boolean>;
  onToggleDoc: (itemId: string) => void;
  onResetCountryDocs: (countryId: string, itemIds: string[]) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

interface SearchHit {
  countryId: string;
  countryTitle: string;
  sectionLabel: string;
  targetTab: GuideTabId;
  snippet: string;
}

function stripMarkdown(text: string): string {
  return text.replace(/\*\*/g, '').replace(/\*/g, '');
}

function parseLabeledItem(raw: string): { label: string | null; body: string } {
  const match = raw.match(/^\*\*([^*:]+):\*\*\s*(.+)$/);
  if (match) {
    return { label: match[1].trim(), body: match[2].trim() };
  }
  return { label: null, body: raw };
}

const HighlightMatch: React.FC<{ text: string; query: string }> = ({
  text,
  query,
}) => {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const lower = text.toLowerCase();
  const qLower = q.toLowerCase();
  const idx = lower.indexOf(qLower);
  if (idx === -1) return <>{text}</>;

  const start = Math.max(0, idx - 48);
  const prefix = start > 0 ? '…' : '';
  const before = text.slice(start, idx);
  const match = text.slice(idx, idx + q.length);
  const after = text.slice(idx + q.length);

  return (
    <>
      {prefix}
      {before}
      <mark className="bg-[#FEF08A] dark:bg-[#854D0E] text-[#0F172A] dark:text-[#FEF9C3] px-0.5 rounded-[2px] font-semibold">
        {match}
      </mark>
      {after}
    </>
  );
};

const SectionRows: React.FC<{
  items: string[];
  labelClassName: string;
}> = ({ items, labelClassName }) => (
  <div className="divide-y divide-[#E2E0DC]/75 dark:divide-[#1E293B]">
    {items.map((raw, idx) => {
      const { label, body } = parseLabeledItem(raw);
      return (
        <div
          key={idx}
          className="py-2.5 first:pt-0 last:pb-0 text-sm leading-relaxed"
        >
          {label ? (
            <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] gap-1 sm:gap-4 items-baseline">
              <div className={`text-xs font-semibold ${labelClassName}`}>
                {label}
              </div>
              <div className="text-[#334155] dark:text-[#CBD5E1]">
                <RichText text={body} />
              </div>
            </div>
          ) : (
            <div className="text-[#334155] dark:text-[#CBD5E1]">
              <RichText text={body} />
            </div>
          )}
        </div>
      );
    })}
  </div>
);

export const CountryGuideView: React.FC<CountryGuideViewProps> = ({
  selectedCountryId,
  onSelectCountry,
  activeTab,
  onSelectTab,
  baselineOpen,
  onToggleBaseline,
  baselineRef,
  dossierRef,
  sectionTabsRef,
  checkedDocs,
  onToggleDoc,
  onResetCountryDocs,
  theme,
  onToggleTheme,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [missingOnly, setMissingOnly] = useState(false);
  const [copiedTarget, setCopiedTarget] = useState<'cost' | 'checklist' | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const currentIndex = DESTINATIONS.findIndex((d) => d.id === selectedCountryId);
  const safeIndex = currentIndex >= 0 ? currentIndex : 0;
  const country: CountryGuide = DESTINATIONS[safeIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (e.key === '/' && !isInput) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (
        e.key === 'Escape' &&
        document.activeElement === searchInputRef.current
      ) {
        setSearchQuery('');
        searchInputRef.current?.blur();
      } else if (
        !isInput &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !e.shiftKey &&
        (e.key === 'ArrowLeft' || e.key === 'ArrowRight')
      ) {
        e.preventDefault();
        const delta = e.key === 'ArrowLeft' ? -1 : 1;
        const nextIdx =
          (safeIndex + delta + DESTINATIONS.length) % DESTINATIONS.length;
        onSelectCountry(DESTINATIONS[nextIdx].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [safeIndex, onSelectCountry]);

  const handlePrev = () => {
    const prevIdx =
      (safeIndex - 1 + DESTINATIONS.length) % DESTINATIONS.length;
    onSelectCountry(DESTINATIONS[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (safeIndex + 1) % DESTINATIONS.length;
    onSelectCountry(DESTINATIONS[nextIdx].id);
  };

  const searchHits = useMemo<SearchHit[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const perCountryHits: SearchHit[][] = [];

    for (const c of DESTINATIONS) {
      const pools: { label: string; tab: GuideTabId; texts: string[] }[] = [
        {
          label: 'At-a-Glance Student Fit',
          tab: 'all',
          texts: [
            c.counselling.studentFit.academicsAndGap,
            c.counselling.studentFit.englishOrWaiver,
            c.counselling.studentFit.bankAccountAndSponsor,
            c.counselling.studentFit.spouseRule,
            c.counselling.studentFit.topRefusalTrap,
            c.counselling.studentFit.borderlineBackup,
          ],
        },
        {
          label: 'Before You Fly Cost & Time (Kati Lagcha?)',
          tab: 'all',
          texts: [
            c.quickAnswer.cashBeforeFlyingNRS,
            ...c.quickAnswer.cashBreakdown,
            c.quickAnswer.bankBalanceShowNRS,
            c.quickAnswer.bankShowRule,
            c.quickAnswer.totalTimeline,
          ],
        },
        { label: '1. Academic & Tests', tab: '1', texts: c.section1.items },
        {
          label: '2. Financial & Sponsor Rules',
          tab: '2',
          texts: [...c.section2.items, c.counselling.sponsorIncomeRule],
        },
        {
          label: '3. Government & Medical Docs',
          tab: '3',
          texts: c.section3.items,
        },
        {
          label: '4. Docs to Be Prepared & Notarized',
          tab: '4',
          texts: [...c.section4.items, ...c.notarizationDocs],
        },
        {
          label: '5. Process & Costs',
          tab: '5',
          texts: [...c.section5.steps, ...c.section5.costs],
        },
        {
          label: '6. Work, Post-Study Work, Gap & Dependents',
          tab: '6',
          texts: [
            c.counselling.partTimeWork,
            c.counselling.partTimeReality,
            c.counselling.postStudyWork,
            c.counselling.dependentPolicy,
            c.counselling.gapPolicy,
            c.counselling.intakeCutoffs,
          ],
        },
        {
          label: '7. Questions & Answers (Q&A), Red Flags & Interview Prep',
          tab: '7',
          texts: [
            ...c.counselling.redFlags,
            ...c.counselling.interviewQuestions.map(
              (iq) => `${iq.question} ${iq.tip}`
            ),
            ...c.counselling.faqs.map((f) => `${f.question} ${f.answer}`),
          ],
        },
      ];

      const countryMatches: SearchHit[] = [];
      for (const pool of pools) {
        const match = pool.texts.find((t) => t.toLowerCase().includes(q));
        if (match) {
          countryMatches.push({
            countryId: c.id,
            countryTitle: c.title,
            sectionLabel: pool.label,
            targetTab: pool.tab,
            snippet: match.replace(/\*\*/g, '').replace(/\*/g, ''),
          });
        }
      }
      if (countryMatches.length > 0) {
        perCountryHits.push(countryMatches);
      }
    }

    const interleaved: SearchHit[] = [];
    let round = 0;
    while (interleaved.length < 20) {
      let addedInRound = false;
      for (const list of perCountryHits) {
        if (round < list.length) {
          interleaved.push(list[round]);
          addedInRound = true;
          if (interleaved.length >= 20) break;
        }
      }
      if (!addedInRound) break;
      round += 1;
    }

    return interleaved;
  }, [searchQuery]);

  const checkedCount = country.checklist.filter(
    (item) => Boolean(checkedDocs[item.id])
  ).length;
  const missingCount = country.checklist.length - checkedCount;
  const progressPct =
    country.checklist.length > 0
      ? Math.round((checkedCount / country.checklist.length) * 100)
      : 0;

  const stage1OfferItems = country.checklist.filter(
    (item) => item.stage === 'offer'
  );
  const stage2VisaItems = country.checklist.filter(
    (item) => item.stage === 'visa'
  );
  const visibleStage1Items = missingOnly
    ? stage1OfferItems.filter((item) => !checkedDocs[item.id])
    : stage1OfferItems;
  const visibleStage2Items = missingOnly
    ? stage2VisaItems.filter((item) => !checkedDocs[item.id])
    : stage2VisaItems;

  const handleCopy = async (target: 'cost' | 'checklist', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedTarget(target);
    if (copyTimeoutRef.current !== null) {
      window.clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = window.setTimeout(() => {
      setCopiedTarget(null);
    }, 2000);
  };

  const buildCostWhatsAppText = () => {
    const lines = [
      `${country.title} — Before You Fly Cost & Timeline (Verified ${country.lastVerified})`,
      '',
      `1. Actual Cash Needed Before Flying: ${country.quickAnswer.cashBeforeFlyingNRS}`,
      ...country.quickAnswer.cashBreakdown.map(
        (item) => `- ${stripMarkdown(item)}`
      ),
      '',
      `2. Bank Balance Show (Proof Only, Not Spent): ${country.quickAnswer.bankBalanceShowNRS}`,
      `Rule: ${stripMarkdown(country.quickAnswer.bankShowRule)}`,
      '',
      `3. Total Timeline: ${country.quickAnswer.totalTimeline}`,
      '',
      `Note: ${RATE_ANCHORS[country.calculator.currency]}. Verify live NRB rate & university invoice before remittance.`,
    ];
    return lines.join('\n');
  };

  const buildChecklistWhatsAppText = () => {
    const exportRemainingOnly =
      checkedCount > 0 && checkedCount < country.checklist.length;
    const filterFn = (item: ChecklistTemplateItem) =>
      exportRemainingOnly ? !checkedDocs[item.id] : true;

    const s1 = stage1OfferItems.filter(filterFn);
    const s2 = stage2VisaItems.filter(filterFn);

    const formatItem = (item: ChecklistTemplateItem) => {
      const tags: string[] = [];
      if (item.requiresNotarization) tags.push('Notarize/Attest');
      if (item.expiryNote) tags.push(item.expiryNote);
      const tagStr = tags.length > 0 ? ` [${tags.join(' | ')}]` : '';
      return `- [ ] ${item.label}${tagStr}: ${item.detail}`;
    };

    const lines = [
      exportRemainingOnly
        ? `${country.title} — Remaining Documents Needed (${missingCount} of ${country.checklist.length})`
        : `${country.title} — Complete Document Checklist (${country.checklist.length} items)`,
      `Rules verified: ${country.lastVerified}`,
    ];

    if (s1.length > 0) {
      lines.push('', `Stage 1 · Needed Now for Offer Letter (${s1.length}):`);
      lines.push(...s1.map(formatItem));
    }
    if (s2.length > 0) {
      lines.push('', `Stage 2 · After Offer / For Visa (${s2.length}):`);
      lines.push(...s2.map(formatItem));
    }

    return lines.join('\n');
  };

  const showSection = (id: GuideTabId) =>
    activeTab === 'all' || activeTab === id;

  const renderChecklistButton = (item: ChecklistTemplateItem) => {
    const isChecked = Boolean(checkedDocs[item.id]);
    const isNotarized = Boolean(item.requiresNotarization);
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => onToggleDoc(item.id)}
        className={`print-break-inside-avoid w-full text-left p-3 rounded-lg border transition-colors cursor-pointer flex items-start gap-2.5 ${
          isNotarized && !isChecked
            ? 'print-notarize-box border-[#F59E0B]/45 bg-[#FFFBEB]/80 dark:bg-[#78350F]/15 hover:border-[#D97706]'
            : 'border-[#E2E0DC] dark:border-[#1E293B] bg-[#FAF8F5] dark:bg-[#0B1120] hover:border-[#1D4ED8] dark:hover:border-[#60A5FA]'
        }`}
      >
        <span
          className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
            isChecked
              ? 'bg-[#15803D] border-[#15803D] text-white'
              : isNotarized
              ? 'border-[#D97706] dark:border-[#F59E0B] bg-white dark:bg-[#111827]'
              : 'border-[#CBD5E1] dark:border-[#475569] bg-white dark:bg-[#111827]'
          }`}
        >
          {isChecked && <Check className="w-3 h-3" aria-hidden="true" />}
        </span>
        <div className="space-y-1 min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <span
              className={`text-[11px] font-semibold ${CHECKLIST_CATEGORY_COLORS[item.category]}`}
            >
              {item.category}
            </span>
            <div className="flex flex-wrap items-center gap-1">
              {item.expiryNote && (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#F1F5F9] dark:bg-[#1E293B] text-[#475569] dark:text-[#94A3B8] border border-[#E2E0DC] dark:border-[#334155]">
                  <Clock className="w-2.5 h-2.5" aria-hidden="true" />
                  {item.expiryNote}
                </span>
              )}
              {isNotarized && (
                <span className="print-notarize-badge inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#FEF3C7] dark:bg-[#78350F]/50 text-[#92400E] dark:text-[#FCD34D] border border-[#F59E0B]/35">
                  Notarize / Attest
                </span>
              )}
            </div>
          </div>
          <div
            className={`text-xs font-semibold leading-snug ${
              isChecked
                ? 'line-through text-[#64748B]'
                : 'text-[#0F172A] dark:text-[#F8FAFC]'
            }`}
          >
            {item.label}
          </div>
          <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8] leading-snug">
            {item.detail}
          </div>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-4">
      {/* Compact Above-the-Fold Masthead + Instant Global Search */}
      <section className="no-print bg-white dark:bg-[#111827] border border-[#E2E0DC] dark:border-[#1E293B] rounded-xl p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight">
              Nepal Study Abroad Country Guide
            </h1>
            <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              Counsellor Desk Reference · {DESTINATIONS.length} Destinations (A–Z) · Costs in Nepalese Rupees (NRS)
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E0DC] dark:border-[#334155] bg-[#FAF8F5] dark:bg-[#0B1120] hover:border-[#1D4ED8] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] min-h-[36px] cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Dark Mode</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            )}
          </button>
        </div>

        <div className="relative">
          <Search
            className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3 pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search any student query across all ${DESTINATIONS.length} countries (e.g. 28-day rule, FTS, spouse, gap, Kar Chuktani, MOI waiver, uncle)...`}
            className="w-full pl-10 pr-16 py-2 rounded-lg border border-[#E2E0DC] dark:border-[#334155] bg-[#FAF8F5] dark:bg-[#0B1120] text-sm text-[#0F172A] dark:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          />
          {!searchQuery && (
            <kbd className="hidden sm:inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-mono text-[#64748B] dark:text-[#94A3B8] border border-[#E2E0DC] dark:border-[#334155] rounded bg-white dark:bg-[#111827] absolute right-3 top-2.5 pointer-events-none">
              /
            </kbd>
          )}

          {searchHits.length > 0 && (
            <div className="mt-2 border border-[#E2E0DC] dark:border-[#334155] rounded-lg bg-white dark:bg-[#0B1120] divide-y divide-[#E2E0DC] dark:divide-[#1E293B] max-h-72 overflow-y-auto">
              {searchHits.map((hit, idx) => (
                <button
                  key={`${hit.countryId}-${hit.targetTab}-${idx}`}
                  type="button"
                  onClick={() => {
                    onSelectCountry(hit.countryId);
                    onSelectTab(hit.targetTab);
                    setSearchQuery('');
                    requestAnimationFrame(() => {
                      if (hit.targetTab === 'all') {
                        dossierRef.current?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'start',
                        });
                      } else {
                        sectionTabsRef.current?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'start',
                        });
                      }
                    });
                  }}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#FAF8F5] dark:hover:bg-[#1E293B] transition-colors cursor-pointer space-y-0.5"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                    <CountryFlag countryId={hit.countryId} size="sm" />
                    <span>
                      {hit.countryTitle} · {hit.sectionLabel}
                    </span>
                  </div>
                  <div className="text-xs text-[#334155] dark:text-[#CBD5E1] line-clamp-2">
                    <HighlightMatch text={hit.snippet} query={searchQuery} />
                  </div>
                </button>
              ))}
            </div>
          )}

          {searchQuery.trim().length >= 2 && searchHits.length === 0 && (
            <div className="mt-2 px-4 py-2.5 text-xs text-[#64748B] dark:text-[#94A3B8] border border-[#E2E0DC] dark:border-[#334155] rounded-lg bg-[#FAF8F5] dark:bg-[#0B1120]">
              No matches found for &ldquo;{searchQuery}&rdquo;. Try another keyword.
            </div>
          )}
        </div>
      </section>

      {/* All-Countries Visible Selector Grid */}
      <div className="no-print bg-white dark:bg-[#111827] border border-[#E2E0DC] dark:border-[#1E293B] rounded-xl p-3 space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
            Select Destination (A–Z) ·{' '}
            <span className="font-mono text-[#0F172A] dark:text-[#F8FAFC] tabular-nums">
              {country.index} / {DESTINATIONS.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous destination"
              className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#E2E0DC] dark:border-[#334155] bg-[#FAF8F5] dark:bg-[#0B1120] text-xs font-medium text-[#475569] dark:text-[#CBD5E1] hover:border-[#1D4ED8] min-h-[30px] cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Prev</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next destination"
              className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#E2E0DC] dark:border-[#334155] bg-[#FAF8F5] dark:bg-[#0B1120] text-xs font-medium text-[#475569] dark:text-[#CBD5E1] hover:border-[#1D4ED8] min-h-[30px] cursor-pointer"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-1.5">
          {DESTINATIONS.map((item) => {
            const isSelected = item.id === country.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCountry(item.id)}
                className={`inline-flex items-center justify-start gap-2 px-2.5 py-2 rounded-lg text-xs font-medium min-h-[36px] cursor-pointer transition-colors border ${
                  isSelected
                    ? 'bg-[#0F172A] dark:bg-[#F8FAFC] text-white dark:text-[#0F172A] border-[#0F172A] dark:border-[#F8FAFC] font-semibold'
                    : 'bg-[#FAF8F5] dark:bg-[#0B1120] text-[#475569] dark:text-[#94A3B8] border-[#E2E0DC] dark:border-[#1E293B] hover:border-[#1D4ED8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                }`}
              >
                <CountryFlag countryId={item.id} size="sm" />
                <span className="truncate">{item.navName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Collapsible Baseline Nepal-Side Documents */}
      <section
        ref={baselineRef}
        className="no-print scroll-mt-20 bg-white dark:bg-[#111827] border border-[#E2E0DC] dark:border-[#1E293B] rounded-xl overflow-hidden"
      >
        <button
          type="button"
          onClick={onToggleBaseline}
          aria-expanded={baselineOpen}
          className="w-full px-4 sm:px-5 py-3 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FAF8F5] dark:hover:bg-[#0B1120]/60 transition-colors"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <ShieldCheck
              className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0"
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 min-w-0">
              <h2 className="font-serif text-sm sm:text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {BASELINE_NEPAL_DOCS.title}
              </h2>
              <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                Passport, Bank Rules, Ministry of Education No Objection Certificate (NOC) &amp; Police Clearance
              </span>
            </div>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
              baselineOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {baselineOpen && (
          <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-[#E2E0DC] dark:border-[#1E293B] grid grid-cols-1 md:grid-cols-2 gap-4">
            {BASELINE_NEPAL_DOCS.items.map((item) => (
              <div key={item.id} className="space-y-1">
                <h3 className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                  {item.label}
                </h3>
                <p className="text-xs sm:text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                  <RichText text={item.content} />
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Main Country Dossier + Sticky Checklist Sidebar */}
      <div
        ref={dossierRef}
        className="scroll-mt-20 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start"
      >
        <article className="xl:col-span-8 bg-white dark:bg-[#111827] border border-[#E2E0DC] dark:border-[#1E293B] rounded-xl p-5 sm:p-7 space-y-5">
          {/* Country Header */}
          <div className="print-break-inside-avoid border-b border-[#E2E0DC] dark:border-[#1E293B] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
                <span className="font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                  {country.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{country.regionLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{country.visaPathway}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[#64748B] dark:text-[#94A3B8]">
                  Verified {country.lastVerified}
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight flex items-center gap-3">
                <CountryFlag countryId={country.id} size="lg" />
                <span>{country.title}</span>
              </h2>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                Intakes: {country.counselling.intakes.join(' · ')} ·{' '}
                {country.counselling.leadTimeMonths}
              </p>
            </div>

            <a
              href="#country-checklist"
              className="xl:hidden no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E0DC] dark:border-[#334155] bg-[#FAF8F5] dark:bg-[#0B1120] text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] self-start shrink-0"
            >
              <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-mono tabular-nums">
                Checklist ({checkedCount}/{country.checklist.length})
              </span>
              <ArrowDown className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>

          {activeTab === 'all' && (
            <>
              {/* 4-Tile Snapshot Ribbon (Color-Matched to Target Sections) */}
              <div className="print-break-inside-avoid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {country.snapshot.map((card, i) => {
                  const style =
                    card.targetTab !== 'all' ? SECTION_STYLES[card.targetTab] : null;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        onSelectTab(card.targetTab);
                        requestAnimationFrame(() => {
                          sectionTabsRef.current?.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start',
                          });
                        });
                      }}
                      className={`text-left p-3.5 rounded-lg border border-[#E2E0DC] dark:border-[#1E293B] bg-[#FAF8F5] dark:bg-[#0B1120] hover:border-[#1D4ED8] dark:hover:border-[#60A5FA] transition-colors cursor-pointer space-y-1 ${
                        style ? style.snapshotAccent : ''
                      }`}
                    >
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                    {style && (
                      <span
                        className={`w-1.5 h-1.5 rounded-[1px] shrink-0 ${style.dot}`}
                        aria-hidden="true"
                      />
                    )}
                    <span className="truncate">{card.label}</span>
                  </div>
                  <div className="font-mono text-sm font-semibold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
                    {card.value}
                  </div>
                  <div className="text-[11px] text-[#475569] dark:text-[#94A3B8] leading-snug">
                    <RichText text={card.note} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Before You Fly — Quick Answer ("Kati Lagcha?") */}
          <section
            aria-label="Before you fly cost and timeline summary"
            className="print-break-inside-avoid rounded-xl border border-[#E2E0DC] dark:border-[#1E293B] bg-[#FAF8F5] dark:bg-[#0B1120] p-4 sm:p-5 space-y-3.5"
          >
            <div className="border-b border-[#E2E0DC] dark:border-[#1E293B] pb-2.5 flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
              <div>
                <h3 className="font-serif text-base sm:text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  &ldquo;{country.title} Jana Kati Lagcha?&rdquo; — Cash Spent vs Bank Show &amp; Timeline
                </h3>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                  Separate actual out-of-pocket expenses before flying from the held bank balance required as visa proof
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('cost', buildCostWhatsAppText())}
                className={`no-print inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors shrink-0 self-start cursor-pointer ${
                  copiedTarget === 'cost'
                    ? 'border-[#15803D] bg-[#ECFDF5] dark:bg-[#064E3B]/40 text-[#15803D] dark:text-[#4ADE80]'
                    : 'border-[#E2E0DC] dark:border-[#334155] bg-white dark:bg-[#111827] text-[#334155] dark:text-[#CBD5E1] hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]'
                }`}
              >
                {copiedTarget === 'cost' ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy for WhatsApp</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              {/* Cash Needed Before Flying */}
              <div className="lg:col-span-5 space-y-2">
                <div className="text-[11px] font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                  1. Actual Cash Needed Before Flying (Kharcha)
                </div>
                <div className="font-mono text-base font-semibold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
                  {country.quickAnswer.cashBeforeFlyingNRS}
                </div>
                <ul className="space-y-1.5 text-xs text-[#334155] dark:text-[#CBD5E1] leading-relaxed list-disc pl-4">
                  {country.quickAnswer.cashBreakdown.map((item, idx) => (
                    <li key={idx}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bank Balance Show */}
              <div className="lg:col-span-4 space-y-2 lg:border-l lg:border-[#E2E0DC] dark:lg:border-[#1E293B] lg:pl-4">
                <div className="text-[11px] font-semibold text-[#047857] dark:text-[#34D399]">
                  2. Bank Balance Show (Not Spent — Proof Only)
                </div>
                <div className="font-mono text-base font-semibold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
                  {country.quickAnswer.bankBalanceShowNRS}
                </div>
                <p className="text-xs text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                  <RichText text={country.quickAnswer.bankShowRule} />
                </p>
              </div>

              {/* Timeline */}
              <div className="lg:col-span-3 space-y-2 lg:border-l lg:border-[#E2E0DC] dark:lg:border-[#1E293B] lg:pl-4">
                <div className="text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8]">
                  3. Total Time (Time Kati Lagcha)
                </div>
                <div className="font-mono text-sm font-semibold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
                  {country.quickAnswer.totalTimeline}
                </div>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                  Offer Letter to visa &amp; departure ({country.counselling.leadTimeMonths}).
                </p>
              </div>
            </div>

            <div className="pt-2.5 border-t border-[#E2E0DC]/80 dark:border-[#1E293B] text-[11px] text-[#64748B] dark:text-[#94A3B8] flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono tabular-nums">
                Reference conversion used: {RATE_ANCHORS[country.calculator.currency]}
              </span>
              <span>
                Verify live Nepal Rastra Bank (NRB) rate before tuition remittance.
              </span>
            </div>
          </section>

          {/* 3-Minute Student Eligibility & Fit Strip */}
          <section
            aria-label="At-a-glance student fit filter"
            className="print-break-inside-avoid rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0B1120] p-4 sm:p-5 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E0DC] dark:border-[#1E293B] pb-2.5">
              <div className="flex items-center gap-2">
                <UserCheck
                  className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0"
                  aria-hidden="true"
                />
                <h3 className="font-serif text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  At-a-Glance Student Fit (3-Minute Desk Check)
                </h3>
              </div>
              <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                Check these 6 verdicts first before recommending {country.title}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-[#FAF8F5] dark:bg-[#111827] border border-[#E2E0DC] dark:border-[#1E293B] space-y-1">
                <div className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                  Academics &amp; Study Gap
                </div>
                <p className="text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                  <RichText text={country.counselling.studentFit.academicsAndGap} />
                </p>
              </div>

              <div className="p-3 rounded-lg bg-[#FAF8F5] dark:bg-[#111827] border border-[#E2E0DC] dark:border-[#1E293B] space-y-1">
                <div className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                  English Test / Waiver
                </div>
                <p className="text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                  <RichText text={country.counselling.studentFit.englishOrWaiver} />
                </p>
              </div>

              <div className="p-3 rounded-lg bg-[#FAF8F5] dark:bg-[#111827] border border-[#E2E0DC] dark:border-[#1E293B] space-y-1">
                <div className="font-semibold text-[#047857] dark:text-[#34D399]">
                  Bank Owner &amp; Sponsor Rule
                </div>
                <p className="text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                  <RichText text={country.counselling.studentFit.bankAccountAndSponsor} />
                </p>
              </div>

              <div className="p-3 rounded-lg bg-[#FAF8F5] dark:bg-[#111827] border border-[#E2E0DC] dark:border-[#1E293B] space-y-1">
                <div className="font-semibold text-[#7E22CE] dark:text-[#C084FC]">
                  Spouse / Dependent Verdict
                </div>
                <p className="text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                  <RichText text={country.counselling.studentFit.spouseRule} />
                </p>
              </div>

              <div className="p-3 rounded-lg bg-[#FFF1F2]/70 dark:bg-[#881337]/15 border border-[#FECDD3] dark:border-[#881337] space-y-1">
                <div className="font-semibold text-[#BE123C] dark:text-[#FDA4AF]">
                  #1 Visa Refusal Trap
                </div>
                <p className="text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                  <RichText text={country.counselling.studentFit.topRefusalTrap} />
                </p>
              </div>

              <div className="p-3 rounded-lg bg-[#EFF6FF]/70 dark:bg-[#1E3A8A]/15 border border-[#BFDBFE] dark:border-[#1E3A8A] space-y-1">
                <div className="font-semibold text-[#1E40AF] dark:text-[#93C5FD]">
                  If Borderline — Backup Route
                </div>
                <p className="text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                  <RichText text={country.counselling.studentFit.borderlineBackup} />
                </p>
              </div>
            </div>
          </section>
            </>
          )}

          {/* Color-Coded Section Filter Tabs */}
          <div
            ref={sectionTabsRef}
            className="no-print scroll-mt-20 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 border-b border-[#E2E0DC] dark:border-[#1E293B]"
          >
            {GUIDE_TABS.map((tab) => {
              const isTabActive = activeTab === tab.id;
              const secStyle =
                tab.id !== 'all' ? SECTION_STYLES[tab.id] : null;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors ${
                    isTabActive
                      ? secStyle
                        ? `${secStyle.tabActive} font-semibold`
                        : 'border-[#0F172A] dark:border-[#F8FAFC] text-[#0F172A] dark:text-[#F8FAFC] font-semibold'
                      : 'border-transparent text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {secStyle && (
                    <span
                      className={`w-2 h-2 rounded-[2px] shrink-0 ${secStyle.dot}`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* 7 Color-Coded Sections */}
          <div className="space-y-4">
            {showSection('1') && (
              <section
                className={`print-break-inside-avoid rounded-xl border overflow-hidden ${SECTION_STYLES['1'].cardBorder}`}
              >
                <div
                  className={`px-5 py-3 flex items-center gap-2.5 border-b ${SECTION_STYLES['1'].cardBorder} ${SECTION_STYLES['1'].headerBg}`}
                >
                  <span
                    className={`w-6 h-6 rounded text-[11px] font-mono font-bold inline-flex items-center justify-center shrink-0 ${SECTION_STYLES['1'].badgeBg}`}
                  >
                    01
                  </span>
                  <h3
                    className={`font-serif text-lg font-semibold ${SECTION_STYLES['1'].headingText}`}
                  >
                    {country.section1.title.replace(/^1\.\s*/, '')}
                  </h3>
                </div>
                <div className="p-5">
                  <SectionRows
                    items={country.section1.items}
                    labelClassName={SECTION_STYLES['1'].labelText}
                  />
                </div>
              </section>
            )}

            {showSection('2') && (
              <section
                className={`print-break-inside-avoid rounded-xl border overflow-hidden ${SECTION_STYLES['2'].cardBorder}`}
              >
                <div
                  className={`px-5 py-3 flex items-center gap-2.5 border-b ${SECTION_STYLES['2'].cardBorder} ${SECTION_STYLES['2'].headerBg}`}
                >
                  <span
                    className={`w-6 h-6 rounded text-[11px] font-mono font-bold inline-flex items-center justify-center shrink-0 ${SECTION_STYLES['2'].badgeBg}`}
                  >
                    02
                  </span>
                  <h3
                    className={`font-serif text-lg font-semibold ${SECTION_STYLES['2'].headingText}`}
                  >
                    {country.section2.title.replace(/^2\.\s*/, '')}
                  </h3>
                </div>
                <div className="p-5 space-y-4">
                  <SectionRows
                    items={country.section2.items}
                    labelClassName={SECTION_STYLES['2'].labelText}
                  />

                  <div className="rounded-lg border border-[#A7F3D0] dark:border-[#065F46] bg-[#ECFDF5]/70 dark:bg-[#064E3B]/20 p-4 space-y-1">
                    <div className="text-xs font-semibold text-[#065F46] dark:text-[#6EE7B7]">
                      Sponsor Eligibility &amp; Tax Clearance (Kar Chuktani) Alignment
                    </div>
                    <p className="text-xs sm:text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                      <RichText text={country.counselling.sponsorIncomeRule} />
                    </p>
                  </div>
                </div>
              </section>
            )}

            {showSection('3') && (
              <section
                className={`print-break-inside-avoid rounded-xl border overflow-hidden ${SECTION_STYLES['3'].cardBorder}`}
              >
                <div
                  className={`px-5 py-3 flex items-center gap-2.5 border-b ${SECTION_STYLES['3'].cardBorder} ${SECTION_STYLES['3'].headerBg}`}
                >
                  <span
                    className={`w-6 h-6 rounded text-[11px] font-mono font-bold inline-flex items-center justify-center shrink-0 ${SECTION_STYLES['3'].badgeBg}`}
                  >
                    03
                  </span>
                  <h3
                    className={`font-serif text-lg font-semibold ${SECTION_STYLES['3'].headingText}`}
                  >
                    {country.section3.title.replace(/^3\.\s*/, '')}
                  </h3>
                </div>
                <div className="p-5">
                  <SectionRows
                    items={country.section3.items}
                    labelClassName={SECTION_STYLES['3'].labelText}
                  />
                </div>
              </section>
            )}

            {showSection('4') && (
              <section
                className={`print-break-inside-avoid rounded-xl border overflow-hidden ${SECTION_STYLES['4'].cardBorder}`}
              >
                <div
                  className={`px-5 py-3 flex items-center gap-2.5 border-b ${SECTION_STYLES['4'].cardBorder} ${SECTION_STYLES['4'].headerBg}`}
                >
                  <span
                    className={`w-6 h-6 rounded text-[11px] font-mono font-bold inline-flex items-center justify-center shrink-0 ${SECTION_STYLES['4'].badgeBg}`}
                  >
                    04
                  </span>
                  <h3
                    className={`font-serif text-lg font-semibold ${SECTION_STYLES['4'].headingText}`}
                  >
                    {country.section4.title.replace(/^4\.\s*/, '')}
                  </h3>
                </div>
                <div className="p-5 space-y-4">
                  <SectionRows
                    items={country.section4.items}
                    labelClassName={SECTION_STYLES['4'].labelText}
                  />

                  {/* Exclusive Amber Highlight for Notarization & Attestation */}
                  <div className="print-notarize-box rounded-lg border border-[#F59E0B]/50 bg-[#FFFBEB] dark:bg-[#78350F]/20 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#92400E] dark:text-[#FCD34D]">
                      <Stamp className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        Documents Requiring Notarization, Certified Translation or Attestation
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#78350F] dark:text-[#FDE68A] leading-relaxed list-disc pl-5">
                      {country.notarizationDocs.map((doc, idx) => (
                        <li key={idx}>
                          <RichText text={doc} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            )}

            {showSection('5') && (
              <section
                className={`print-break-inside-avoid rounded-xl border overflow-hidden ${SECTION_STYLES['5'].cardBorder}`}
              >
                <div
                  className={`px-5 py-3 flex items-center gap-2.5 border-b ${SECTION_STYLES['5'].cardBorder} ${SECTION_STYLES['5'].headerBg}`}
                >
                  <span
                    className={`w-6 h-6 rounded text-[11px] font-mono font-bold inline-flex items-center justify-center shrink-0 ${SECTION_STYLES['5'].badgeBg}`}
                  >
                    05
                  </span>
                  <h3
                    className={`font-serif text-lg font-semibold ${SECTION_STYLES['5'].headingText}`}
                  >
                    {country.section5.title.replace(/^5\.\s*/, '')}
                  </h3>
                </div>
                <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                      {country.section5.stepsHeading}
                    </h4>
                    <ol className="space-y-2.5 text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                      {country.section5.steps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-0.5 w-5 h-5 rounded font-mono text-[10px] font-bold bg-[#CCFBF1] dark:bg-[#134E4A] text-[#0F766E] dark:text-[#5EEAD4] inline-flex items-center justify-center shrink-0 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>
                            <RichText text={step} />
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                      {country.section5.costsHeading}
                    </h4>
                    <div className="divide-y divide-[#E2E0DC]/75 dark:divide-[#1E293B]">
                      {country.section5.costs.map((cost, idx) => (
                        <div
                          key={idx}
                          className="py-2 first:pt-0 last:pb-0 text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed"
                        >
                          <RichText text={cost} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {showSection('6') && (
              <section
                className={`print-break-inside-avoid rounded-xl border overflow-hidden ${SECTION_STYLES['6'].cardBorder}`}
              >
                <div
                  className={`px-5 py-3 flex items-center gap-2.5 border-b ${SECTION_STYLES['6'].cardBorder} ${SECTION_STYLES['6'].headerBg}`}
                >
                  <span
                    className={`w-6 h-6 rounded text-[11px] font-mono font-bold inline-flex items-center justify-center shrink-0 ${SECTION_STYLES['6'].badgeBg}`}
                  >
                    06
                  </span>
                  <h3
                    className={`font-serif text-lg font-semibold ${SECTION_STYLES['6'].headingText}`}
                  >
                    Intakes, Work Rights, Post-Study Work (PSW), Study Gap &amp; Dependents
                  </h3>
                </div>
                <div className="p-5">
                  <dl className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
                    <div className="space-y-1.5">
                      <dt className="text-xs font-semibold text-[#7E22CE] dark:text-[#C084FC]">
                        Part-Time Work Rights &amp; Reality Check
                      </dt>
                      <dd className="text-[#334155] dark:text-[#CBD5E1] leading-relaxed space-y-1">
                        <div>
                          <RichText text={country.counselling.partTimeWork} />
                        </div>
                        <div className="text-xs text-[#64748B] dark:text-[#94A3B8] italic">
                          <RichText text={country.counselling.partTimeReality} />
                        </div>
                      </dd>
                    </div>
                    <div className="space-y-1.5">
                      <dt className="text-xs font-semibold text-[#7E22CE] dark:text-[#C084FC]">
                        Post-Study Work (PSW) &amp; Residency Path
                      </dt>
                      <dd className="text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                        <RichText text={country.counselling.postStudyWork} />
                      </dd>
                    </div>
                    <div className="space-y-1.5">
                      <dt className="text-xs font-semibold text-[#7E22CE] dark:text-[#C084FC]">
                        Spouse &amp; Dependent Visa Rules
                      </dt>
                      <dd className="text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                        <RichText text={country.counselling.dependentPolicy} />
                      </dd>
                    </div>
                    <div className="space-y-1.5">
                      <dt className="text-xs font-semibold text-[#7E22CE] dark:text-[#C084FC]">
                        Intakes, Nepal Cut-offs &amp; Processing
                      </dt>
                      <dd className="text-[#334155] dark:text-[#CBD5E1] leading-relaxed space-y-1">
                        <div>
                          {country.counselling.intakes.join(' · ')}
                        </div>
                        <div className="text-xs text-[#475569] dark:text-[#94A3B8]">
                          <RichText text={country.counselling.intakeCutoffs} />
                        </div>
                        <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                          Visa turnaround: {country.counselling.processingTime}.
                        </div>
                      </dd>
                    </div>
                    <div className="md:col-span-2 space-y-1 pt-2 border-t border-[#E2E0DC]/75 dark:border-[#1E293B]">
                      <dt className="text-xs font-semibold text-[#7E22CE] dark:text-[#C084FC]">
                        Study Gap Policy &amp; Required Proof
                      </dt>
                      <dd className="text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                        <RichText text={country.counselling.gapPolicy} />
                      </dd>
                    </div>
                  </dl>
                </div>
              </section>
            )}

            {showSection('7') && (
              <section
                className={`rounded-xl border overflow-hidden ${SECTION_STYLES['7'].cardBorder}`}
              >
                <div
                  className={`px-5 py-3 flex items-center gap-2.5 border-b ${SECTION_STYLES['7'].cardBorder} ${SECTION_STYLES['7'].headerBg}`}
                >
                  <span
                    className={`w-6 h-6 rounded text-[11px] font-mono font-bold inline-flex items-center justify-center shrink-0 ${SECTION_STYLES['7'].badgeBg}`}
                  >
                    07
                  </span>
                  <h3
                    className={`font-serif text-lg font-semibold ${SECTION_STYLES['7'].headingText}`}
                  >
                    Student Questions &amp; Answers (Q&amp;A), Refusal Red Flags &amp; Interview Coaching
                  </h3>
                </div>

                <div className="p-5 space-y-6">
                  {/* Country-Specific FAQs */}
                  <div className="space-y-3">
                    <h4 className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BE123C] dark:text-[#FB7185]">
                      <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Common Student &amp; Parent Questions ({country.title})</span>
                    </h4>
                    <div className="divide-y divide-[#E2E0DC] dark:divide-[#1E293B] border border-[#E2E0DC] dark:border-[#1E293B] rounded-lg bg-[#FAF8F5] dark:bg-[#0B1120]">
                      {country.counselling.faqs.map((faq, idx) => (
                        <div key={idx} className="print-break-inside-avoid p-4 space-y-1">
                          <div className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            Question: {faq.question}
                          </div>
                          <p className="text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                            <RichText text={faq.answer} />
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Red Flags & Coached Interview Questions */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-5 space-y-2 print-break-inside-avoid">
                      <h4 className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Common Nepal Applicant Red Flags</span>
                      </h4>
                      <ul className="space-y-2 text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed list-disc pl-5">
                        {country.counselling.redFlags.map((rf, idx) => (
                          <li key={idx}>
                            <RichText text={rf} />
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-7 space-y-2.5 print-break-inside-avoid">
                      <h4 className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BE123C] dark:text-[#FB7185]">
                        <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Credibility / Embassy Interview Questions + Answer Coaching</span>
                      </h4>
                      <div className="space-y-2.5">
                        {country.counselling.interviewQuestions.map((iq, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-lg border border-[#E2E0DC] dark:border-[#1E293B] bg-[#FAF8F5] dark:bg-[#0B1120] space-y-1"
                          >
                            <div className="text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                              {idx + 1}. {iq.question}
                            </div>
                            <div className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                              <span className="font-semibold text-[#15803D] dark:text-[#4ADE80]">
                                Officer wants to hear:{' '}
                              </span>
                              <RichText text={iq.tip} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>
        </article>

        {/* Sticky Stage-Grouped Document Readiness Checklist Sidebar */}
        <aside
          id="country-checklist"
          className="scroll-mt-20 xl:col-span-4 xl:sticky xl:top-20 xl:max-h-[calc(100vh-6rem)] xl:overflow-y-auto print:static print:max-h-none print:overflow-visible bg-white dark:bg-[#111827] border border-[#E2E0DC] dark:border-[#1E293B] rounded-xl p-5 space-y-4"
        >
          <div className="space-y-2.5 border-b border-[#E2E0DC] dark:border-[#1E293B] pb-3.5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <CountryFlag countryId={country.id} size="sm" />
                  <h3 className="font-serif text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {country.title} Checklist
                  </h3>
                  <FileCheck2
                    className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                  Ordered by stage; amber items require notarization or attestation
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-xs font-semibold tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                  {checkedCount}/{country.checklist.length}
                </span>
                {checkedCount > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      onResetCountryDocs(
                        country.id,
                        country.checklist.map((c) => c.id)
                      )
                    }
                    aria-label={`Reset ${country.title} checklist`}
                    className="no-print p-1 text-[#64748B] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Thin Progress Bar */}
            <div
              className="w-full h-1.5 bg-[#E2E0DC] dark:bg-[#1E293B] rounded-[2px] overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${country.title} checklist readiness`}
            >
              <div
                className="h-full bg-[#15803D] dark:bg-[#22C55E] transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Missing Only Toggle & WhatsApp Copy Controls */}
            <div className="no-print flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => setMissingOnly((v) => !v)}
                aria-pressed={missingOnly}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-semibold transition-colors cursor-pointer ${
                  missingOnly
                    ? 'border-[#1D4ED8] bg-[#EFF6FF] dark:bg-[#1E3A8A]/35 text-[#1D4ED8] dark:text-[#93C5FD]'
                    : 'border-[#E2E0DC] dark:border-[#334155] bg-[#FAF8F5] dark:bg-[#0B1120] text-[#475569] dark:text-[#94A3B8] hover:border-[#1D4ED8]'
                }`}
              >
                <span>
                  {missingOnly
                    ? `Showing Missing (${missingCount})`
                    : `Missing Only (${missingCount})`}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleCopy('checklist', buildChecklistWhatsAppText())
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-semibold transition-colors cursor-pointer ${
                  copiedTarget === 'checklist'
                    ? 'border-[#15803D] bg-[#ECFDF5] dark:bg-[#064E3B]/40 text-[#15803D] dark:text-[#4ADE80]'
                    : 'border-[#E2E0DC] dark:border-[#334155] bg-[#FAF8F5] dark:bg-[#0B1120] text-[#334155] dark:text-[#CBD5E1] hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]'
                }`}
              >
                {copiedTarget === 'checklist' ? (
                  <>
                    <Check className="w-3 h-3" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    <span>
                      {checkedCount > 0 && checkedCount < country.checklist.length
                        ? `Copy Missing (${missingCount})`
                        : 'Copy for WhatsApp'}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>

          {missingOnly &&
          visibleStage1Items.length === 0 &&
          visibleStage2Items.length === 0 ? (
            <div className="p-4 rounded-lg border border-[#A7F3D0] dark:border-[#065F46] bg-[#ECFDF5] dark:bg-[#064E3B]/20 text-xs text-[#065F46] dark:text-[#6EE7B7] space-y-2">
              <div className="font-semibold">
                All {country.checklist.length} documents for {country.title} are marked ready.
              </div>
              <button
                type="button"
                onClick={() => setMissingOnly(false)}
                className="underline font-semibold cursor-pointer"
              >
                Show all items
              </button>
            </div>
          ) : (
            <>
              {visibleStage1Items.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[11px] font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                    Stage 1 · Needed Now for Offer Letter ({visibleStage1Items.length})
                  </div>
                  <div className="space-y-2">
                    {visibleStage1Items.map(renderChecklistButton)}
                  </div>
                </div>
              )}

              {visibleStage2Items.length > 0 && (
                <div className="space-y-2 pt-1">
                  <div className="text-[11px] font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                    Stage 2 · After Offer / For Visa ({visibleStage2Items.length})
                  </div>
                  <div className="space-y-2">
                    {visibleStage2Items.map(renderChecklistButton)}
                  </div>
                </div>
              )}
            </>
          )}
        </aside>
      </div>
    </div>
  );
};
