export type GuideTabId = 'all' | '1' | '2' | '3' | '4' | '5' | '6' | '7';

export type CurrencyCode =
  | 'AUD'
  | 'CAD'
  | 'DKK'
  | 'EUR'
  | 'INR'
  | 'JPY'
  | 'NZD'
  | 'USD'
  | 'AED'
  | 'GBP';

export interface SnapshotItem {
  label: string;
  value: string;
  note: string;
  targetTab: GuideTabId;
}

export interface GuideSection {
  title: string;
  items: string[];
}

export interface ProcessSection {
  title: string;
  stepsHeading: string;
  steps: string[];
  costsHeading: string;
  costs: string[];
}

export interface StudentFAQ {
  question: string;
  answer: string;
}

export interface StudentFitVerdict {
  academicsAndGap: string;
  englishOrWaiver: string;
  bankAccountAndSponsor: string;
  spouseRule: string;
  topRefusalTrap: string;
  borderlineBackup: string;
}

export interface InterviewCoachItem {
  question: string;
  tip: string;
}

export interface CounsellingIntelligence {
  intakes: string[];
  intakeCutoffs: string;
  leadTimeMonths: string;
  processingTime: string;
  partTimeWork: string;
  partTimeReality: string;
  postStudyWork: string;
  dependentPolicy: string;
  gapPolicy: string;
  languageSummary: string;
  bankRuleSummary: string;
  sponsorIncomeRule: string;
  studentFit: StudentFitVerdict;
  redFlags: string[];
  interviewQuestions: InterviewCoachItem[];
  faqs: StudentFAQ[];
}

export interface ChecklistTemplateItem {
  id: string;
  category: 'Baseline Nepal' | 'Academic' | 'Financial' | 'Government' | 'Prepared';
  stage: 'offer' | 'visa';
  label: string;
  detail: string;
  requiresNotarization?: boolean;
  expiryNote?: string;
}

export interface CalculatorConfig {
  currency: CurrencyCode;
  livingFloorSingle: number;
  noFixedBankFloor?: boolean;
}

export interface QuickCostAnswer {
  cashBeforeFlyingNRS: string;
  cashBreakdown: string[];
  bankBalanceShowNRS: string;
  bankShowRule: string;
  totalTimeline: string;
}

export interface CountryGuide {
  id: string;
  index: string;
  navName: string;
  title: string;
  visaPathway: string;
  regionLabel: string;
  lastVerified: string;
  snapshot: SnapshotItem[];
  quickAnswer: QuickCostAnswer;
  notarizationDocs: string[];
  section1: GuideSection;
  section2: GuideSection;
  section3: GuideSection;
  section4: GuideSection;
  section5: ProcessSection;
  counselling: CounsellingIntelligence;
  checklist: ChecklistTemplateItem[];
  calculator: CalculatorConfig;
}

export interface BaselineDocItem {
  id: string;
  label: string;
  content: string;
}

export type ExchangeRates = Record<CurrencyCode, number>;
