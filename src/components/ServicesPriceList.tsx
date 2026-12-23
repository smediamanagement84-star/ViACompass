import React from 'react';
import { BookOpen, ClipboardCheck, Globe2, Tag } from 'lucide-react';

interface ServicesPriceListProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

const TEST_PREP_ITEMS = [
  {
    id: 'ielts',
    name: 'IELTS Preparation',
    subtitle: 'Academic & UKVI training',
    originalPrice: '6,000',
    discountLabel: '15% OFF',
    finalPrice: '5,100',
    savings: '900',
  },
  {
    id: 'pte',
    name: 'PTE Preparation',
    subtitle: 'PTE Academic & UKVI training',
    originalPrice: '6,000',
    discountLabel: '15% OFF',
    finalPrice: '5,100',
    savings: '900',
  },
];

const MOCK_AND_RESOURCE_ITEMS = [
  {
    id: 'mock-1',
    name: '1 Mock Test',
    detail: 'First full-length practice test',
    price: 'Free',
    isFree: true,
  },
  {
    id: 'mock-5',
    name: '5 Mock Tests Pack',
    detail: 'NRS 100 per practice test',
    price: 'NRS 500',
    isFree: false,
  },
  {
    id: 'resources',
    name: 'Online Resources',
    detail: 'Digital materials for self-study',
    price: 'NRS 1,000',
    isFree: false,
  },
];

const LANGUAGE_CLASS_ITEMS = [
  {
    id: 'english',
    name: 'English',
    detail: 'Monthly foundation & speaking class',
    price: '5,000',
  },
  {
    id: 'japanese',
    name: 'Japanese',
    detail: 'Monthly JLPT N5 / JFT-Basic prep',
    price: '5,000',
  },
  {
    id: 'korean',
    name: 'Korean',
    detail: 'Monthly TOPIK & language class',
    price: '5,000',
  },
];

export const ServicesPriceList: React.FC<ServicesPriceListProps> = ({
  sectionRef,
}) => {
  return (
    <section
      id="services-pricing"
      ref={sectionRef}
      className="scroll-mt-20 mt-8 print-break-inside-avoid bg-white dark:bg-[#111827] border border-[#E2E0DC] dark:border-[#1E293B] rounded-xl overflow-hidden"
    >
      {/* Section Header */}
      <div className="px-5 sm:px-6 py-5 border-b border-[#E2E0DC] dark:border-[#1E293B] bg-[#FAF8F5]/70 dark:bg-[#0B1120]/40 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1D4ED8] dark:text-[#60A5FA]">
            Fee Schedule
          </p>
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] mt-0.5">
            Services &amp; Price List
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#94A3B8] mt-1">
            All fees are listed in Nepalese Rupees (NRS).
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#047857] dark:text-[#34D399] self-start sm:self-auto">
          <Tag className="w-3.5 h-3.5" aria-hidden="true" />
          <span>15% discount active on IELTS &amp; PTE</span>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        {/* 1. Test Preparation */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <BookOpen
              className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA]"
              aria-hidden="true"
            />
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#334155] dark:text-[#CBD5E1]">
              Test Preparation
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TEST_PREP_ITEMS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#E2E0DC] dark:border-[#1E293B] bg-[#FAF8F5] dark:bg-[#0B1120] p-4 sm:p-5 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-serif text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {item.name}
                    </h4>
                    <span className="text-[11px] font-bold tracking-wide text-[#047857] dark:text-[#34D399] bg-[#ECFDF5] dark:bg-[#064E3B]/40 border border-[#A7F3D0] dark:border-[#047857]/60 px-2 py-0.5 rounded">
                      {item.discountLabel}
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">
                    {item.subtitle} · Save NRS {item.savings}
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <div className="text-xs text-[#64748B] dark:text-[#94A3B8] line-through">
                    NRS {item.originalPrice}
                  </div>
                  <div className="text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
                    NRS {item.finalPrice}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Mock Tests & Self-Study Resources */}
        <div className="pt-5 border-t border-[#E2E0DC] dark:border-[#1E293B]">
          <div className="flex items-center gap-2 mb-3">
            <ClipboardCheck
              className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA]"
              aria-hidden="true"
            />
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#334155] dark:text-[#CBD5E1]">
              Mock Tests &amp; Self-Study Resources
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {MOCK_AND_RESOURCE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#E2E0DC] dark:border-[#1E293B] bg-[#FAF8F5] dark:bg-[#0B1120] p-4 flex flex-col justify-between gap-2"
              >
                <div>
                  <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                    {item.detail}
                  </p>
                </div>
                <div
                  className={`text-lg font-bold tabular-nums ${
                    item.isFree
                      ? 'text-[#047857] dark:text-[#34D399]'
                      : 'text-[#0F172A] dark:text-[#F8FAFC]'
                  }`}
                >
                  {item.price}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Language Classes */}
        <div className="pt-5 border-t border-[#E2E0DC] dark:border-[#1E293B]">
          <div className="flex items-center gap-2 mb-3">
            <Globe2
              className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA]"
              aria-hidden="true"
            />
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#334155] dark:text-[#CBD5E1]">
              Language Classes
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {LANGUAGE_CLASS_ITEMS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#E2E0DC] dark:border-[#1E293B] bg-[#FAF8F5] dark:bg-[#0B1120] p-4 flex items-center justify-between gap-3"
              >
                <div>
                  <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                    {item.detail}
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <div className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    NRS {item.price}
                  </div>
                  <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                    per month
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
