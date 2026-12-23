import React, { useState } from 'react';
import { Menu, Printer, X } from 'lucide-react';
import { GuideTabId } from '../types/counselling';

interface HeaderProps {
  activeTab: GuideTabId;
  onJumpSection: (tab: GuideTabId) => void;
  onJumpBaseline: () => void;
  onJumpServices: () => void;
  onPrintGuide: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onJumpSection,
  onJumpBaseline,
  onJumpServices,
  onPrintGuide,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (fn: () => void) => {
    fn();
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-[#FAF8F5]/95 dark:bg-[#0B1120]/95 backdrop-blur-md border-b border-[#E2E0DC] dark:border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLink(() => onJumpSection('all'))}
          className="font-serif text-xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded"
        >
          ViACompass
        </button>

        {/* Zone 2: 4 concise single-line section links */}
        <nav
          aria-label="Guide sections"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          <button
            type="button"
            onClick={() => handleLink(onJumpBaseline)}
            className="py-1 whitespace-nowrap shrink-0 cursor-pointer text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:underline underline-offset-8 transition-colors"
          >
            Baseline Docs
          </button>
          <button
            type="button"
            onClick={() => handleLink(() => onJumpSection('all'))}
            className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeTab === 'all'
                ? 'text-[#1D4ED8] dark:text-[#60A5FA] font-semibold underline underline-offset-8 decoration-2'
                : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:underline underline-offset-8'
            }`}
          >
            All Requirements
          </button>
          <button
            type="button"
            onClick={() => handleLink(() => onJumpSection('6'))}
            className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeTab === '6'
                ? 'text-[#1D4ED8] dark:text-[#60A5FA] font-semibold underline underline-offset-8 decoration-2'
                : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:underline underline-offset-8'
            }`}
          >
            Work, Gap &amp; Dependents
          </button>
          <button
            type="button"
            onClick={() => handleLink(() => onJumpSection('7'))}
            className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeTab === '7'
                ? 'text-[#1D4ED8] dark:text-[#60A5FA] font-semibold underline underline-offset-8 decoration-2'
                : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:underline underline-offset-8'
            }`}
          >
            Questions &amp; Red Flags
          </button>
          <button
            type="button"
            onClick={() => handleLink(onJumpServices)}
            className="py-1 whitespace-nowrap shrink-0 cursor-pointer text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:underline underline-offset-8 transition-colors"
          >
            Services &amp; Fees
          </button>
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onPrintGuide}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6] text-white text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Print Guide</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E0DC] dark:border-[#334155] bg-white dark:bg-[#111827] text-[#0F172A] dark:text-[#F8FAFC] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile guide sections"
          className="md:hidden border-t border-[#E2E0DC] dark:border-[#1E293B] bg-[#FAF8F5] dark:bg-[#0F172A] px-4 py-3"
        >
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleLink(onJumpBaseline)}
              className="px-3 py-2.5 rounded-lg border border-[#E2E0DC] dark:border-[#334155] bg-white dark:bg-[#111827] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] min-h-[44px] cursor-pointer"
            >
              Baseline Docs
            </button>
            <button
              type="button"
              onClick={() => handleLink(() => onJumpSection('all'))}
              className="px-3 py-2.5 rounded-lg border border-[#E2E0DC] dark:border-[#334155] bg-white dark:bg-[#111827] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] min-h-[44px] cursor-pointer"
            >
              All Requirements
            </button>
            <button
              type="button"
              onClick={() => handleLink(() => onJumpSection('6'))}
              className="px-3 py-2.5 rounded-lg border border-[#E2E0DC] dark:border-[#334155] bg-white dark:bg-[#111827] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] min-h-[44px] cursor-pointer"
            >
              Work &amp; Dependents
            </button>
            <button
              type="button"
              onClick={() => handleLink(() => onJumpSection('7'))}
              className="px-3 py-2.5 rounded-lg border border-[#E2E0DC] dark:border-[#334155] bg-white dark:bg-[#111827] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] min-h-[44px] cursor-pointer"
            >
              Questions &amp; Red Flags
            </button>
            <button
              type="button"
              onClick={() => handleLink(onJumpServices)}
              className="col-span-2 px-3 py-2.5 rounded-lg border border-[#E2E0DC] dark:border-[#334155] bg-white dark:bg-[#111827] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] min-h-[44px] cursor-pointer"
            >
              Services &amp; Fees
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
