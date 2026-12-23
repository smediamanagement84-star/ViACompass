import {
  BaselineDocItem,
  CountryGuide,
  ExchangeRates,
  GuideTabId,
} from '../types/counselling';

export const GUIDE_TABS: { id: GuideTabId; label: string; shortLabel: string }[] = [
  { id: 'all', label: 'All 7 Sections', shortLabel: 'All Sections' },
  { id: '1', label: '1. Academic & Tests', shortLabel: '1. Academic' },
  { id: '2', label: '2. Financial & Bank Rules', shortLabel: '2. Financial' },
  { id: '3', label: '3. Government & Medical Docs', shortLabel: '3. Government' },
  { id: '4', label: '4. Docs to Be Prepared', shortLabel: '4. Docs to Make' },
  { id: '5', label: '5. Process Flow & Costs', shortLabel: '5. Process & Costs' },
  {
    id: '6',
    label: '6. Intakes, Work, Post-Study Work (PSW), Gap & Dependents',
    shortLabel: '6. Work, Post-Study & Gap',
  },
  {
    id: '7',
    label: '7. Student Questions & Answers (Q&A), Red Flags & Interview',
    shortLabel: '7. Questions & Red Flags',
  },
];

export const DEFAULT_EXCHANGE_RATES: ExchangeRates = {
  AUD: 96,
  CAD: 103,
  DKK: 21,
  EUR: 158,
  INR: 1.6,
  JPY: 0.92,
  NZD: 86,
  USD: 148,
  AED: 40,
  GBP: 189,
};

export const BASELINE_NEPAL_DOCS: {
  title: string;
  intro: string;
  items: BaselineDocItem[];
} = {
  title: 'Baseline Nepal-Side Documents Common to Almost All Destinations',
  intro:
    'Before diving into each country, nearly every outbound student application from Nepal (except India) requires these standard local documents:',
  items: [
    {
      id: 'government-issued',
      label: 'Government-Issued Documents (Nepal)',
      content:
        'Valid Nepali Machine-Readable Passport / e-Passport (at least 6–12 months validity beyond intended stay), Nepali Citizenship Certificate (translated & notarized), **No Objection Certificate (NOC)** from the Ministry of Education, Science and Technology (MoEST) (Nepalese Rupees / NRS 2,000, except India), Ward Office **Relationship Certificate** (*Nata Pramanit*), **Annual Income Verification**, and **Tax Clearance Certificate** (*Kar Chuktani*).',
    },
    {
      id: 'docs-to-make',
      label: 'Documents to Be Prepared',
      content:
        "Statement of Purpose (SOP) / Motivation Letter, Curriculum Vitae (CV) / Resume, Academic Letters of Recommendation (LORs), Sponsor's Affidavit of Support, and Chartered Accountant (CA) / Certified Property Valuation Report (where required).",
    },
  ],
};

export const DESTINATIONS: CountryGuide[] = [
  {
    id: 'australia',
    index: '01',
    navName: 'Australia',
    title: 'Australia',
    visaPathway: 'Student Visa – Subclass 500',
    regionLabel: 'Oceania',
    lastVerified: 'Dec 2026',
    snapshot: [
      {
        label: '12-Month Living Floor',
        value: 'AUD 29,710 (~NRS 28.5L)',
        note: 'Australian Dollars (AUD) (~Nepalese Rupees / NRS 28.5 Lakh) + AUD 2,000–2,500 (~NRS 1.9–2.4 Lakh) travel',
        targetTab: '2',
      },
      {
        label: 'Visa Charge (Subclass 500)',
        value: 'AUD 2,500 (~NRS 2.40L)',
        note: 'Australian Dollars (AUD) (~Nepalese Rupees / NRS 2,40,000) base offshore rate',
        targetTab: '5',
      },
      {
        label: 'Nepal No Objection Certificate (NOC)',
        value: 'Required (NRS 2,000)',
        note: 'Ministry of Education (MoEST) · Nepalese Rupees (NRS) before remittance',
        targetTab: '3',
      },
      {
        label: 'Core Anchor Docs',
        value: 'CoE & OSHC',
        note: 'Confirmation of Enrolment & Overseas Student Health Cover',
        targetTab: '4',
      },
    ],
    quickAnswer: {
      cashBeforeFlyingNRS: 'NRS 17 – 30 Lakh',
      cashBreakdown: [
        'English Test (International English Language Testing System / IELTS or Pearson Test of English / PTE) + Nepal docs, No Objection Certificate (NOC), medical & Visa Facilitation Services (VFS Global): ~Nepalese Rupees (NRS) 60,000–75,000',
        '1st Semester Tuition Deposit + Overseas Student Health Cover (OSHC): typically Australian Dollars (AUD) 12,000–22,000 (~NRS 11.5–21.1 Lakh)',
        'Subclass 500 Visa Fee: AUD 2,500 (~NRS 2,40,000) + one-way flight (~NRS 1.2–1.6 Lakh)',
      ],
      bankBalanceShowNRS: 'NRS 38 – 55+ Lakh (or Education Loan)',
      bankShowRule:
        'Must cover AUD 29,710 (~NRS 28.5L) living + unpaid 1st-year tuition + AUD 2,000–2,500 (~NRS 1.9–2.4L) travel in "A"-class savings / Fixed Deposit (FD) or sanctioned bank education loan.',
      totalTimeline: '4 – 6 months from Offer Letter to flying',
    },
    notarizationDocs: [
      'Nepali Citizenship Certificate (certified English translation + Notary Public stamp)',
      'Ward Office Relationship Certificate (Nata Pramanit) & Birth Certificate (translated & notarized if in Nepali)',
      'Academic Transcripts, Character & Migration Certificates (notarized copies for university/visa upload)',
      'Sponsor Affidavit of Financial Support & Income/Tax Clearance (notarized English translation if issued in Nepali)',
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** Completion of National Examinations Board (NEB) +2 / Grade 12 (typically minimum 55%–60% or Grade Point Average / GPA 2.4+) for Bachelor's; completion of a recognized 3- or 4-year Bachelor's degree (typically 55%–60%+) for Master's.",
        "**English proficiency:** International English Language Testing System (IELTS) Academic (typically 6.0 overall with no band below 5.5 for Bachelor's; 6.5 overall with no band below 6.0 for Master's), Pearson Test of English (PTE) Academic, or Test of English as a Foreign Language (TOEFL iBT) as required by the Commonwealth Register of Institutions and Courses for Overseas Students (CRICOS)-registered provider and Department of Home Affairs (DHA) rules.",
        "**Required academic records:** Secondary Education Examination (SEE) / School Leaving Certificate (SLC) mark sheet, character, and provisional/grade certificates; +2 / Grade 12 transcript, provisional, character, and migration certificates; Bachelor's transcript, provisional/degree, character, and migration certificates (if applying for Master's).",
        "**Equivalency:** Curriculum Development Centre (CDC) equivalency certificate if any prior qualification was completed outside Nepal's standard board (such as Cambridge A-Levels or Indian boards).",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**12-month living cost floor:** **Australian Dollars (AUD) 29,710** (~Nepalese Rupees / NRS 28.5 Lakh) for the main applicant, plus **AUD 10,394** (~NRS 10.0 Lakh) for a spouse/de facto partner and **AUD 4,449** (~NRS 4.3 Lakh) per dependent child (plus AUD 13,502/year / ~NRS 13.0 Lakh schooling if school-aged children accompany).',
        '**Tuition & travel calculation:** Must also show 12 months of unpaid tuition fees (or full tuition if the course is under 12 months) plus travel costs (~**Australian Dollars / AUD 2,000–2,500**, ~NRS 1.9–2.4 Lakh for applicants from Nepal).',
        '**Annual income option (alternative):** Personal annual income evidence of at least **Australian Dollars (AUD) 87,856** (~NRS 84.3 Lakh) with no family members or **AUD 102,500** (~NRS 98.4 Lakh) with family members.',
        '**Accepted proof:** Official bank balance certificates and transaction statements from "A"-class commercial banks showing gradual accumulation and explained large deposits, Fixed Deposits (FD), or an official education loan sanction/disbursement letter from an approved financial institution, paired with sponsor income and tax proof.',
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Nepal civil & tax records:** Valid Nepali passport, Nepali Citizenship Certificate (with certified English translation), Ward Office Relationship Certificate (*Nata Pramanit*), Annual Income Verification, and Tax Clearance Certificate (*Kar Chuktani*).',
        "**No Objection Certificate (NOC):** Issued by Nepal's Ministry of Education, Science and Technology (MoEST) — required before remitting tuition/living funds abroad and for visa processing.",
        '**Australian immigration & health:** **Confirmation of Enrolment (CoE)** for every course on the visa application, Immigration Medical Examination via an approved panel physician in Nepal, and Police Clearance Certificate (PCC) if requested.',
      ],
    },
    section4: {
      title: '4. Documents That Need to Be Prepared',
      items: [
        "**Genuine Student (GS) Statement:** Written responses addressing the Department of Home Affairs (DHA) Genuine Student questions (why you chose the course/provider, value of the course to your future, your current circumstances, and why Australia over other options).",
        "**Financial & sponsorship pack:** Sponsor's Affidavit of Financial Support, proof of relationship and past support history, Chartered Accountant (CA) / certified property valuation report, and sponsor tax/business/employment proofs.",
        '**Health insurance:** **Overseas Student Health Cover (OSHC)** policy covering the entire intended visa duration.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Take an English test (International English Language Testing System / IELTS, Pearson Test of English / PTE, or Test of English as a Foreign Language / TOEFL) and select a Commonwealth Register of Institutions and Courses for Overseas Students (CRICOS)-registered institution.',
        "Submit academic and financial documents for an Offer Letter and pass the institution's Genuine Student (GS) and financial assessment.",
        'Pay tuition deposit and Overseas Student Health Cover (OSHC) to receive your **Confirmation of Enrolment (CoE)**.',
        "Apply online for Nepal's **No Objection Certificate (NOC)** (`noc.moest.gov.np`).",
        'Lodge the Student Visa (Subclass 500) application online via ImmiAccount and pay the visa charge.',
        'Complete biometrics at Visa Facilitation Services (VFS Global) Kathmandu and medical exam with an approved panel doctor.',
        'Await visa decision and book travel.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'Subclass 500 visa fee: **Australian Dollars (AUD) 2,500** (~Nepalese Rupees / NRS 2,40,000 base applicant; additional adult AUD 1,530, dependent child AUD 500; an extra onshore charge of up to AUD 1,500 may apply for certain onshore student switches).',
        'Nepal No Objection Certificate (NOC) fee: **Nepalese Rupees (NRS) 2,000**.',
        'Visa Facilitation Services (VFS Global) biometrics & medical exam: roughly **Nepalese Rupees (NRS) 15,000–25,000** combined.',
        'Tuition & Overseas Student Health Cover (OSHC): varies by institution and course (typically Australian Dollars / AUD 18,000–35,000+/year, ~NRS 17.3–33.6+ Lakh/year tuition plus OSHC).',
      ],
    },
    counselling: {
      intakes: ['February (Main)', 'July (Major)', 'November (Limited / Summer)'],
      intakeCutoffs:
        'Apply by Aug–Oct for Feb intake · Jan–Mar for Jul intake · Jul–Aug for Nov intake (allow extra 4–6 weeks for university Genuine Student / GS financial screening).',
      leadTimeMonths: 'Start 5–7 months before intake',
      processingTime: '4–10 weeks after biometrics & medical',
      partTimeWork:
        '**48 hrs/fortnight** during term; **unlimited hours** during official university breaks.',
      partTimeReality:
        'Reality check: 48 hrs/fortnight usually covers rent, groceries, and transport—it does NOT pay full Australian tuition. Parents must back Year 1–2 tuition.',
      postStudyWork:
        '**2–3 years Post-Study Work (PSW)** via Temporary Graduate Visa (Subclass 485): 2 yrs Bachelor’s, 2–3 yrs Master’s (+1 yr in eligible regional areas).',
      dependentPolicy:
        '**Spouse & children ALLOWED** with extra funds (Australian Dollars / AUD 10,394 / ~NRS 10.0L spouse + AUD 4,449 / ~NRS 4.3L per child) + family Overseas Student Health Cover (OSHC). Master’s/Research spouses get unlimited work rights; Bachelor’s spouses have a 48 hr/fortnight cap.',
      gapPolicy:
        '**0–1 yr gap straightforward; 2+ yrs requires continuous work/tax proof** (salary bank credits, Tax Clearance / *Kar Chuktani*, or verifiable business/diploma records).',
      languageSummary:
        'International English Language Testing System (IELTS) Academic 6.0 (Undergraduate) / 6.5 (Postgraduate); Pearson Test of English (PTE) 50–58+ accepted widely.',
      bankRuleSummary:
        '"A"-class bank savings/Fixed Deposit (FD) or sanctioned education loan + matching sponsor income.',
      sponsorIncomeRule:
        '**Accepted sponsors:** Parents, grandparents, or immediate close relatives with verifiable income; avoid distant uncles/friends. **Income ratio rule:** Ward Annual Income & Tax Clearance (*Kar Chuktani*) must realistically justify the savings shown (e.g., NRS 40L savings needs steady multi-year annual income/business/remittance trail, not a sudden lump-sum deposit).',
      studentFit: {
        academicsAndGap:
          '+2 / Grade 12 **55%–60%+** (GPA 2.4+); Bachelor’s **55%–60%+**. Max **1–2 yr gap** easily; 2+ yrs needs salary bank trail.',
        englishOrWaiver:
          'IELTS **6.0 / 6.5** or PTE **50–58+**. **No Medium of Instruction (MOI) waiver**; 5.5 IELTS needs ELICOS English package.',
        bankAccountAndSponsor:
          '**"A"-class bank** savings/FD or **Education Loan** (parents/close sponsors); 3–6 mo statement + matching tax clearance.',
        spouseRule:
          '**YES — Spouse allowed** (extra ~NRS 10.0L show). Master’s spouses get **unlimited work rights**.',
        topRefusalTrap:
          'Unexplained lump-sum cash deposits or Ward Annual Income contradicting bank balance (plus weak Genuine Student / GS career ROI).',
        borderlineBackup:
          'If IELTS is 5.5 → package **ELICOS + Diploma/Bachelor’s**. If gap/funds are tight → pivot to **United Kingdom (UK)** or **UAE / Dubai**.',
      },
      redFlags: [
        'Unexplained sudden lump-sum deposits right before bank certificate issuance.',
        'Sponsor declared Ward Annual Income that contradicts bank balance or Tax Clearance (*Kar Chuktani*).',
        'Generic copy-pasted Genuine Student (GS) responses lacking clear Return on Investment (ROI) back in Nepal.',
        'Applying to a course unrelated to prior academic/work background without bridging explanation.',
      ],
      interviewQuestions: [
        {
          question:
            'Why did you choose this specific Australian university over universities in Nepal or other countries?',
          tip: 'Name 2–3 practical course modules, lab/accreditation advantages, and fee comparison—never say "my friends/agent recommended it" or "Australia has good PR".',
        },
        {
          question:
            'How does each core unit in your curriculum connect to your career plan and expected salary in Nepal?',
          tip: 'Quote specific Nepali employers/roles (e.g., IT/nursing/accounting/hospitality) and realistic NRS starting salary showing clear Return on Investment (ROI).',
        },
        {
          question:
            'Who is sponsoring your education, what is their exact annual income, and how will they support ongoing tuition?',
          tip: 'Student must quote exact sponsor occupation, annual NRS income on Tax Clearance (*Kar Chuktani*), and savings/loan split without contradicting papers.',
        },
        {
          question:
            'What are your Subclass 500 visa conditions (48-hour fortnight cap, attendance, OSHC, reporting address)?',
          tip: 'State **48 hrs/fortnight** during term, maintaining **80%+ attendance / satisfactory progress**, and keeping **Overseas Student Health Cover (OSHC)** active.',
        },
      ],
      faqs: [
        {
          question: 'Can I use an education loan from a Nepali bank instead of cash savings?',
          answer:
            'Yes. Education loans sanctioned/disbursed by recognized "A"-class Nepali commercial banks are widely accepted by Australian universities and the Department of Home Affairs (DHA), paired with sponsor income and tax clearance.',
        },
        {
          question: 'What if my International English Language Testing System (IELTS) or Pearson Test of English (PTE) score is 5.5 overall?',
          answer:
            'You can apply for an English Language Intensive Courses for Overseas Students (ELICOS) pathway packaged before your Bachelor’s or Diploma, provided the university accepts 5.5 with ELICOS and Department of Home Affairs (DHA) financial and Genuine Student (GS) checks are strong.',
        },
        {
          question: 'Can my spouse come with me and work full-time?',
          answer:
            'Yes, you can include a spouse on Subclass 500 by showing an extra Australian Dollars (AUD) 10,394 (~Nepalese Rupees / NRS 9.5 Lakh) plus family Overseas Student Health Cover (OSHC). Dependents of Bachelor’s students usually have a 48-hour/fortnight work limit, while dependents of Master’s/Research students have unlimited work rights.',
        },
        {
          question: 'How long must funds stay in the bank before applying?',
          answer:
            'While Australia has no rigid "28-day rule" like the United Kingdom (UK), universities and the Department of Home Affairs (DHA) check 3–6 months of bank transaction history to verify gradual accumulation and genuine source of funds.',
        },
      ],
    },
    checklist: [
      {
        id: 'au-1',
        category: 'Baseline Nepal',
        stage: 'offer',
        label: 'Valid Electronic Passport (e-Passport) & Citizenship Translation',
        detail: '12+ months validity recommended; translate & notarize Citizenship',
        requiresNotarization: true,
      },
      {
        id: 'au-2',
        category: 'Academic',
        stage: 'offer',
        label: 'Secondary Education Examination (SEE), +2 & Bachelor Transcripts / Migration',
        detail: 'Include Curriculum Development Centre (CDC) equivalency if foreign board',
        requiresNotarization: true,
      },
      {
        id: 'au-3',
        category: 'Academic',
        stage: 'offer',
        label: 'International English Language Testing System (IELTS) / Pearson Test of English (PTE) Scorecard',
        detail: 'Verify Commonwealth Register (CRICOS) provider & Department of Home Affairs (DHA) band minimums',
      },
      {
        id: 'au-4',
        category: 'Prepared',
        stage: 'offer',
        label: 'Genuine Student (GS) Statement & Curriculum Vitae (CV)',
        detail: 'Tailored to Department of Home Affairs (DHA) Genuine Student criteria',
      },
      {
        id: 'au-5',
        category: 'Financial',
        stage: 'visa',
        label: '"A"-Class Bank Statement / Education Loan',
        detail: 'Australian Dollars (AUD) 29,710 (~NRS 28.5L) + 1 yr unpaid tuition + AUD 2,000–2,500 (~NRS 1.9–2.4L) travel',
        expiryNote: 'Fresh 3–6 mo trail',
      },
      {
        id: 'au-6',
        category: 'Government',
        stage: 'visa',
        label: 'Ward Relationship, Income & Tax Clearance',
        detail: 'Relationship Certificate (Nata Pramanit) & Tax Clearance (Kar Chuktani) aligned with bank',
        requiresNotarization: true,
      },
      {
        id: 'au-7',
        category: 'Government',
        stage: 'visa',
        label: 'Confirmation of Enrolment (CoE) & Overseas Student Health Cover (OSHC)',
        detail: 'Issued after tuition deposit payment',
      },
      {
        id: 'au-8',
        category: 'Government',
        stage: 'visa',
        label: 'Ministry of Education (MoEST) No Objection Certificate (NOC), Panel Medical & Visa Facilitation Services (VFS Global) Biometrics',
        detail: 'Apply via noc.moest.gov.np before remittance (NRS 2,000)',
      },
    ],
    calculator: {
      currency: 'AUD',
      livingFloorSingle: 29710,
    },
  },
  {
    id: 'canada',
    index: '02',
    navName: 'Canada',
    title: 'Canada',
    visaPathway: 'Study Permit',
    regionLabel: 'North America',
    lastVerified: 'Dec 2026',
    snapshot: [
      {
        label: 'Living Floor (Outside Quebec / QC)',
        value: 'CAD 23,448 (~NRS 24.2L)',
        note: 'Canadian Dollars (CAD) (~Nepalese Rupees / NRS 24.2 Lakh) outside Quebec + tuition',
        targetTab: '2',
      },
      {
        label: 'Permit + Biometrics',
        value: 'CAD 235 (~NRS 24,200)',
        note: 'Canadian Dollars (CAD) 150 Study Permit + CAD 85 biometrics (~Nepalese Rupees / NRS 24,200)',
        targetTab: '5',
      },
      {
        label: 'Nepal No Objection Certificate (NOC)',
        value: 'Required (NRS 2,000)',
        note: 'Ministry of Education (MoEST) · Nepalese Rupees (NRS) (noc.moest.gov.np)',
        targetTab: '3',
      },
      {
        label: 'Core Anchor Docs',
        value: 'LOA & PAL/TAL',
        note: 'Letter of Acceptance + Provincial/Territorial Attestation Letter',
        targetTab: '3',
      },
    ],
    quickAnswer: {
      cashBeforeFlyingNRS: 'NRS 15 – 28 Lakh (or NRS 37L+ with Guaranteed Investment Certificate / GIC)',
      cashBreakdown: [
        'English Test (International English Language Testing System / IELTS or Pearson Test of English / PTE) + Nepal docs, No Objection Certificate (NOC), medical & Visa Facilitation Services (VFS Global): ~Nepalese Rupees (NRS) 60,000–70,000',
        '1st Semester / Year Tuition Deposit (for Provincial/Territorial Attestation Letter / PAL/TAL): typically Canadian Dollars (CAD) 10,000–22,000 (~NRS 10.3–22.7 Lakh)',
        'Study Permit + Biometrics: CAD 235 (~NRS 24,200) + one-way flight (~NRS 1.8–2.4 Lakh)',
        'Optional Guaranteed Investment Certificate (GIC): CAD 23,448 (~NRS 24.2 Lakh) deposited in your own Canadian bank account for living expenses',
      ],
      bankBalanceShowNRS: 'NRS 35 – 52+ Lakh (with Tuition / Guaranteed Investment Certificate)',
      bankShowRule:
        '6-month bank statements showing Canadian Dollars (CAD) 23,448 (~NRS 24.2L) living outside Quebec + 1st-year tuition + travel, or education loan + Guaranteed Investment Certificate (GIC).',
      totalTimeline: '4 – 7 months from Offer Letter to flying',
    },
    notarizationDocs: [
      'Nepali Citizenship Certificate & Birth Certificate (certified English translation + Notary stamp)',
      'Ward Relationship Certificate (Nata Pramanit), Income & Tax Clearance (notarized English translations if in Nepali)',
      'Sponsor Affidavit of Financial Support & Chartered Accountant (CA) / Property Valuation Report (notarized)',
      'Academic Transcripts & Certificates (notarized copies if required by Designated Learning Institution)',
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** National Examinations Board (NEB) +2 / Grade 12 (typically 60%+ / Grade Point Average or GPA 2.6+) for diploma or Bachelor's programs; recognized Bachelor's degree (typically 60%–65%+) for postgraduate diplomas or Master's degrees.",
        '**English proficiency:** International English Language Testing System (IELTS) Academic, Pearson Test of English (PTE) Academic, or Test of English as a Foreign Language (TOEFL iBT) meeting the Designated Learning Institution (DLI) and Study Permit standards (commonly IELTS 6.0–6.5 overall with no band below 6.0).',
        "**Required academic records:** Secondary Education Examination (SEE) / School Leaving Certificate (SLC) and +2 / Grade 12 transcripts, provisional, character, and migration certificates; Bachelor's transcript, provisional/degree, character, and migration certificates (for Master's / Postgraduate programs).",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**Living cost floor (from 1 September 2026):** **Canadian Dollars (CAD) 23,448** (~Nepalese Rupees / NRS 24.2 Lakh) for 1 person outside Quebec (QC), **CAD 29,192** (~NRS 30.1 Lakh) for 2 people, **CAD 35,888** (~NRS 37.0 Lakh) for 3 people, **CAD 43,572** (~NRS 44.9 Lakh) for 4 people (+CAD 6,318 / ~NRS 6.5 Lakh for each additional family member).',
        '**Additional funds required:** Must also prove funds for **first-year tuition fees** and **round-trip transportation** for yourself and accompanying family members, plus a credible financial plan for remaining study years.',
        '**Accepted proof:** Past 6 months of bank statements showing source of funds, tuition/housing payment receipts, education loan documents, scholarship/government funding letters, sponsor employment/income/tax records, or a Canadian Guaranteed Investment Certificate (GIC).',
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Provincial/Territorial Attestation Letter (PAL/TAL):** Mandatory attestation letter from the province or territory for most study permit applicants (verify exemptions for Master’s/Doctoral or specific levels on Immigration, Refugees and Citizenship Canada / IRCC).',
        '**Nepal civil, tax & No Objection Certificate (NOC) records:** Valid Nepali passport, Citizenship Certificate (translated), Ward Relationship Certificate (*Nata Pramanit*), Annual Income Certificate, Tax Clearance Certificate (*Kar Chuktani*), and Nepal Ministry of Education, Science and Technology (MoEST) **No Objection Certificate (NOC)**.',
        '**Medical & police:** Immigration Medical Examination (upfront or upon Immigration, Refugees and Citizenship Canada / IRCC request) with an IRCC-approved panel physician and Police Clearance Certificate (PCC) where required.',
      ],
    },
    section4: {
      title: '4. Documents That Need to Be Prepared',
      items: [
        '**Letter of Explanation (LOE) / Study Plan:** Detailed statement explaining your academic background, why you selected the Designated Learning Institution (DLI) and program, career prospects in Nepal, and compliance with study permit conditions.',
        '**Sponsor & asset pack:** Sponsor support letter detailing relationship, occupation, dependents, and committed amount, plus asset/net-worth valuation and certified English translations of all non-English/non-French documents.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Complete an English test and apply to a Canadian **Designated Learning Institution (DLI)**.',
        'Receive your **Letter of Acceptance (LOA)** and pay the required deposit to obtain your **Provincial/Territorial Attestation Letter (PAL/TAL)**.',
        'Obtain Nepal **No Objection Certificate (NOC)** (`noc.moest.gov.np`).',
        'Assemble 6-month financial and sponsor proof and submit your Study Permit application online via the **Immigration, Refugees and Citizenship Canada (IRCC)** portal.',
        'Pay biometrics fee, complete biometrics at Visa Facilitation Services (VFS Global) Kathmandu, and finish medical/Police Clearance Certificate (PCC) steps as instructed.',
        'Submit passport for counterfoil/visa stamping upon approval.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'Study permit + biometrics fees: **Canadian Dollars (CAD) 150** (Study Permit) + **CAD 85** (biometrics) = **CAD 235** (~Nepalese Rupees / NRS 24,200).',
        'Nepal No Objection Certificate (NOC) fee: **Nepalese Rupees (NRS) 2,000**.',
        'Medical exam & Visa Facilitation Services (VFS Global) service charges: roughly **Nepalese Rupees (NRS) 15,000–25,000** combined.',
        'Tuition & living funds: varies by institution and province (typically CAD 18,000–35,000+/year, ~NRS 18.5–36.1+ Lakh/year tuition).',
      ],
    },
    counselling: {
      intakes: ['September (Fall – Major)', 'January (Winter – Major)', 'May (Spring/Summer – Limited)'],
      intakeCutoffs:
        'Apply by Nov–Feb for Sep intake · Apr–Jul for Jan intake · Oct–Dec for May intake (provincial PAL/TAL quotas fill fast—apply early).',
      leadTimeMonths:
        'Start 6–8 months before intake (allow time for Provincial/Territorial Attestation Letter / PAL/TAL)',
      processingTime:
        '6–12 weeks via Immigration, Refugees and Citizenship Canada (IRCC) portal',
      partTimeWork:
        '**Up to 24 hrs/week** off-campus during academic terms; **full-time** during scheduled breaks.',
      partTimeReality:
        'Reality check: 24 hrs/week covers basic shared housing and food in major cities (Toronto/Vancouver)—it cannot cover CAD 18,000–35,000 annual tuition.',
      postStudyWork:
        '**Up to 3 years Post-Graduation Work Permit (PGWP)** for eligible degrees/colleges (verify Designated Learning Institution / DLI field-of-study & language rules for non-degree diplomas).',
      dependentPolicy:
        '**Restricted:** Spouse Open Work Permit (SOWP) is limited mainly to **Master’s (16+ months), Doctoral, or designated professional degrees**—standard 1–2 yr college diplomas are NOT eligible.',
      gapPolicy:
        '**Up to 2–3 yrs acceptable** with solid work/tax/academic proof; avoid sudden unrelated career pivots without a convincing Letter of Explanation (LOE).',
      languageSummary:
        'International English Language Testing System (IELTS) 6.0–6.5 overall (no band below 6.0 preferred for strong approval).',
      bankRuleSummary:
        '6-month bank statements + source of funds + Guaranteed Investment Certificate (GIC) / tuition receipt strengthens file.',
      sponsorIncomeRule:
        '**Accepted sponsors:** Parents (preferred) or grandparents/immediate family with strong Canadian Dollar-equivalent income & Tax Clearance (*Kar Chuktani*). **Best combination:** 1st-year tuition paid + Guaranteed Investment Certificate (GIC) + 6-month parent statement + CA Net-Worth report.',
      studentFit: {
        academicsAndGap:
          '+2 **60%+** (GPA 2.6+); Bachelor’s **60%–65%+**. Up to **2–3 yr gap** with work/tax proof.',
        englishOrWaiver:
          'IELTS **6.0–6.5** (no band <6.0 safest) or PTE Academic. Duolingo (DET) accepted at select DLIs, weaker for visa.',
        bankAccountAndSponsor:
          '**6-month parent/own bank statement** + **Guaranteed Investment Certificate (GIC)** (CAD 23,448 / ~NRS 23.2L) or Education Loan.',
        spouseRule:
          '**ONLY Master’s (16+ mos) / PhD / Professional degrees** qualify for Spouse Open Work Permit (SOWP)—NO for college diplomas.',
        topRefusalTrap:
          'Applying to a non-PGWP private college or submitting weak LOE/home-ties without upfront GIC & 1st-year tuition receipt.',
        borderlineBackup:
          'If diploma applicant wants spouse → pivot to **Australia (Master’s)** or **Finland**. If 6-mo funds lacking → **UK** or **UAE**.',
      },
      redFlags: [
        'Applying to a private college program that is not Post-Graduation Work Permit (PGWP)-eligible when the student expects post-study work.',
        'Assuming Spouse Open Work Permit (SOWP) applies to short 1-year Postgraduate certificates or undergraduate diplomas.',
        'Showing 6-month statements with sudden unverified deposits or zero sponsor tax history.',
        'Weak Letter of Explanation (LOE) failing to prove strong family, economic, and career ties to Nepal.',
      ],
      interviewQuestions: [
        {
          question:
            'How does this Canadian program build directly upon your previous +2 or Bachelor’s study?',
          tip: 'Ensure Letter of Explanation (LOE) shows logical progression—never jump from Humanities/Management into unrelated Nursing/IT without bridging experience.',
        },
        {
          question:
            'Have you verified whether your Designated Learning Institution (DLI) and program qualify for a Provincial/Territorial Attestation Letter (PAL/TAL) and Post-Graduation Work Permit (PGWP)?',
          tip: 'Check the exact DLI number on IRCC’s public list and confirm PGWP eligibility in writing before paying any college deposit.',
        },
        {
          question:
            'What is your contingency plan and job market outlook in Nepal if you return immediately after graduation?',
          tip: 'Name specific industries, family business ties, or Nepali career trajectories—IRCC officers refuse applications that read like disguised immigration.',
        },
      ],
      faqs: [
        {
          question: 'Do I still need a Guaranteed Investment Certificate (GIC)?',
          answer:
            'While the old fast-track Student Direct Stream (SDS) ended, purchasing a Guaranteed Investment Certificate (GIC) for living costs (~CAD 23,448 / ~NRS 23.2 Lakh) plus paying 1st-semester/1st-year tuition remains one of the strongest ways to prove liquid funds to Immigration, Refugees and Citizenship Canada (IRCC).',
        },
        {
          question: 'Can my spouse join me on an open work permit?',
          answer:
            'Under current Immigration, Refugees and Citizenship Canada (IRCC) rules, Spouse Open Work Permits (SOWP) are limited primarily to spouses of students in Master’s (16+ months), Doctoral, or select professional degree programs—not standard undergraduate diplomas.',
        },
        {
          question: 'What is a Provincial/Territorial Attestation Letter (PAL/TAL) and do all students need it?',
          answer:
            'A Provincial/Territorial Attestation Letter (PAL/TAL) is a quota allocation certificate issued by the province after you pay your Designated Learning Institution (DLI) deposit. Most college/university applicants need one unless exempted under current Immigration, Refugees and Citizenship Canada (IRCC) categories.',
        },
        {
          question: 'Is Duolingo English Test (DET) accepted for Canada?',
          answer:
            'Many Canadian Designated Learning Institutions (DLIs) accept Duolingo English Test (DET) for admission, though International English Language Testing System (IELTS) Academic or Pearson Test of English (PTE) Academic remains safer for overall visa credibility and post-graduation work permit language rules.',
        },
      ],
    },
    checklist: [
      {
        id: 'ca-1',
        category: 'Baseline Nepal',
        stage: 'offer',
        label: 'Valid Passport & Translated Citizenship',
        detail: 'Ensure validity covers intended study duration; translate & notarize Citizenship',
        requiresNotarization: true,
      },
      {
        id: 'ca-2',
        category: 'Academic',
        stage: 'offer',
        label: 'Secondary Education Examination (SEE), +2 & Bachelor Transcripts + International English Language Testing System (IELTS) / Pearson Test of English (PTE)',
        detail: 'Check Designated Learning Institution (DLI) Post-Graduation Work Permit (PGWP) eligibility',
        requiresNotarization: true,
      },
      {
        id: 'ca-3',
        category: 'Government',
        stage: 'visa',
        label: 'Letter of Acceptance (LOA) & Provincial/Territorial Attestation Letter (PAL/TAL)',
        detail: 'Issued after Designated Learning Institution (DLI) deposit',
      },
      {
        id: 'ca-4',
        category: 'Financial',
        stage: 'visa',
        label: '6-Month Bank Statements + Guaranteed Investment Certificate (GIC) / Tuition Receipt',
        detail: 'Canadian Dollars (CAD) 23,448+ (~NRS 23.2L+) living + 1st-year tuition',
        expiryNote: '6-mo continuous trail',
      },
      {
        id: 'ca-5',
        category: 'Government',
        stage: 'visa',
        label: 'Ward Relationship, Income & Tax Clearance',
        detail: 'Plus notarized Sponsor Affidavit & Net-Worth Valuation',
        requiresNotarization: true,
      },
      {
        id: 'ca-6',
        category: 'Prepared',
        stage: 'visa',
        label: 'Letter of Explanation (LOE) / Study Plan',
        detail: 'Address academic progression & ties to Nepal',
      },
      {
        id: 'ca-7',
        category: 'Government',
        stage: 'visa',
        label: 'Ministry of Education (MoEST) No Objection Certificate (NOC), Upfront Medical & Visa Facilitation Services (VFS Global) Biometrics',
        detail: 'Immigration, Refugees and Citizenship Canada (IRCC) panel physician in Kathmandu',
        expiryNote: 'Medical valid 12 mos',
      },
    ],
    calculator: {
      currency: 'CAD',
      livingFloorSingle: 23448,
    },
  },
  {
    id: 'denmark',
    index: '03',
    navName: 'Denmark',
    title: 'Denmark',
    visaPathway: 'Student Residence Permit – ST1',
    regionLabel: 'Nordic Europe',
    lastVerified: 'Dec 2026',
    snapshot: [
      {
        label: 'Living Cost Benchmark',
        value: 'DKK 7,426/mo (~NRS 1.56L)',
        note: 'Danish Krone (DKK) 89,112/yr (~Nepalese Rupees / NRS 18.7 Lakh) in own name',
        targetTab: '2',
      },
      {
        label: 'SIRI Permit Fee',
        value: 'DKK 3,060 (~NRS 64.3K)',
        note: 'Danish Agency for International Recruitment and Integration · ~Nepalese Rupees (NRS) 64,300 + VFS Global',
        targetTab: '5',
      },
      {
        label: 'Nepal No Objection Certificate (NOC)',
        value: 'Required (NRS 2,000)',
        note: 'Ministry of Education (MoEST) · Nepalese Rupees (NRS) for remittance & visa',
        targetTab: '3',
      },
      {
        label: 'Core Anchor Docs',
        value: 'ST1 Part 1 & 2',
        note: 'Student Residence Permit Form (ST1) & Case Order ID',
        targetTab: '4',
      },
    ],
    quickAnswer: {
      cashBeforeFlyingNRS: 'NRS 8 – 18 Lakh (+ NRS 18.7L Own Bank)',
      cashBreakdown: [
        'English Test + Nepal docs, No Objection Certificate (NOC), travel insurance & Visa Facilitation Services (VFS Global): ~Nepalese Rupees (NRS) 65,000–85,000',
        '1st Semester Tuition Deposit: typically Danish Krone (DKK) 25,000–67,500 (~NRS 5.3–14.2 Lakh)',
        'Danish Agency for International Recruitment and Integration (SIRI) Permit Fee: DKK 3,060 (~NRS 64,300) + one-way flight (~NRS 1.3–1.8 Lakh)',
      ],
      bankBalanceShowNRS: 'NRS 18.7 Lakh (DKK 89,112) in Own Bank',
      bankShowRule:
        'Non-negotiable: Danish Krone (DKK) 89,112 (~NRS 18.7 Lakh) MUST sit in a bank account in the student’s own name (statement ≤ 30 days old); parents’ accounts are not accepted.',
      totalTimeline: '4 – 6 months from application to flying',
    },
    notarizationDocs: [
      'Birth / Relationship Certificate & Nepali Citizenship (certified English translation + Notary Public stamp)',
      'Academic Transcripts, Certificates & Detailed Course Syllabi (certified/notarized copies for Visa Facilitation Services / VFS)',
      'Ministry of Foreign Affairs (MOFA) / legalizations if specifically requested by your Danish university',
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** National Examinations Board (NEB) +2 / Grade 12 (commonly 60%–70%+ with strict prerequisite subject alignment) for Academy Profession (AP) Degree or Bachelor's; relevant Bachelor's degree with sufficient European Credit Transfer and Accumulation System (ECTS)-equivalent credits for Master's.",
        '**English proficiency:** International English Language Testing System (IELTS) Academic (typically 6.0–6.5), Test of English as a Foreign Language (TOEFL iBT), or equivalent accepted by the Danish higher education institution.',
        "**Required academic records:** Secondary Education Examination (SEE) and +2 transcripts/certificates; Bachelor's transcript, degree/provisional certificate, and **detailed course descriptions/syllabi** (often required by Danish universities to verify academic level and credit match).",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**Living cost benchmark:** **Danish Krone (DKK) 7,426/month** (~Nepalese Rupees / NRS 1.46 Lakh/month; up to 12 months = **DKK 89,112**, ~NRS 17.5 Lakh), unless you already have paid accommodation/board covering part of that amount.',
        "**Account ownership rule:** Under Danish Agency for International Recruitment and Integration (*Styrelsen for International Rekruttering og Integration* — SIRI) rules, bank statements (issued within 30 days of submission) **must be in the applicant's own name**—relying solely on a parent's account without transferring funds to the student's account does not satisfy self-support.",
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Civil & education records:** Valid Nepali passport, Birth/Relationship Certificate (translated & verified), and Nepal Ministry of Education, Science and Technology (MoEST) **No Objection Certificate (NOC)** (required for foreign exchange/remittance and visa file).',
        '**Police clearance:** Nepali Police Clearance Certificate (PCC) if requested during assessment.',
      ],
    },
    section4: {
      title: '4. Documents That Need to Be Prepared',
      items: [
        '**Student Residence Permit Form (ST1):** Completed in two parts—**Part 1** filled by the Danish educational institution and **Part 2** filled and signed by the student.',
        '**Motivation & Curriculum Vitae (CV):** Program-specific Motivation Letter and structured CV.',
        '**Travel/medical coverage:** Travel medical insurance covering arrival in Denmark until you receive your Danish Civil Registration Number (*Det Centrale Personregister* — CPR) and public health coverage.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Apply to a Danish university/academy and receive an admission offer.',
        'Pay first-semester/annual tuition fee as instructed by the institution.',
        'Create a **Case Order Identification (ID)** on the Danish Agency for International Recruitment and Integration (SIRI) portal and pay the SIRI permit fee.',
        'Complete **Student Residence Permit Form (ST1) Part 2** online and obtain Nepal **No Objection Certificate (NOC)** (`noc.moest.gov.np`).',
        'Book an appointment at **Visa Facilitation Services (VFS Global) Kathmandu** to submit supporting documents, verify passport, and record biometrics.',
        'Receive residence permit decision and travel to Denmark.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'Danish Agency for International Recruitment and Integration (SIRI) permit fee: **Danish Krone (DKK) 3,060** (~Nepalese Rupees / NRS 60,000), plus Visa Facilitation Services (VFS Global) service fee.',
        'Nepal No Objection Certificate (NOC) fee: **Nepalese Rupees (NRS) 2,000**.',
        'Tuition fees: varies by program/university (often Danish Krone / DKK 45,000–135,000+/year, ~NRS 8.8–26.5+ Lakh/year for non-European Union / European Economic Area — EU/EEA students).',
      ],
    },
    counselling: {
      intakes: ['September (Autumn – Main)', 'February (Spring – Selected Academy Profession / Top-up / Master of Science)'],
      intakeCutoffs:
        'Strict early deadlines: Apply by **Jan 15–Mar 15** for Sep intake · **Aug 15–Oct 1** for Feb intake (no late extensions).',
      leadTimeMonths: 'Start 6–8 months ahead (early January–March deadlines for September intake)',
      processingTime:
        '6–8 weeks typical Danish Agency for International Recruitment and Integration (SIRI) processing',
      partTimeWork:
        '**Up to 20 hrs/week** during Sep–May; **full-time (37 hrs/week)** during June, July, and August.',
      partTimeReality:
        'Reality check: Danish part-time wages are strong, but living costs in Copenhagen/Aarhus are high and non-EU tuition must still be paid per semester.',
      postStudyWork:
        '**Up to 3 years Job-Seeking / Establishment period** for higher education graduates from recognized Danish universities (verify degree tier eligibility).',
      dependentPolicy:
        '**NO for Bachelor’s & Master’s (effective 1 October 2026):** Accompanying spouses, partners, and children are no longer eligible for residence permits on standard Bachelor’s/Master’s student applications submitted on or after 1 Oct 2026. **PhD students remain exempt** and may still bring family.',
      gapPolicy:
        '**Flexible on gap** if academic/work history is clear; **strict on prerequisite subject hours** (e.g., Math/English credits in +2 or Bachelor’s syllabi).',
      languageSummary:
        'International English Language Testing System (IELTS) 6.0–6.5 or Test of English as a Foreign Language (TOEFL iBT); strict subject-credit verification.',
      bankRuleSummary:
        'Mandatory: Danish Krone (DKK) 89,112 (~Nepalese Rupees / NRS 18.7 Lakh) bank balance must sit in the student’s own bank account (statement issued ≤ 30 days).',
      sponsorIncomeRule:
        '**Account holder rule overrides sponsors:** Parents can gift/transfer funds into the **student’s own bank account**, because SIRI **rejects** statements held in a parent’s name. Keep transfer slip/sponsor relationship ready if asked.',
      studentFit: {
        academicsAndGap:
          '+2 **60%–70%+** with matching prerequisites; Bachelor’s + **detailed syllabi**. Gap flexible with work CV.',
        englishOrWaiver:
          'IELTS **6.0–6.5** or TOEFL iBT. **No MOI waiver** for Nepal; subject credits (Math/Business) screened strictly.',
        bankAccountAndSponsor:
          '**OWN BANK ACCOUNT ONLY:** Danish Krone (DKK) 89,112 (~NRS 18.7L), statement **≤ 30 days old** (parent’s account rejected).',
        spouseRule:
          '**NO for Bachelor’s/Master’s** (since 1 Oct 2026) — **PhD students only** may bring accompanying family.',
        topRefusalTrap:
          'Showing funds in a parent’s account instead of transferring DKK 89,112 (~NRS 18.7L) to the student’s own bank, or missing Bachelor’s course syllabi.',
        borderlineBackup:
          'If bringing a **spouse on Master’s** → pivot immediately to **Finland / Australia / Germany**. If past Jan–Mar deadline → **UK / Finland (Spring)**.',
      },
      redFlags: [
        'Submitting a parent’s bank balance certificate instead of holding Danish Krone (DKK) 89,112 (~Nepalese Rupees / NRS 18.7 Lakh) in the student’s own bank account.',
        'Promising spouse/dependent visas to Bachelor’s or Master’s applicants (ended under Denmark’s 1 October 2026 rule; PhD only).',
        'Missing detailed Bachelor’s syllabus/course descriptions causing academic rejection during European Credit Transfer and Accumulation System (ECTS) credit screening.',
        'Missing the strict February/March Danish university application deadlines.',
      ],
      interviewQuestions: [
        {
          question:
            'Why did you choose Denmark’s problem-based / applied learning model for your specific degree?',
          tip: 'Reference group projects, practical industry labs, and specific Danish curriculum structure rather than generic European lifestyle answers.',
        },
        {
          question:
            'Can you walk through your European Credit Transfer and Accumulation System (ECTS) / subject prerequisites from +2 or Bachelor’s?',
          tip: 'Match exact subjects and credit hours from the student’s Nepali transcript/syllabus against the Danish admission checklist.',
        },
        {
          question: 'How are the funds in your personal bank account sourced and sustained?',
          tip: 'Explain clearly how parents transferred DKK 89,112 (~NRS 18.7L) into the student’s own account and show matching family income.',
        },
      ],
      faqs: [
        {
          question: 'Can I show Danish Krone (DKK) 89,112 (~Nepalese Rupees / NRS 18.7 Lakh) in my father’s or mother’s bank account?',
          answer:
            'No. The Danish Agency for International Recruitment and Integration (SIRI) strictly requires the DKK 89,112 (~NRS 18.7 Lakh) living funds to be held in a bank account in the student’s own name, with a bank statement issued within 30 days of submission.',
        },
        {
          question: 'Why do Danish universities ask for detailed subject syllabi?',
          answer:
            'Danish universities match your previous Nepal subjects against European Credit Transfer and Accumulation System (ECTS) prerequisites (such as specific hours of Mathematics or Business/Information Technology coursework) before issuing admission.',
        },
        {
          question: 'Can I bring my spouse or children to Denmark?',
          answer:
            'No for Bachelor’s and Master’s applications submitted on or after **1 October 2026**—Denmark ended accompanying family residence permits for standard higher education students. Only **PhD students** retain the right to bring accompanying family members.',
        },
      ],
    },
    checklist: [
      {
        id: 'dk-1',
        category: 'Academic',
        stage: 'offer',
        label: 'Transcripts + Detailed Course Syllabi',
        detail: 'Critical for European Credit Transfer and Accumulation System (ECTS) credit evaluation',
        requiresNotarization: true,
      },
      {
        id: 'dk-2',
        category: 'Academic',
        stage: 'offer',
        label: 'International English Language Testing System (IELTS) / Test of English as a Foreign Language (TOEFL) Scorecard',
        detail: 'Check specific university band rules',
      },
      {
        id: 'dk-3',
        category: 'Prepared',
        stage: 'offer',
        label: 'Motivation Letter & Structured Curriculum Vitae (CV)',
        detail: 'Tailored to Danish program outcomes',
      },
      {
        id: 'dk-4',
        category: 'Financial',
        stage: 'visa',
        label: 'Student Own-Name Bank Statement (Danish Krone / DKK 89,112 · ~NRS 18.7L)',
        detail: 'Issued within 30 days of Visa Facilitation Services (VFS Global) submission',
        expiryNote: 'Statement ≤30d old',
      },
      {
        id: 'dk-5',
        category: 'Government',
        stage: 'visa',
        label: 'Student Residence Permit Form (ST1) Part 1 & Part 2 + Case Order ID',
        detail: 'Danish Agency for International Recruitment and Integration (SIRI) fee DKK 3,060 (~NRS 64,300) paid online',
      },
      {
        id: 'dk-6',
        category: 'Government',
        stage: 'visa',
        label: 'Ministry of Education (MoEST) No Objection Certificate (NOC), Travel Insurance & Visa Facilitation Services (VFS Global) Biometrics',
        detail: 'Complete via VFS Global Kathmandu',
      },
    ],
    calculator: {
      currency: 'DKK',
      livingFloorSingle: 89112,
    },
  },
  {
    id: 'finland',
    index: '04',
    navName: 'Finland',
    title: 'Finland',
    visaPathway: 'Residence Permit for Studies',
    regionLabel: 'Nordic Europe',
    lastVerified: 'Dec 2026',
    snapshot: [
      {
        label: 'Liquid Living Funds',
        value: 'EUR 9,600/yr (~NRS 15.2L)',
        note: 'Euro (EUR) 800/mo (~Nepalese Rupees / NRS 1.26 Lakh/mo) in student own account',
        targetTab: '2',
      },
      {
        label: 'Migri Online Fee',
        value: 'EUR 600 (~NRS 94.8K)',
        note: 'Finnish Immigration Service (Migri) · ~Nepalese Rupees (NRS) 94,800 + Visa Facilitation Services (VFS Global)',
        targetTab: '5',
      },
      {
        label: 'Nepal No Objection Certificate (NOC)',
        value: 'Required (NRS 2,000)',
        note: 'Nepalese Rupees (NRS); with Ministry of Foreign Affairs (MOFA) if needed',
        targetTab: '3',
      },
      {
        label: 'Core Anchor Docs',
        value: 'Health Insurance',
        note: 'Euro (EUR) 120,000 (~NRS 1.90 Cr) (<2 yrs) / EUR 40,000 (~NRS 63.2L) (2+ yrs)',
        targetTab: '4',
      },
    ],
    quickAnswer: {
      cashBeforeFlyingNRS: 'NRS 8.5 – 19 Lakh (+ NRS 15.2L Own Bank)',
      cashBreakdown: [
        'Entrance Exam / Scholastic Assessment Test (SAT) / English Test + Nepal docs, No Objection Certificate (NOC) & Visa Facilitation Services (VFS Global): ~Nepalese Rupees (NRS) 65,000–85,000',
        '1st Year Tuition (after early-bird / scholarship waiver): typically Euro (EUR) 4,000–10,000 (~NRS 6.3–15.8 Lakh)',
        'Finnish Immigration Service (Migri) Fee: EUR 600 (~NRS 94,800) + Health Insurance (~NRS 35,000–65,000) + flight (~NRS 1.3–1.8 Lakh)',
      ],
      bankBalanceShowNRS: 'NRS 15.2 Lakh (EUR 9,600) in Own Bank',
      bankShowRule:
        'Euro (EUR) 9,600 (~NRS 15.2 Lakh) must be liquid in the student’s own personal bank account with traceable transfer proof from sponsor income/savings.',
      totalTimeline: '4 – 6 months from Joint Application to flying',
    },
    notarizationDocs: [
      'Birth / Relationship Certificate (*Nata Pramanit*) & Citizenship (certified English translation + Notary stamp)',
      'Sponsor Income & Tax Clearance (*Kar Chuktani*) proving fund source (notarized English translation)',
      'Academic Certificates (notarized & Ministry of Foreign Affairs / MOFA attested if required by your Finnish university)',
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** National Examinations Board (NEB) +2 / Grade 12 (typically 60%+ / Grade Point Average or GPA 2.5+) for Bachelor's; relevant Bachelor's degree for Master's.",
        '**Entrance & English tests:** Many Finnish universities and Universities of Applied Sciences (UAS) require passing an online entrance exam, Scholastic Assessment Test (SAT), or interview in addition to English proficiency (International English Language Testing System / IELTS Academic, Pearson Test of English / PTE Academic, or Test of English as a Foreign Language / TOEFL iBT).',
        "**Required academic records:** Secondary Education Examination (SEE) and +2 transcripts and passing/character certificates; Bachelor's transcript and degree/provisional certificate (for Master's).",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        "**Living cost requirement:** **Euro (EUR) 800/month** (~Nepalese Rupees / NRS 1.18 Lakh/month; **EUR 9,600/year**, ~NRS 14.2 Lakh/year) liquid in the **student's own bank account** at the time of application, **plus** unpaid first-year tuition fees (after deducting any scholarship).",
        "**Source of funds:** Recent bank statement (in the student's name) showing the funds are available and traceable to a legitimate source (such as documented family savings/transfers or sponsor income/tax records).",
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Civil & No Objection Certificate (NOC) records:** Valid Nepali passport, Relationship/Birth Certificate (*Nata Pramanit*), Sponsor Income & Tax Clearance certificates (*Kar Chuktani*, to substantiate source of funds transferred to you), and Nepal Ministry of Education, Science and Technology (MoEST) **No Objection Certificate (NOC)**.',
        '**Attestations:** Ministry of Foreign Affairs (MOFA) / legalizations if required by your admitting university.',
      ],
    },
    section4: {
      title: '4. Documents That Need to Be Prepared',
      items: [
        '**Private health insurance policy:** Mandatory for study residence permits in Finland—must provide **at least Euro (EUR) 120,000** (~Nepalese Rupees / NRS 1.90 Crore) in medical treatment coverage if your study duration is under 2 years, or **at least EUR 40,000** (~NRS 63.2 Lakh) if 2 years or longer, with a deductible of no more than EUR 300 (~NRS 47,400).',
        '**Application essays & Curriculum Vitae (CV):** Motivation letter / Statement of Purpose (SOP) and CV required during admission/permit stages.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Apply via Studyinfo.fi / university portal and complete entrance exam/interview or submit Scholastic Assessment Test (SAT) if required.',
        'Accept offer and pay first-year tuition (unless covered by scholarship/waiver).',
        'Ensure **Euro (EUR) 9,600+** (~Nepalese Rupees / NRS 14.2 Lakh+) is in your personal bank account and purchase compliant **health insurance**.',
        'Apply for Nepal **No Objection Certificate (NOC)** (`noc.moest.gov.np`).',
        'Submit residence permit application online via **Enter Finland** (Finnish Immigration Service — *Maahanmuuttovirasto* / Migri) and pay the processing fee.',
        'Complete identity verification/biometrics at the designated Visa Facilitation Services (VFS Global) / mission appointment and await the residence permit card.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'Finnish Immigration Service (Migri) online permit fee: **Euro (EUR) 600** (~Nepalese Rupees / NRS 94,800; paper application is higher), plus Visa Facilitation Services (VFS Global) fee.',
        'Health insurance: varies by coverage length and insurer (~Euro / EUR 200–400+/year, ~NRS 31,600–63,200+/year).',
        'Nepal No Objection Certificate (NOC) fee: **Nepalese Rupees (NRS) 2,000**.',
        'Tuition fees: varies by institution and scholarship (often Euro / EUR 7,000–20,000+/year, ~NRS 11.1–31.6+ Lakh/year).',
      ],
    },
    counselling: {
      intakes: ['August/September (Autumn – Joint Application in January)', 'January (Spring – Limited)'],
      intakeCutoffs:
        'Apply **early January** on Studyinfo.fi for Autumn Joint Application (closes mid-January) · **late Aug–Sep** for limited Spring seats.',
      leadTimeMonths: 'Start 7–9 months ahead (Studyinfo.fi Joint Application closes mid-January)',
      processingTime:
        '1–3 months via Enter Finland (Finnish Immigration Service / Migri) + Visa Facilitation Services (VFS Global)',
      partTimeWork:
        '**Up to 30 hrs/week** average across the academic year; full-time outside academic terms if annual average fits.',
      partTimeReality:
        'Reality check: Learning basic Finnish helps get part-time jobs outside Helsinki; 30 hrs/week covers living expenses, not full annual tuition without scholarships.',
      postStudyWork:
        '**2-year Job-Seeking / Start-up Residence Permit** after graduating, with a clear permanent residence path via continuous Type-A permits.',
      dependentPolicy:
        '**YES — Spouse & children allowed** with extra monthly proof (~Euro / EUR 700/mo, ~NRS 1.11L/mo spouse + EUR 500/mo, ~NRS 79K/mo first child). Spouses get **full unrestricted work rights**.',
      gapPolicy:
        '**Gap rarely blocks admission** if you pass the University of Applied Sciences (UAS) entrance exam / Scholastic Assessment Test (SAT), though Migri still checks a clean CV/work timeline.',
      languageSummary:
        'International English Language Testing System (IELTS) 6.0–6.5 + often University of Applied Sciences (UAS) online entrance exam or Scholastic Assessment Test (SAT).',
      bankRuleSummary:
        'Mandatory: Euro (EUR) 9,600/yr (~Nepalese Rupees / NRS 15.2 Lakh/yr) in student’s own bank account + traceable transfer from sponsor.',
      sponsorIncomeRule:
        '**Own-account + sponsor trail rule:** Euro (EUR) 9,600 (~NRS 15.2L) **must sit in the student’s own personal account**, AND you must attach the bank transfer slip + parent Ward Income / *Kar Chuktani* proving where the transferred money originated.',
      studentFit: {
        academicsAndGap:
          '+2 **60%+** (GPA 2.5+) + **UAS entrance exam or SAT**. Very **gap-friendly** if entrance score is strong.',
        englishOrWaiver:
          'IELTS **6.0–6.5** / PTE + mandatory UAS entrance exam or SAT score for most Bachelor’s.',
        bankAccountAndSponsor:
          '**OWN BANK ACCOUNT:** EUR 9,600 (~NRS 15.2L) in student’s name + documented **sponsor transfer proof**.',
        spouseRule:
          '**YES — Spouse & children allowed** (+EUR 700/mo spouse) with **full work rights** for spouse.',
        topRefusalTrap:
          'Keeping EUR 9,600 in parents’ account instead of student’s own account, or buying cheap EUR 30,000 Schengen insurance instead of EUR 40K/120K Migri coverage.',
        borderlineBackup:
          'If missed January Joint Application → check **Rolling/Separate UAS intakes** or pivot to **Denmark / UK**.',
      },
      redFlags: [
        'Missing the narrow January Joint Application window on Studyinfo.fi.',
        'Holding Euro (EUR) 9,600 (~Nepalese Rupees / NRS 14.2 Lakh) in a parent’s account instead of the student’s personal account, or failing to attach the transfer receipt showing where the funds came from.',
        'Buying basic travel insurance with a Euro (EUR) 30,000 (~NRS 44.4 Lakh) Schengen limit instead of a EUR 40,000 (~NRS 63.2 Lakh) / EUR 120,000 (~NRS 1.90 Crore) Finnish Immigration Service (Migri)-compliant policy.',
      ],
      interviewQuestions: [
        {
          question:
            'Why did you choose Finland and this specific University of Applied Sciences (UAS) or research university?',
          tip: 'Focus on Finland’s practical UAS curriculum, tuition waivers/scholarships, and specific degree focus—not Schengen travel.',
        },
        {
          question:
            'Can you explain the source of the Euro (EUR) 9,600 (~Nepalese Rupees / NRS 14.2 Lakh) transferred into your personal bank account?',
          tip: 'Walk through the exact date and bank slip from parent’s savings/salary/business to student’s own account backed by Tax Clearance (*Kar Chuktani*).',
        },
        {
          question:
            'How will you prepare for the Finnish entrance exam / interview and winter living costs?',
          tip: 'Show awareness of past UAS exam math/essay prep and realistic monthly EUR 800 (~NRS 1.26L) budgeting.',
        },
      ],
      faqs: [
        {
          question: 'Can my parents keep the Euro (EUR) 9,600 (~NRS 14.2 Lakh) in their own bank account?',
          answer:
            'No. The Finnish Immigration Service (Migri) requires EUR 9,600 (~Nepalese Rupees / NRS 15.2 Lakh) to be in the student’s own personal bank account, along with proof of how the money got there (such as a documented transfer from your parents’ income/savings).',
        },
        {
          question: 'Are there scholarships or early-bird tuition discounts in Finland?',
          answer:
            'Yes. Most Finnish Universities of Applied Sciences (UAS) and research universities offer 20%–50% early-bird or merit tuition waivers, and strong Scholastic Assessment Test (SAT) scores can unlock additional scholarships.',
        },
        {
          question: 'Can my spouse come and work full-time in Finland?',
          answer:
            'Yes. Finland allows accompanying spouses and children with extra living proof (~Euro / EUR 700/mo, ~NRS 1.11 Lakh for spouse + EUR 500/mo, ~NRS 79,000 for first child), and spouses receive unrestricted work rights.',
        },
      ],
    },
    checklist: [
      {
        id: 'fi-1',
        category: 'Academic',
        stage: 'offer',
        label: 'Academic Transcripts + International English Language Testing System (IELTS) / Pearson Test of English (PTE) / Scholastic Assessment Test (SAT)',
        detail: 'Complete University of Applied Sciences (UAS) entrance exam if required',
        requiresNotarization: true,
      },
      {
        id: 'fi-2',
        category: 'Financial',
        stage: 'visa',
        label: 'Student Own-Name Bank Account (Euro / EUR 9,600+ · ~NRS 15.2L+)',
        detail: 'Plus proof of transfer from sponsor income',
        expiryNote: 'Fresh balance + transfer trail',
      },
      {
        id: 'fi-3',
        category: 'Prepared',
        stage: 'visa',
        label: 'Finnish Immigration Service (Migri)-Compliant Health Insurance',
        detail: 'Euro (EUR) 40,000 (~NRS 59.2L) (2+ yrs) or EUR 120,000 (~NRS 1.78Cr) (<2 yrs), deductible ≤ EUR 300 (~NRS 47,400)',
      },
      {
        id: 'fi-4',
        category: 'Government',
        stage: 'visa',
        label: 'Ward Relationship, Income & Tax Clearance',
        detail: 'Substantiating sponsor savings/transfers (notarize translations)',
        requiresNotarization: true,
      },
      {
        id: 'fi-5',
        category: 'Government',
        stage: 'visa',
        label: 'Ministry of Education (MoEST) No Objection Certificate (NOC) & Enter Finland Submission',
        detail: 'Pay Euro (EUR) 600 (~NRS 89,000) Finnish Immigration Service (Migri) fee + Visa Facilitation Services (VFS Global) appointment',
      },
    ],
    calculator: {
      currency: 'EUR',
      livingFloorSingle: 9600,
    },
  },
  {
    id: 'germany',
    index: '05',
    navName: 'Germany',
    title: 'Germany',
    visaPathway: 'National Study Visa (Category D)',
    regionLabel: 'Central Europe (Schengen)',
    lastVerified: 'Dec 2026',
    snapshot: [
      {
        label: 'Blocked Account (Sperrkonto)',
        value: 'EUR 11,904/yr (~NRS 18.8L)',
        note: 'Euro (EUR) 992/mo (~Nepalese Rupees / NRS 1.57 Lakh/mo) locked for 12 months',
        targetTab: '2',
      },
      {
        label: 'National Visa Fee',
        value: 'EUR 75 (~NRS 11.9K)',
        note: 'German Embassy Kathmandu / Consular Services Portal (~Nepalese Rupees / NRS 11,850)',
        targetTab: '5',
      },
      {
        label: 'Nepal No Objection Certificate (NOC)',
        value: 'Required (NRS 2,000)',
        note: 'Nepalese Rupees (NRS); required before blocked-account FX transfer',
        targetTab: '3',
      },
      {
        label: 'Public Uni Tuition',
        value: 'EUR 0 (excl. fees)',
        note: 'Only EUR 250–350/sem contribution (~NRS 39.5K–55.3K); EUR 1,500/sem in Baden-Württemberg',
        targetTab: '5',
      },
    ],
    quickAnswer: {
      cashBeforeFlyingNRS: 'NRS 2.5 – 6 Lakh (+ NRS 18.8L Blocked)',
      cashBreakdown: [
        'IELTS / Goethe German exam, Uni-Assist applications, document translation/notarization & No Objection Certificate (NOC): ~Nepalese Rupees (NRS) 45,000–95,000',
        'Blocked Account (Sperrkonto) opening fee + 1st semester contribution (*Semesterbeitrag*): Euro (EUR) 350–500 (~NRS 55,300–79,000); private/Baden-Württemberg tuition higher',
        'Visa fee EUR 75 (~NRS 11,850) + incoming travel health insurance (~NRS 15,000–25,000) + one-way flight (~NRS 1.1–1.6 Lakh)',
      ],
      bankBalanceShowNRS: 'NRS 18.8 Lakh (EUR 11,904) Blocked Account',
      bankShowRule:
        'Euro (EUR) 11,904 (~NRS 18.8 Lakh) must be wired from Nepal (after MoEST NOC) into a German-approved Blocked Account (*Sperrkonto* via Expatrio, Fintiba, or Coracle) before your visa appointment—or covered by a full scholarship / *Verpflichtungserklärung*.',
      totalTimeline: '6 – 12 months (includes embassy waiting list)',
    },
    notarizationDocs: [
      'SEE, +2 & Bachelor’s Transcripts / Certificates (notarized English/German copies; check Uni-Assist / Embassy attestation rules)',
      'Birth / Citizenship / Relationship Certificate (*Nata Pramanit*) (notarized translation if required for family sponsorship or spouse reunion)',
      'Goethe-Zertifikat / TestDaF or English test certificate + official Blocked Account confirmation letter',
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Bachelor’s pathway (important for Nepal):** Nepal’s NEB +2 is **12 years** of schooling (German *Abitur* is 13 years), so most Nepali +2 graduates enter a **1-year *Studienkolleg* (preparatory college)** after passing the entrance exam (*Aufnahmeprüfung*), or apply directly after completing **1 year of a recognized Bachelor’s degree** in Nepal.",
        "**Master’s pathway:** Relevant 3- or 4-year Bachelor’s degree (typically 65%–70%+ / CGPA 2.8–3.0+ for competitive public universities; check recognition via **anabin / Uni-Assist**).",
        '**Language proficiency:** English-taught programs typically require **IELTS Academic 6.0–6.5** (or TOEFL iBT 80–90+); German-taught programs and *Studienkolleg* generally require **German B1–B2** (for *Studienkolleg*) or **C1 / TestDaF / DSH** (for direct admission) from recognized providers such as **Goethe-Zentrum Kathmandu** or **ÖSD**.',
        '**APS note:** Currently, **APS certification is mandatory for India, China, and Vietnam**—verify the latest German Embassy Kathmandu checklist before applying in case rules update for Nepali credentials.',
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        "**Blocked Account (*Sperrkonto*) floor:** **Euro (EUR) 11,904/year** (~Nepalese Rupees / NRS 17.6 Lakh; **EUR 992/month**, ~NRS 1.47 Lakh/month) deposited via SWIFT from a Nepali bank account (using MoEST NOC) into an approved provider (**Expatrio, Fintiba, or Coracle**). You receive EUR 992/month after registering your address and activating a German bank account.",
        '**Alternatives to a Blocked Account:** Full public scholarship (e.g., **DAAD**) covering at least EUR 992/month, or a formal obligation letter (*Verpflichtungserklärung*) issued by a resident sponsor at a German immigration office (*Ausländerbehörde*).',
        '**Tuition proof (where applicable):** Most public universities charge **EUR 0 tuition** (only a EUR 250–350/semester *Semesterbeitrag*). For **Baden-Württemberg** (EUR 1,500/sem), **TU Munich (selected non-EU programs)**, or **private universities**, attach proof of first-year tuition payment or extra funds.',
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Passport & civil records:** Valid Nepali e-Passport (minimum 12 months validity with at least 2 blank pages), biometric visa photos (35×45 mm), Nepali Citizenship Certificate, and Nepal Ministry of Education, Science and Technology (MoEST) **No Objection Certificate (NOC)** (`noc.moest.gov.np`, mandatory before transferring blocked-account funds via Nepali commercial banks).',
        '**Embassy digital filing:** Online National Visa (Category D) application via the official **German Consular Services Portal** (*Auslandsportal*), including preliminary document upload before receiving your **German Embassy Kathmandu** (Gyaneshwor) appointment slot.',
        '**Note for spouse/family reunion:** Requires legalized/verified Marriage Certificate, proof of adequate living space in Germany, and **Goethe/ÖSD A1 German certificate** for the dependent spouse.',
      ],
    },
    section4: {
      title: '4. Documents That Need to Be Prepared',
      items: [
        '**Incoming & Statutory Health Insurance:** Incoming travel health insurance (minimum EUR 30,000 Schengen/national coverage from arrival until enrollment) **plus** confirmation of German statutory student health insurance (e.g., **TK, AOK, Barmer** — ~EUR 140–160/month, ~NRS 22,100–25,300/mo) for university matriculation.',
        '**Motivation Letter (*Motivationsschreiben*) & Tabular CV:** Clear, course-specific essay explaining why Germany, why that exact curriculum/modules, and post-graduation plans (avoid generic templates), plus a reverse-chronological CV with zero unexplained gaps.',
        '**Admission / Conditional Offer Letter:** Unconditional university admission, *Studienkolleg* invitation (*Einladung zur Aufnahmeprüfung*), or uni-assist *VPD* documentation matching your intake.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Shortlist public/private universities via **DAAD.de** and check **anabin** recognition; complete IELTS or Goethe German exams.',
        'Apply directly or via **Uni-Assist** (start 6–9 months early); secure your university admission letter or *Studienkolleg* invitation.',
        'Apply for Nepal **No Objection Certificate (NOC)** (`noc.moest.gov.np`) using your offer letter.',
        'Open a **Blocked Account (*Sperrkonto*)** (Expatrio, Fintiba, or Coracle) and wire **Euro (EUR) 11,904** (~NRS 17.6 Lakh) + provider fee from Nepal, then purchase incoming travel + statutory health insurance.',
        'Submit your Category D study visa online via the **German Consular Services Portal** and join the **German Embassy Kathmandu** waiting list.',
        'Attend your Kathmandu embassy appointment with originals, give biometrics, pay **EUR 75** (~NRS 11,850) in NRS equivalent, and receive your visa sticker.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'National Study Visa (Category D) fee: **Euro (EUR) 75** (~Nepalese Rupees / NRS 11,100, payable in NPR at embassy rate; non-refundable).',
        'Blocked Account setup fee: typically **Euro (EUR) 50–150** + small monthly maintenance fee (~EUR 5–6/mo).',
        'Public university semester contribution (*Semesterbeitrag*): **Euro (EUR) 250–350/semester** (~NRS 37,000–51,800, often includes local transit ticket); private universities typically **EUR 8,000–15,000+/year** (~NRS 12.6–23.7+ Lakh/year).',
        'Nepal No Objection Certificate (NOC) fee: **Nepalese Rupees (NRS) 2,000**; Uni-Assist fee: **EUR 75** first application + **EUR 30** each additional.',
      ],
    },
    counselling: {
      intakes: ['October (Winter Semester — Main Intake)', 'April (Summer Semester — Secondary)'],
      intakeCutoffs:
        'Apply **May–July 15** for **Winter (Oct)** intake · **Nov–Jan 15** for **Summer (Apr)** intake (earlier for DAAD/private deadlines).',
      leadTimeMonths: 'Start 9–12 months ahead (German Embassy Kathmandu queue + uni-assist review take time)',
      processingTime:
        '4–12 weeks after embassy biometrics appointment (plus online Consular Services Portal waiting-list time)',
      partTimeWork:
        '**140 full days or 280 half days per calendar year** (or up to **20 hrs/week** during semesters; academic student-assistant *HiWi* jobs often exempt from the cap).',
      partTimeReality:
        'Reality check: Minimum wage covers basic living costs easily if you land a job, **but German A2–B1 dramatically unlocks part-time roles** outside big English-speaking cities.',
      postStudyWork:
        '**18-month Job-Seeker Residence Permit** after graduating with unrestricted work rights, transitioning smoothly to a **Skilled Worker Permit** or **EU Blue Card** and permanent residency.',
      dependentPolicy:
        '**YES (with strict hurdles) — Spouse & children via Family Reunion** after primary student settles, requiring **Goethe/ÖSD A1 German**, sufficient apartment size (*Wohnraum*), and extra financial proof. Takes 3+ months.',
      gapPolicy:
        '**Public universities focus heavily on grades & relevant credits**—moderate study gaps (1–4 yrs) with documented work experience are usually fine for Master’s, provided your CV has zero unexplained periods.',
      languageSummary:
        'English-taught: **IELTS 6.0–6.5** (public competitive) · German-taught / *Studienkolleg*: **Goethe/ÖSD B1–C1**.',
      bankRuleSummary:
        'Mandatory: **Euro (EUR) 11,904 (~NRS 17.6 Lakh)** wired into a German-approved Blocked Account (*Sperrkonto*), or full DAAD scholarship / *Verpflichtungserklärung*.',
      sponsorIncomeRule:
        '**Clean remittance rule:** Unlike Australia/UK, the embassy primarily checks the **Blocked Account confirmation letter**—no 6-month sponsor balance floor—but Nepali commercial banks still require MoEST NOC and basic source-of-funds/relationship proof to remit EUR 11,904 abroad.',
      studentFit: {
        academicsAndGap:
          'Master’s: **65%–70%+** Bachelor’s (gap OK with work proof). Bachelor’s: **+2 needs 1 yr *Studienkolleg*** or 1 yr Nepal Bachelor’s.',
        englishOrWaiver:
          'IELTS **6.0–6.5** (English track) or **Goethe B1–C1** (German track). Very low acceptance of MOI waivers.',
        bankAccountAndSponsor:
          '**BLOCKED ACCOUNT:** EUR 11,904 (~NRS 18.8L) in **Expatrio / Fintiba / Coracle**; no sponsor bank aging rule at embassy.',
        spouseRule:
          '**LATER VIA FAMILY REUNION** — spouse needs **A1 German**, housing proof & extra funds (3+ mo processing).',
        topRefusalTrap:
          'Choosing an irrelevant private degree with weak motivation letter, missing embassy waiting-list lead time, or submitting incomplete *Studienkolleg* German certificates.',
        borderlineBackup:
          'If lower Bachelor’s GPA or missed public deadline → target **private Hochschule / summer intake** or pivot to **Finland / Denmark**.',
      },
      redFlags: [
        'Applying directly for a German Bachelor’s with only Nepal NEB +2 (12 yrs) without planning for **Studienkolleg** or 1 year of a Nepali Bachelor’s.',
        'Waiting too late to join the **German Embassy Kathmandu / Consular Services Portal** waiting list—students frequently miss semester start dates.',
        'Using generic copy-pasted motivation letters (*Motivationsschreiben*) or picking an unrelated private-university program just to get a visa.',
      ],
      interviewQuestions: [
        {
          question:
            'Why did you choose this specific German university and how do its modules match your previous degree?',
          tip: 'Name 2–3 exact course modules, thesis focus, or labs from the university curriculum and connect them directly to your academic background.',
        },
        {
          question:
            'Do you plan to learn German, and how will you cover your living expenses beyond the first year?',
          tip: 'Reference your EUR 992/month Blocked Account payout, realistic city rent plan, and concrete plan to learn German (A1/A2+) for daily life and jobs.',
        },
        {
          question:
            'What are your career plans after graduating from this program?',
          tip: 'Show clear industry roles/domains aligned with the degree—honest mention of gaining practical experience or returning to Nepal’s growing tech/engineering sectors is fine.',
        },
      ],
      faqs: [
        {
          question: 'Is public university tuition really free in Germany for Nepali students?',
          answer:
            'Yes, most public universities across 15 of Germany’s 16 federal states charge **EUR 0 tuition** for international students—you only pay a semester contribution (*Semesterbeitrag*) of around EUR 250–350 (~NRS 37K–52K). Exceptions include **Baden-Württemberg** (EUR 1,500/semester) and selected non-EU tuition programs (e.g., at TU Munich).',
        },
        {
          question: 'Can I go straight to a Bachelor’s degree in Germany after Nepal +2?',
          answer:
            'Usually no. Because Nepal’s NEB +2 represents 12 years of schooling while Germany requires 13 years (*Abitur*), most Nepali +2 graduates must either complete a **1-year *Studienkolleg*** in Germany (requires German B1/B2 and an entrance exam) or finish **1 successful year of a recognized Bachelor’s** in Nepal before applying.',
        },
        {
          question: 'How does the EUR 11,904 Blocked Account (*Sperrkonto*) work?',
          answer:
            'You open a digital account with a German-approved provider (such as Expatrio, Fintiba, or Coracle), obtain your MoEST NOC, and SWIFT-transfer **EUR 11,904** (~NRS 18.8 Lakh) from Nepal. The money stays in your name and pays out **EUR 992/month** into your German current account once you arrive and register your address.',
        },
      ],
    },
    checklist: [
      {
        id: 'de-1',
        category: 'Academic',
        stage: 'offer',
        label: 'Academic Transcripts + University / Studienkolleg Admission Letter',
        detail: 'Plus uni-assist VPD if required; note +2 students need Studienkolleg or 1 yr Nepal Bachelor’s',
        requiresNotarization: true,
      },
      {
        id: 'de-2',
        category: 'Academic',
        stage: 'offer',
        label: 'Language Certificate (IELTS Academic or Goethe/ÖSD German)',
        detail: 'IELTS 6.0–6.5 for English track, or B1–C1 German for German track / Studienkolleg',
      },
      {
        id: 'de-3',
        category: 'Financial',
        stage: 'visa',
        label: 'Blocked Account (*Sperrkonto*) Confirmation (EUR 11,904 · ~NRS 18.8L)',
        detail: 'Expatrio, Fintiba, or Coracle payout certificate (EUR 992/mo), or DAAD scholarship / *Verpflichtungserklärung*',
        expiryNote: 'Must be funded before visa slot',
      },
      {
        id: 'de-4',
        category: 'Prepared',
        stage: 'visa',
        label: 'Course-Specific Motivation Letter (*Motivationsschreiben*) & Tabular CV',
        detail: 'Chronological CV with zero unexplained gaps + clear program rationale',
      },
      {
        id: 'de-5',
        category: 'Prepared',
        stage: 'visa',
        label: 'Incoming Travel + Statutory Student Health Insurance (TK / AOK / Barmer)',
        detail: 'Covers arrival window plus full semester matriculation requirement',
      },
      {
        id: 'de-6',
        category: 'Government',
        stage: 'visa',
        label: 'MoEST No Objection Certificate (NOC) & Consular Services Portal Filing',
        detail: 'NOC needed for FX transfer; pay EUR 75 (~NRS 11,850) fee at German Embassy Kathmandu appointment',
      },
    ],
    calculator: {
      currency: 'EUR',
      livingFloorSingle: 11904,
    },
  },
  {
    id: 'india',
    index: '06',
    navName: 'India',
    title: 'India',
    visaPathway: 'Open-Border Academic Admission',
    regionLabel: 'South Asia',
    lastVerified: 'Dec 2026',
    snapshot: [
      {
        label: 'Minimum Bank Balance',
        value: 'No Fixed Floor',
        note: 'Pay tuition & hostel directly in Indian Rupees (INR) / Nepalese Rupees (NRS)',
        targetTab: '2',
      },
      {
        label: 'Visa Fee',
        value: 'NRS 0',
        note: 'Nepalese Rupees (NRS) — open-border entry for Nepali citizens',
        targetTab: '5',
      },
      {
        label: 'Nepal No Objection Certificate (NOC)',
        value: 'Usually Not Needed',
        note: 'Nepalese Rupees (NRS) 0 standard (NRS 2,000 if regulated)',
        targetTab: '3',
      },
      {
        label: 'Core Anchor Docs',
        value: 'Original Migration',
        note: 'Citizenship/Passport + National Eligibility cum Entrance Test (NEET) for MBBS',
        targetTab: '1',
      },
    ],
    quickAnswer: {
      cashBeforeFlyingNRS: 'NRS 1.5 – 5+ Lakh (1st Semester)',
      cashBreakdown: [
        'Visa Fee & International English Language Testing System (IELTS): Nepalese Rupees (NRS) 0 (open-border entry)',
        'Admission + 1st Semester Tuition + Hostel/Mess: typically NRS 1.2–4.5+ Lakh depending on public vs private university (higher for Bachelor of Medicine, Bachelor of Surgery / MBBS & Bachelor of Dental Surgery / BDS)',
        'Travel, books & medical fitness certificate: ~NRS 15,000–45,000',
      ],
      bankBalanceShowNRS: 'NRS 0 (No Fixed Bank Floor)',
      bankShowRule:
        'No minimum bank balance holding rule for Nepali citizens; pay tuition and hostel directly as billed by the university.',
      totalTimeline: '2 – 6 weeks from applying to joining campus',
    },
    notarizationDocs: [
      'Generally NOT required for Nepali students applying to Indian universities (carry original academic certificates + original Migration Certificate)',
      'Notarized copy of Citizenship / Passport or equivalency only if explicitly requested by a specific university',
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** National Examinations Board (NEB) +2 / Grade 12 (commonly 45%–55%+ depending on program; +2 Science with Physics, Chemistry, Biology / PCB and qualifying **National Eligibility cum Entrance Test (NEET)** required for Bachelor of Medicine, Bachelor of Surgery / MBBS and Bachelor of Dental Surgery / BDS); recognized Bachelor's degree (commonly 50%–55%+) for Master's.",
        '**English proficiency:** No separate International English Language Testing System (IELTS) or Test of English as a Foreign Language (TOEFL) test required for Nepali citizens.',
        "**Required academic records:** Secondary Education Examination (SEE) / School Leaving Certificate (SLC) and +2 / Grade 12 mark sheets, character, and provisional certificates, plus **original Migration Certificate** (essential for university enrollment/registration); Bachelor's documents for Master's.",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**Bank balance rule:** **No fixed minimum bank balance** is required for Nepali citizens applying to Indian universities.',
        '**Fee payment:** You pay admission, semester/annual tuition, and hostel/mess fees directly to the institution in Indian Rupees (INR) / Nepalese Rupees (NRS) (1 INR = 1.60 NRS), or follow Indian Council for Cultural Relations (ICCR) / Study in India scholarship rules if awarded.',
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Identity & travel:** Valid Nepali Passport **or** Nepali Citizenship Certificate (both are accepted under Nepal–India open-border arrangements).',
        '**No Objection Certificate (NOC) status:** Generally **not required** for routine university admissions in India; obtain a Ministry of Education, Science and Technology (MoEST) NOC only if transferring regulated funds through Nepali banks under Nepal Rastra Bank (NRB) rules or if required by a specific regulated body (such as Nepal Medical Council / NMC or Nepal Engineering Council / NEC).',
      ],
    },
    section4: {
      title: '4. Documents That Need to Be Prepared',
      items: [
        '**Admission & hostel forms:** Completed university / Indian Council for Cultural Relations (ICCR) / Study in India application forms and passport-size photographs.',
        '**Medical & equivalency (if applicable):** Medical fitness certificate required by many colleges/hostels, and equivalence verification if requested by the specific Indian university.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Shortlist University Grants Commission (UGC) / All India Council for Technical Education (AICTE) / National Medical Commission (NMC)-recognized universities or scholarship portals (Indian Council for Cultural Relations / ICCR or Study in India).',
        'Submit academic documents and entrance exam scores (such as National Eligibility cum Entrance Test / NEET, Common University Entrance Test / CUET, or Joint Entrance Examination / JEE where applicable).',
        'Receive Offer/Admission Letter and pay initial admission/tuition fees.',
        'Travel to India and complete physical document verification, registration, and hostel check-in.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'Visa fee: **Nepalese Rupees (NRS) 0** (no visa required for Nepali citizens).',
        'No Objection Certificate (NOC) fee: **Nepalese Rupees (NRS) 0** for standard admissions (NRS 2,000 only if applying for an NOC).',
        'Tuition & living costs: varies widely by course and city (from budget public/state programs around NRS 1.5–4 Lakh/year to private degrees and medical courses).',
      ],
    },
    counselling: {
      intakes: ['July / August (Main Academic Year)', 'January (Selected Private / Postgraduate programs)'],
      intakeCutoffs:
        'Apply by **Apr–Jul** for Jul/Aug main session (earlier Feb–Apr for Indian Council for Cultural Relations / ICCR scholarships and National Eligibility cum Entrance Test / NEET).',
      leadTimeMonths:
        'Start 2–4 months ahead (earlier for National Eligibility cum Entrance Test / NEET & Indian Council for Cultural Relations / ICCR scholarships)',
      processingTime: '1–3 weeks offer turnaround; zero visa wait',
      partTimeWork:
        '**No formal part-time student work structure**; focus is full-time campus academics and final-year placements/internships.',
      partTimeReality:
        'Reality check: Students do not fund fees via part-time shifts in India—tuition and hostel are low enough for direct family funding or scholarships.',
      postStudyWork:
        '**Campus placement recruitment & corporate internships** (no Western-style Post-Study Work / PSW visa needed; bilateral employment applies).',
      dependentPolicy:
        '**Not applicable** as a dependent student visa stream (open-border individual travel; hostel housing is single-student).',
      gapPolicy:
        '**Very flexible** for most public/private universities (except strict age/attempt limits on regulated exams like National Eligibility cum Entrance Test / NEET or Joint Entrance Examination / JEE).',
      languageSummary:
        'No International English Language Testing System (IELTS) / Pearson Test of English (PTE) required for Nepali citizens.',
      bankRuleSummary: 'No minimum bank balance floor; pay semester tuition & hostel directly in INR / NRS.',
      sponsorIncomeRule:
        '**No sponsor tax/bank show hurdle:** Families simply pay semester bills directly via bank transfer/draft (1 INR = 1.60 NRS). Obtain MoEST No Objection Certificate (NOC) only if remitting regulated large fees or pursuing Nepal council-regulated Medicine/Engineering.',
      studentFit: {
        academicsAndGap:
          '+2 **45%–55%+** (+2 Science + NEET for MBBS/BDS). **Very gap-friendly** for general degrees.',
        englishOrWaiver:
          '**NO IELTS / PTE required** for Nepali citizens (direct admission via transcripts or entrance test).',
        bankAccountAndSponsor:
          '**NO bank balance show rule**—pay 1st semester + hostel directly (~NRS 1.5–5L).',
        spouseRule:
          '**Single-student admission** (no dependent visa stream; open-border travel individually).',
        topRefusalTrap:
          'Losing the **original NEB Migration Certificate** or enrolling in a college unrecognized by Nepal Medical/Engineering Council (NMC/NEC).',
        borderlineBackup:
          'Ideal immediate backup for students with **low budget, no IELTS, or urgent joining timeline (2–6 weeks)**.',
      },
      redFlags: [
        'Losing or failing to carry the **original National Examinations Board (NEB) Migration Certificate** (universities withhold final registration without it).',
        'Joining unaccredited private colleges not recognized by University Grants Commission (UGC) / All India Council for Technical Education (AICTE) / Nepal Medical Council (NMC) / Nepal Engineering Council (NEC).',
        'Missing Indian Council for Cultural Relations (ICCR) / Study in India scholarship deadlines or National Eligibility cum Entrance Test (NEET) qualification for medical seats.',
      ],
      interviewQuestions: [
        {
          question:
            'Is your chosen Indian institution and course recognized by the relevant Nepal council (e.g., Nepal Engineering Council / NEC for Engineering, Nepal Medical Council / NMC for Medicine)?',
          tip: 'Verify accreditation on UGC / AICTE / NMC / NEC portals before paying any seat-booking deposit—never rely solely on college brochures.',
        },
        {
          question: 'Do you have your original Migration Certificate ready for physical submission?',
          tip: 'Remind the student to obtain the original NEB/University Migration Certificate in Kathmandu before traveling to campus.',
        },
        {
          question:
            'Have you checked Indian Council for Cultural Relations (ICCR) / Study in India scholarship eligibility before paying full private fees?',
          tip: 'Strong +2 marks qualify for up to 50%–100% tuition waivers via ICCR / Study in India if applied in spring.',
        },
      ],
      faqs: [
        {
          question: 'Do Nepali students need a visa or International English Language Testing System (IELTS) for India?',
          answer:
            'No. Under the Nepal–India open-border arrangement, Nepali citizens do not need a student visa or International English Language Testing System (IELTS) / Test of English as a Foreign Language (TOEFL)—just a valid Nepali Citizenship Certificate or Passport.',
        },
        {
          question: 'When is a Nepal Ministry of Education (MoEST) No Objection Certificate (NOC) required for India?',
          answer:
            'Standard admissions do not require a No Objection Certificate (NOC). However, if you are remitting large regulated fees via a Nepali bank under Nepal Rastra Bank (NRB) rules or pursuing regulated medical/engineering tracks requiring council eligibility, obtaining an NOC is advised.',
        },
        {
          question: 'Is National Eligibility cum Entrance Test (NEET) mandatory for Bachelor of Medicine, Bachelor of Surgery (MBBS) and Bachelor of Dental Surgery (BDS) in India for Nepali students?',
          answer:
            'Yes, plus meeting Nepal Medical Education Commission (MEC) / Nepal Medical Council (NMC) eligibility criteria so your Indian medical degree can be licensed back in Nepal.',
        },
      ],
    },
    checklist: [
      {
        id: 'in-1',
        category: 'Baseline Nepal',
        stage: 'offer',
        label: 'Nepali Citizenship or Valid Passport',
        detail: 'Required for travel, mobile Subscriber Identity Module (SIM), and hostel registration',
      },
      {
        id: 'in-2',
        category: 'Academic',
        stage: 'offer',
        label: 'Secondary Education Examination (SEE), +2 Mark Sheets & Original Migration Certificate',
        detail: 'Original Migration is mandatory at enrollment',
      },
      {
        id: 'in-3',
        category: 'Academic',
        stage: 'offer',
        label: 'Entrance Scorecard (National Eligibility cum Entrance Test / NEET, Common University Entrance Test / CUET, or University Test)',
        detail: 'If applying for Bachelor of Medicine, Bachelor of Surgery (MBBS) / Dental Surgery (BDS) or central universities',
      },
      {
        id: 'in-4',
        category: 'Prepared',
        stage: 'visa',
        label: 'Admission Form, Hostel Form & Medical Fitness Certificate',
        detail: 'Plus passport-size photos',
      },
      {
        id: 'in-5',
        category: 'Government',
        stage: 'visa',
        label: 'Nepal Council Recognition Check / No Objection Certificate (NOC) if regulated',
        detail: 'Verify University Grants Commission (UGC) / All India Council for Technical Education (AICTE) / Nepal Medical Council (NMC) / Nepal Engineering Council (NEC) recognition',
      },
    ],
    calculator: {
      currency: 'INR',
      livingFloorSingle: 120000,
      noFixedBankFloor: true,
    },
  },
  {
    id: 'japan',
    index: '07',
    navName: 'Japan',
    title: 'Japan',
    visaPathway: 'Student Visa via Certificate of Eligibility – COE',
    regionLabel: 'East Asia',
    lastVerified: 'Dec 2026',
    snapshot: [
      {
        label: 'Financial Capacity',
        value: 'JPY 2M–3M (~NRS 18.4–27.6L)',
        note: 'Japanese Yen (JPY) (~Nepalese Rupees / NRS 18.4–27.6 Lakh) + income proof',
        targetTab: '2',
      },
      {
        label: 'Visa + VFS Global Fee',
        value: 'NRS 16,320',
        note: 'Nepalese Rupees (NRS) 13,890 visa + NRS 2,430 Visa Facilitation Services (VFS Global)',
        targetTab: '5',
      },
      {
        label: 'Nepal No Objection Certificate (NOC)',
        value: 'Required (NRS 2,000)',
        note: 'Ministry of Education (MoEST) — only country eligible for language-course NOC',
        targetTab: '3',
      },
      {
        label: 'Core Anchor Docs',
        value: 'COE & A1 Japanese',
        note: 'Certificate of Eligibility (COE) + Japanese-Language Proficiency Test (JLPT N5) / JFT-Basic / NAT-TEST',
        targetTab: '1',
      },
    ],
    quickAnswer: {
      cashBeforeFlyingNRS: 'NRS 9 – 14 Lakh',
      cashBreakdown: [
        'A1 Japanese Test (Japanese-Language Proficiency Test / JLPT N5, Japan Foundation Test / JFT-Basic, or Nihongo Achievement Test / NAT-TEST), translations, No Objection Certificate (NOC) & Visa + Visa Facilitation Services (VFS Global) fee (NRS 16,320): ~Nepalese Rupees (NRS) 60,000–85,000',
        '6-Month to 1-Year Tuition (paid AFTER Certificate of Eligibility / COE approval): typically Japanese Yen (JPY) 500,000–900,000 (~NRS 4.6–8.2 Lakh) + hostel deposit',
        'One-way flight + initial landing pocket money: ~NRS 1.8–2.6 Lakh',
      ],
      bankBalanceShowNRS: 'NRS 18.4 – 27.6 Lakh (JPY 2M–3M)',
      bankShowRule:
        'Must show Japanese Yen (JPY) 2,000,000–3,000,000 (~NRS 18.4–27.6 Lakh) liquid bank balance backed by 3 years of sponsor tax and income records.',
      totalTimeline: '5 – 7 months (including 1–3 months COE processing)',
    },
    notarizationDocs: [
      'Secondary Education Examination (SEE), +2 & Bachelor Transcripts/Certificates (certified Japanese translation + Notary)',
      'Birth Certificate, Ward Relationship (*Nata Pramanit*) & Citizenship (certified Japanese translation + Notary)',
      'Sponsor 3-Year Income, Occupation & Tax Clearance Documents (certified Japanese translation + Notary)',
      'Sponsor Letter of Financial Guarantee / Reason for Study (Japanese translation)',
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** Completion of 12 years of schooling (National Examinations Board / NEB +2 / Grade 12 pass) for Japanese language school, vocational (*Senmon*), or Bachelor's degree; Bachelor's degree for Master's.",
        '**Language requirement:** Under updated 2026 Immigration Services Agency of Japan (ISA) standards for language schools, applicants must demonstrate **A1-level Japanese** through an accepted test—such as Japanese-Language Proficiency Test (JLPT) N5, Japan Foundation Test for Basic Japanese (JFT-Basic) A1, Nihongo Achievement Test (NAT-TEST) 5Q, or an equivalent listed by the school/Visa Facilitation Services (VFS Global)—or a recorded school interview. A 150-hour study certificate alone is no longer enough. Degree courses require higher Japanese (e.g., JLPT N2/N1) or English test scores as specified by the institution.',
        '**Required academic records:** Secondary Education Examination (SEE) and +2 transcripts/certificates (and Bachelor’s documents if applicable), translated and verified as instructed by the school.',
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**Financial capacity:** Typically requires showing **Japanese Yen (JPY) 2,000,000 – 3,000,000** (~Nepalese Rupees / NRS 18.4–27.6 Lakh) in liquid bank funds to cover first-year tuition and living expenses, with clear proof of how the funds were earned and accumulated.',
        "**Sponsor income & tax proof:** Sponsor's bank balance certificate, bank statements, occupation/business proof, and multi-year (usually 3-year) income/tax documents matching the declared income.",
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        "**Certificate of Eligibility (COE):** Applied for on your behalf by the Japanese school with the Immigration Services Agency of Japan (ISA) and issued as a digital/physical COE (valid for 3 months from issuance; entry into Japan must occur before expiry).",
        '**Nepal civil, tax & No Objection Certificate (NOC) records:** Valid Nepali passport (with blank visa pages), Citizenship Certificate, Ward Relationship Certificate (*Nata Pramanit*), Birth Certificate, sponsor citizenship/tax/income documents, and Nepal Ministry of Education, Science and Technology (MoEST) **No Objection Certificate (NOC)** (Japan is the **only country** eligible for a standalone language-course NOC).',
        '**Mandatory JPETS Tuberculosis (TB) Screening:** Applicants from Nepal must complete the **Japan Pre-Entry Tuberculosis Screening (JPETS)** at an embassy-designated panel clinic (such as **IOM Nepal**; valid for 180 days, ~US Dollars / USD 68 / ~NRS 10,000) prior to visa filing.',
      ],
    },
    section4: {
      title: '4. Documents That Need to Be Prepared',
      items: [
        '**Study plan / Reason for Study:** Detailed essay in your own words explaining why you want to study in Japan and your post-study plan, translated into Japanese.',
        "**Guarantor & financial forms:** Sponsor's letter of financial support/guarantee, school application forms, and certified Japanese translations of required Nepali/English documents.",
        '**Visa photo:** **45 mm × 35 mm** full-face photo on a white background, taken within the last 6 months.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Pass A1/required Japanese language assessment (Japanese-Language Proficiency Test / JLPT N5, Japan Foundation Test for Basic Japanese / JFT-Basic A1, or Nihongo Achievement Test / NAT-TEST 5Q) or school interview and submit application documents to the Japanese school.',
        'School submits your **Certificate of Eligibility (COE)** application to the Immigration Services Agency of Japan (ISA) — typically takes 1–3 months.',
        'Complete the mandatory **Japan Pre-Entry Tuberculosis Screening (JPETS)** at an approved panel clinic (e.g., IOM Nepal).',
        'Once the Certificate of Eligibility (COE) is approved, pay required tuition (often 6–12 months) and obtain Nepal **No Objection Certificate (NOC)** (`noc.moest.gov.np`).',
        'Submit visa application with original/valid Certificate of Eligibility (COE), JPETS TB clearance, and supporting documents at the **Japan Visa Application Centre (Visa Facilitation Services / VFS Global Kathmandu)**.',
        'Collect passport with visa (~6 working days standard processing if no extra checks) and enter Japan before Certificate of Eligibility (COE) expiry.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'Certificate of Eligibility (COE) application to Japanese Immigration: **Japanese Yen (JPY) 0 (NRS 0)** (free).',
        'Visa + Visa Facilitation Services (VFS Global) Kathmandu fee: **Nepalese Rupees (NRS) 16,320** (NRS 13,890 visa fee + NRS 2,430 VFS Global fee, revised June 2026).',
        'JPETS Pre-Entry Tuberculosis (TB) Screening (IOM Nepal): roughly **US Dollars (USD) 68** (~NRS 10,000, valid 180 days).',
        'Nepal No Objection Certificate (NOC) fee: **Nepalese Rupees (NRS) 2,000**.',
        'Tuition & translations: varies by school/city (typically Nepalese Rupees / NRS 7–12+ Lakh/year tuition plus document translation/remittance charges).',
      ],
    },
    counselling: {
      intakes: ['April (Main – 2-year language track)', 'October (Major – 1.5-year track)', 'January / July (Selected schools)'],
      intakeCutoffs:
        'Apply by **Sep–Nov** for April intake · **Mar–May** for October intake (Certificate of Eligibility / COE filing closes 4–5 months prior).',
      leadTimeMonths:
        'Start 6–8 months ahead (Certificate of Eligibility / COE filing closes 4–5 months before intake)',
      processingTime:
        '1–3 months for Certificate of Eligibility (COE); ~6 working days at Visa Facilitation Services (VFS Global) after COE',
      partTimeWork:
        '**Up to 28 hrs/week** during term (with airport/immigration stamp); **up to 40 hrs/week** during long vacations.',
      partTimeReality:
        'Reality check: 28 hrs/week pays rent, food, and phone—it rarely saves full Year-2 vocational/university fees if attendance drops (must keep 80%–90%+ attendance).',
      postStudyWork:
        '**Language School → *Senmon* / University → Work Visa** (Engineer/Specialist in Humanities/International Services or Specified Skilled Worker / SSW upon job offer).',
      dependentPolicy:
        '**Language school: NO dependents initially.** Full-time university/college students may sponsor spouse/children later once income/savings qualify.',
      gapPolicy:
        '**Strict above 3–5 yrs gap** post-+2/Bachelor’s; any gap demands continuous job letters, tax receipts, and strong Japanese test progress (JLPT N5 / NAT 5Q).',
      languageSummary:
        'A1-level Japanese test (Japanese-Language Proficiency Test / JLPT N5, Japan Foundation Test for Basic Japanese / JFT-Basic A1, or Nihongo Achievement Test / NAT-TEST 5Q) mandatory for language schools.',
      bankRuleSummary:
        'Japanese Yen (JPY) 2M–3M (~Nepalese Rupees / NRS 18.4–27.6 Lakh) liquid funds + 3-year matching sponsor income/tax history.',
      sponsorIncomeRule:
        '**Accepted sponsors:** Parents (strongly preferred) or grandparents/immediate relatives with **3 consecutive years** of Tax Clearance (*Kar Chuktani*) & Ward Annual Income. **Strict match rule:** Every date, spelling, and bank accumulation pattern is audited by Japanese Immigration—mismatched translations cause COE refusal.',
      studentFit: {
        academicsAndGap:
          '12 yrs schooling (+2 pass). **Strict above 3–5 yr gap**—requires clean work/tax proof + N5/NAT 5Q.',
        englishOrWaiver:
          '**NO IELTS needed** for language track, but **A1 Japanese test (JLPT N5 / JFT / NAT 5Q) MANDATORY** (150-hr certificate alone rejected).',
        bankAccountAndSponsor:
          '**JPY 2M–3M (~NRS 18.4–27.6L)** bank balance + **3-year sponsor tax & income trail** (Japanese translations).',
        spouseRule:
          '**NO on language school visa.** Possible only later during full-time degree study with proven income.',
        topRefusalTrap:
          'Date/spelling mismatch across Nepali translations & Ward docs, or unreported previous COE refusal.',
        borderlineBackup:
          'Great alternative if **no IELTS & lower tuition budget** (tuition paid AFTER COE approval!).',
      },
      redFlags: [
        'Relying only on a 150-hour Japanese class certificate without passing Japanese-Language Proficiency Test (JLPT) N5, Japan Foundation Test for Basic Japanese (JFT-Basic A1), or Nihongo Achievement Test (NAT-TEST 5Q).',
        'Inconsistent dates or name spellings across Ward Relationship, Birth Certificate, Citizenship, and translations (causes immediate Certificate of Eligibility / COE rejection).',
        'Previously refused Japan visa or unreported past Certificate of Eligibility (COE) rejections (Immigration Services Agency of Japan / ISA tracks all prior filings).',
      ],
      interviewQuestions: [
        {
          question:
            'Why do you want to learn Japanese in Japan, and what vocational (*Senmon*) or university course will you pursue next?',
          tip: 'Name the exact *Senmon* trade or university major after language school and why Japanese fluency helps in Nepal/global employers.',
        },
        {
          question:
            'What is your sponsor’s exact annual income over the past 3 years and how is it taxed?',
          tip: 'Ensure student memorizes exact 3-year figures from translated *Kar Chuktani* & Ward income docs—phone verification calls do happen.',
        },
        {
          question:
            'Do you understand the 28-hour/week work cap and attendance requirement (usually 80–90%+)?',
          tip: 'Confirm strictly **28 hrs/week** limit and **90%+ attendance**—exceeding 28 hrs triggers visa non-renewal in Japan.',
        },
      ],
      faqs: [
        {
          question: 'Can I apply to a Japanese language school with only a 150-hour course certificate?',
          answer:
            'No. Under updated 2026 Immigration Services Agency of Japan (ISA) standards, you must pass an accepted A1 Japanese test (such as Japanese-Language Proficiency Test / JLPT N5, Japan Foundation Test for Basic Japanese / JFT-Basic A1, or Nihongo Achievement Test / NAT-TEST 5Q) or clear the school’s recorded interview requirement.',
        },
        {
          question: 'Can I get a Nepal Ministry of Education (MoEST) No Objection Certificate (NOC) for a Japanese language course?',
          answer:
            'Yes. Japan is the only destination where Nepal’s Ministry of Education, Science and Technology (MoEST) issues a No Objection Certificate (NOC) for standalone language study.',
        },
        {
          question: 'How soon can I start working part-time in Japan?',
          answer:
            'You can apply for "Permission to Engage in Activity Other Than That Permitted" right at the airport upon arrival (or at immigration) and legally work up to 28 hours/week once approved.',
        },
      ],
    },
    checklist: [
      {
        id: 'jp-1',
        category: 'Academic',
        stage: 'offer',
        label: 'Japanese-Language Proficiency Test (JLPT N5) / Nihongo Achievement Test (NAT-TEST 5Q) / Japan Foundation Test (JFT-Basic A1)',
        detail: 'Mandatory under 2026 Immigration Services Agency of Japan (ISA) standards',
      },
      {
        id: 'jp-2',
        category: 'Academic',
        stage: 'offer',
        label: 'Secondary Education Examination (SEE) & +2 Transcripts + Certified Japanese Translations',
        detail: 'Check every spelling/date matches passport (notarize & translate)',
        requiresNotarization: true,
      },
      {
        id: 'jp-3',
        category: 'Financial',
        stage: 'offer',
        label: 'Japanese Yen (JPY) 2M–3M (~NRS 18.4–27.6L) Bank Balance & 3-Year Tax/Income Docs',
        detail: 'Demonstrate gradual fund accumulation; translate & notarize tax/income docs',
        requiresNotarization: true,
        expiryNote: 'Consistent 3-yr tax trail',
      },
      {
        id: 'jp-4',
        category: 'Prepared',
        stage: 'offer',
        label: 'Reason for Study Essay & 45×35mm Photo',
        detail: 'Photo taken within last 6 months',
      },
      {
        id: 'jp-5',
        category: 'Government',
        stage: 'visa',
        label: 'Certificate of Eligibility (COE) Issued',
        detail: 'Valid for 3 months for Japan entry',
        expiryNote: 'Enter within 3 mos',
      },
      {
        id: 'jp-6',
        category: 'Government',
        stage: 'visa',
        label: 'Ministry of Education (MoEST) No Objection Certificate (NOC), JPETS TB Clearance & VFS Global Filing',
        detail: 'JPETS TB report (~USD 68 / 180d valid) + NRS 16,320 visa & VFS Global fee',
      },
    ],
    calculator: {
      currency: 'JPY',
      livingFloorSingle: 1200000,
    },
  },
  {
    id: 'new-zealand',
    index: '08',
    navName: 'New Zealand',
    title: 'New Zealand',
    visaPathway: 'Fee Paying Student Visa',
    regionLabel: 'Oceania',
    lastVerified: 'Dec 2026',
    snapshot: [
      {
        label: '12-Month Living Floor',
        value: 'NZD 20,000 (~NRS 17.2L)',
        note: 'New Zealand Dollars (NZD) (~NRS 17.2 Lakh) via ANZ Funds Transfer Scheme (FTS) + tuition',
        targetTab: '2',
      },
      {
        label: 'Visa Charge (INZ)',
        value: 'NZD 850 (~NRS 73.1K)',
        note: 'New Zealand Dollars (NZD) (~NRS 68,850 incl. NZD 100 IVL) + VFS Global fee',
        targetTab: '5',
      },
      {
        label: 'Nepal No Objection Certificate (NOC)',
        value: 'Required (NRS 2,000)',
        note: 'Ministry of Education (MoEST) · Nepalese Rupees (NRS) before remittance',
        targetTab: '3',
      },
      {
        label: 'Core Anchor Docs',
        value: 'Offer of Place & FTS',
        note: 'NZQA Offer of Place + Approval in Principle (AIP) ANZ Funds Transfer Scheme',
        targetTab: '4',
      },
    ],
    quickAnswer: {
      cashBeforeFlyingNRS: 'NRS 28 – 42 Lakh (Post-AIP Tuition + FTS)',
      cashBreakdown: [
        'English Test (IELTS / PTE), Nepal docs, No Objection Certificate (NOC), eMedical & Police Clearance (PCC), Visa Facilitation Services (VFS Global) & Immigration New Zealand (INZ) Visa Fee (NZD 850 / ~NRS 68,850): ~Nepalese Rupees (NRS) 1.1–1.3 Lakh',
        '1st-Year Tuition Fee (remitted AFTER Approval in Principle / AIP): typically New Zealand Dollars (NZD) 22,000–38,000 (~NRS 17.8–30.8 Lakh; varies by university vs Te Pūkenga / Private Training Establishment)',
        'Mandatory ANZ Bank Funds Transfer Scheme (FTS) Living Deposit (transferred AFTER AIP, released monthly to you in New Zealand): NZD 20,000 (~NRS 17.2 Lakh) + one-way flight (~NRS 1.3–1.7 Lakh)',
      ],
      bankBalanceShowNRS: 'NRS 36 – 52+ Lakh (6-Month Clean Source + AIP FTS)',
      bankShowRule:
        'At visa lodgement, prove liquid "A"-class savings/FD (6+ month genuine trail) or sanctioned education loan covering 1st-year tuition + NZD 20,000 (~NRS 17.2L) living + NZD 2,000 (~NRS 1.72L) onward travel. After AIP, remit 1st-year tuition + NZD 20,000 into ANZ FTS before final eVisa issue.',
      totalTimeline: '4 – 6 months from Offer of Place to flying',
    },
    notarizationDocs: [
      'Nepali Citizenship Certificate (certified English translation + Notary Public stamp)',
      'Ward Office Relationship Certificate (Nata Pramanit) & Birth Certificate (translated & notarized if in Nepali)',
      'Academic Transcripts, Character & Migration Certificates (notarized copies for NZQA provider & Immigration New Zealand upload)',
      'Sponsor Affidavit of Financial Support, Ward Annual Income & Tax Clearance (Kar Chuktani) (notarized English translation if issued in Nepali)',
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** Completion of National Examinations Board (NEB) +2 / Grade 12 (typically minimum 55%–60%+ or Grade Point Average / GPA 2.4+) for Bachelor's degrees or Level 7 Diplomas; completion of a recognized 3- or 4-year Bachelor's degree (typically 55%–60%+) for Level 8 Postgraduate Diplomas or Level 9 Master's.",
        "**English proficiency:** International English Language Testing System (IELTS) Academic (typically 6.0 overall with no band below 5.5 for Bachelor's/Level 7; 6.5 overall with no band below 6.0 for Postgraduate/Master's), Pearson Test of English (PTE) Academic (typically 50+ UG / 58+ PG), or Test of English as a Foreign Language (TOEFL iBT) meeting New Zealand Qualifications Authority (NZQA) and provider rules.",
        "**Required academic records:** Secondary Education Examination (SEE) / School Leaving Certificate (SLC) mark sheet and certificates; +2 / Grade 12 transcript, provisional, character, and migration certificates; Bachelor's transcript, provisional/degree, character, and migration certificates (for Postgraduate/Master's).",
        "**Equivalency & NZQA check:** Curriculum Development Centre (CDC) equivalency if prior schooling was outside Nepal's standard board (such as Cambridge A-Levels or Indian boards); confirm the provider and programme hold New Zealand Qualifications Authority (NZQA) approval and Code of Practice signatory status.",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**12-month living cost floor:** **New Zealand Dollars (NZD) 20,000/year** (~Nepalese Rupees / NRS 17.2 Lakh) for tertiary and English-language students (**NZD 1,667/month**, ~NRS 1.43 Lakh/month for courses under 12 months; **NZD 17,000/year** for Years 1–13 school students), **plus** full first-year tuition fees and **NZD 2,000** (~NRS 1.72 Lakh) onward/return travel funds (or prepaid return ticket).',
        '**Mandatory Funds Transfer Scheme (FTS) for Nepal:** Immigration New Zealand (INZ) places Nepal under the **Funds Transfer Scheme (FTS)**. After you receive **Approval in Principle (AIP)**, you open an FTS savings account online with **ANZ Bank New Zealand** and wire **NZD 20,000** (~NRS 17.2 Lakh) from Nepal. Once you arrive and activate the account in New Zealand, ANZ releases **~NZD 1,667/month** into your everyday account over 12 months.',
        '**Source of funds & historical trail:** Even with FTS, Immigration New Zealand (INZ) strictly audits where the money came from before AIP—provide **6 months of "A"-class commercial bank statements**, Fixed Deposit (FD) receipts, or an approved education loan sanction letter alongside matching sponsor Ward Annual Income and Tax Clearance (*Kar Chuktani*).',
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Nepal civil & tax records:** Valid Nepali Machine-Readable Passport / e-Passport, Nepali Citizenship Certificate (certified English translation), Ward Office Relationship Certificate (*Nata Pramanit*), Birth Certificate, Annual Income Verification, and Tax Clearance Certificate (*Kar Chuktani*).',
        "**No Objection Certificate (NOC):** Issued by Nepal's Ministry of Education, Science and Technology (MoEST) (`noc.moest.gov.np`) — mandatory in Nepal before remitting 1st-year tuition and the ANZ Funds Transfer Scheme (FTS) deposit.",
        '**New Zealand health & character:** **eMedical** General Medical Certificate and Chest X-Ray via an Immigration New Zealand (INZ)-approved panel clinic in Kathmandu (mandatory for stays over 12 months; Chest X-Ray required for stays over 6 months), plus **Nepal Police Clearance Certificate (PCC)** for applicants aged 17+ intending to stay 24 months or longer.',
      ],
    },
    section4: {
      title: '4. Documents That Need to Be Prepared',
      items: [
        '**Statement of Purpose (SOP) / Genuine Student Intent:** Detailed personal statement explaining academic progression, why New Zealand and the specific NZQA qualification over Nepal/other destinations, gap justification (if any), and realistic post-study career plan in Nepal.',
        "**Financial & sponsorship pack:** Sponsor's Affidavit of Financial Support, Chartered Accountant (CA) / property valuation or business registration proofs (where applicable), and clear fund-accumulation summary linking tax records to bank balances/education loan.",
        '**Student medical & travel insurance:** Comprehensive insurance compliant with the New Zealand Education (Pastoral Care of Tertiary and International Learners) Code of Practice (normally arranged through the university/provider once tuition is paid after AIP).',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Take an English test (IELTS Academic, PTE Academic, or TOEFL iBT) and apply to an NZQA-approved New Zealand university, Te Pūkenga / polytechnic, or Category-1 Private Training Establishment (PTE).',
        'Receive your **Offer of Place** (do NOT pay full tuition yet unless specifically required—most Nepali students wait for Approval in Principle / AIP).',
        'Complete **eMedical & Chest X-Ray** at an INZ-approved panel clinic in Kathmandu and obtain a **Nepal Police Clearance Certificate (PCC)** (if staying 24+ months).',
        'Compile 6-month financial source documents and Statement of Purpose (SOP), then submit your **Fee Paying Student Visa** online via Immigration New Zealand (`immigration.govt.nz`) and pay **NZD 850** (complete VFS Global Kathmandu steps if requested).',
        'Receive **Approval in Principle (AIP)** from Immigration New Zealand (INZ).',
        'Obtain Nepal **No Objection Certificate (NOC)** (`noc.moest.gov.np`), pay 1st-year tuition + insurance to the provider, open your **ANZ Bank New Zealand FTS** account, and remit **NZD 20,000** (~NRS 17.2 Lakh).',
        'Upload tuition receipt, FTS confirmation (ANZ notifies INZ within ~24 hours), and NOC to receive your **eVisa**, then book travel.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'Fee Paying Student Visa charge: **New Zealand Dollars (NZD) 850** (~Nepalese Rupees / NRS 68,850, including NZD 485 application fee + NZD 265 Immigration Levy + NZD 100 International Visitor Conservation and Tourism Levy / IVL), plus any local VFS Global Kathmandu service fee.',
        'Nepal No Objection Certificate (NOC) fee: **Nepalese Rupees (NRS) 2,000**.',
        'eMedical, Chest X-Ray & Nepal Police Clearance (PCC): roughly **Nepalese Rupees (NRS) 15,000–25,000** combined.',
        'Tuition & mandatory ANZ Funds Transfer Scheme (FTS): **NZD 22,000–38,000/year** (~NRS 18.9–32.7 Lakh/year) tuition + **NZD 20,000** (~NRS 17.2 Lakh) refundable/living FTS deposit + student insurance (~NZD 700–950/year, ~NRS 60K–82K).',
      ],
    },
    counselling: {
      intakes: ['February (Main)', 'July (Major)', 'October / November (Selected Institutes & PTEs)'],
      intakeCutoffs:
        'Apply by **Sep–Nov** for Feb intake · **Feb–Apr** for Jul intake (allow 6–8 weeks for INZ assessment + post-AIP NOC/FTS remittance before orientation).',
      leadTimeMonths: 'Start 5–7 months before intake',
      processingTime: '4–8 weeks for Approval in Principle (AIP); ~1 week post-FTS for final eVisa',
      partTimeWork:
        '**Up to 25 hrs/week** during academic semesters (updated from 20 hrs in late 2025); **full-time** during scheduled holiday breaks.',
      partTimeReality:
        'Reality check: 25 hrs/week covers shared rent, groceries, and transport—it will NOT pay Year-2 tuition (NZD 25,000–38,000/yr). Because Year-1 tuition and NZD 20,000 FTS are paid upfront post-AIP, initial family liquidity must be strong.',
      postStudyWork:
        '**Up to 3 years open Post-Study Work Visa (PSWV)** for full-time Bachelor’s (Level 7) & Master’s/PhD (Levels 9–10) studied 30+ weeks; **1-year open PSWV** for eligible Level 7 Graduate Diplomas (with prior recognized Bachelor’s); and a **6-month Short-Term Graduate Work Visa** for certain Level 5–7 graduates → transition to **Accredited Employer Work Visa (AEWV)** & **Green List / Skilled Migrant Residence**.',
      dependentPolicy:
        '**Level 9 Master’s & PhD: Spouse ALLOWED with open full-time Partner of a Student Work Visa** (dependent children eligible for domestic-rate schooling if partner holds work rights). **Standard Bachelor’s / Level 7–8: NO partner work rights** unless the qualification is explicitly listed on New Zealand’s **Green List** (e.g., specified nursing, teaching, engineering, construction).',
      gapPolicy:
        '**0–2 yrs gap straightforward; 2+ yrs requires continuous employment letters, salary bank credits & Tax Clearance (*Kar Chuktani*)**, paired with a strong SOP showing academic progression.',
      languageSummary:
        'International English Language Testing System (IELTS) Academic 6.0 (UG) / 6.5 (PG); Pearson Test of English (PTE) 50+ / 58+ widely accepted.',
      bankRuleSummary:
        '6-month "A"-class bank savings/FD or education loan + mandatory post-AIP **ANZ Funds Transfer Scheme (FTS)** deposit of NZD 20,000 (~NRS 17.2L).',
      sponsorIncomeRule:
        '**Accepted sponsors:** Parents, grandparents, or immediate close relatives with verifiable multi-year income; avoid distant friends/unverified sponsors. **Strict source-of-funds rule:** Even though living money goes into ANZ FTS after AIP, INZ verifies the **6-month origin** of both tuition and FTS funds—unexplained cash deposits right before applying trigger AIP refusal.',
      studentFit: {
        academicsAndGap:
          '+2 **55%–60%+** (GPA 2.4+); Bachelor’s **55%–60%+**. Max **1–2 yr gap** easy; 2+ yrs needs verifiable job & tax trail.',
        englishOrWaiver:
          'IELTS **6.0 / 6.5** or PTE **50+ / 58+**. **No Medium of Instruction (MOI) waiver** for visa; must hit NZQA test bands.',
        bankAccountAndSponsor:
          '**6-mo "A"-class savings/FD** or **Education Loan** upfront, then **mandatory ANZ FTS (NZD 20,000 / ~NRS 17.2L)** + 1-yr tuition after AIP.',
        spouseRule:
          '**Master’s (Level 9) / PhD / Green List:** Spouse gets **open full-time work visa**. Standard **Bachelor’s:** NO partner work visa.',
        topRefusalTrap:
          'Unexplained lump-sum deposits in the 6-month bank statement, weak SOP career ROI, or applying to non-NZQA/low-tier courses unrelated to prior background.',
        borderlineBackup:
          'If upfront Year-1 tuition + NZD 20,000 FTS cash outlay is too high → pivot to **Australia** (semester deposit) or **United Kingdom (UK)** (deposit + 28-day hold).',
      },
      redFlags: [
        'Assuming you do not need a 6-month source-of-funds trail because New Zealand uses the ANZ Funds Transfer Scheme (FTS)—INZ refuses at AIP stage if cash origin is unexplained.',
        'Enrolling in a Level 5–7 diploma expecting automatic 3-year Post-Study Work or spouse work rights (only Bachelor’s/Master’s/PhD or Green List tracks qualify as specified).',
        'Missing the post-AIP remittance deadline for Ministry of Education (MoEST) NOC, 1st-year tuition, and NZD 20,000 FTS wire transfer.',
        'Submitting incomplete Nepal Police Clearance (PCC) or delaying panel eMedical beyond peak intake windows.',
      ],
      interviewQuestions: [
        {
          question:
            'Why did you choose New Zealand and this specific qualification level (NZQF Level 7/8/9) over Australia or Nepal?',
          tip: 'Compare NZQF curriculum structure, class sizes, research/practical credits, and transparent FTS living cost vs Australia or UK—never mention PR as primary motive.',
        },
        {
          question:
            'How does the ANZ Funds Transfer Scheme (FTS) work, and how will your family pay Year 2–3 tuition?',
          tip: 'Explain clearly: after AIP we remit Year-1 tuition + **NZD 20,000 (~NRS 17.2L)** to ANZ, released at **~NZD 1,667/month**, and parents’ ongoing annual income/loan covers Year 2+.',
        },
        {
          question:
            'What are your work-hour limits and academic conditions on a New Zealand Fee Paying Student Visa?',
          tip: 'State **up to 25 hrs/week** during term and **full-time** during scheduled breaks, while maintaining full-time enrolment and passing papers.',
        },
        {
          question:
            'What exact job roles and salary in Nepal justify spending NRS 35–50+ Lakh on this New Zealand degree?',
          tip: 'Name concrete Nepali employers/industries, expected NRS starting salary, and how NZ skills deliver clear Return on Investment (ROI).',
        },
      ],
      faqs: [
        {
          question: 'Do I have to pay 1st-year tuition and NZD 20,000 FTS before getting visa approval?',
          answer:
            'No, you do not pay before applying. You submit your visa application first; once Immigration New Zealand (INZ) issues **Approval in Principle (AIP)**, you then obtain your Nepal No Objection Certificate (NOC), pay 1st-year tuition to the institution, and transfer **NZD 20,000 (~NRS 17.2 Lakh)** into your ANZ Bank New Zealand FTS account to receive your final eVisa.',
        },
        {
          question: 'What happens to the NZD 20,000 deposited in the ANZ Funds Transfer Scheme (FTS)?',
          answer:
            'The NZD 20,000 belongs to you—it is not a fee. Once you arrive in New Zealand and activate your ANZ account, ANZ automatically unlocks **~NZD 1,667 per month** over 12 months into your everyday transaction account to cover rent, food, and daily living.',
        },
        {
          question: 'Can my spouse accompany me and work full-time in New Zealand?',
          answer:
            'Yes, if you are enrolled in a **Level 9 Master’s degree, Level 10 PhD, or an eligible Green List Level 7/8 qualification**, your partner can apply for a Partner of a Student Work Visa with full-time open work rights. Standard non-Green-List Bachelor’s students cannot sponsor a partner for open work rights.',
        },
        {
          question: 'Can I work part-time while studying in New Zealand?',
          answer:
            'Yes. Eligible Fee Paying Student Visa holders can work **up to 25 hours per week** during academic terms (increased from 20 hours in late 2025) and **full-time** during scheduled holiday breaks.',
        },
      ],
    },
    checklist: [
      {
        id: 'nz-1',
        category: 'Baseline Nepal',
        stage: 'offer',
        label: 'Valid Electronic Passport (e-Passport) & Citizenship Translation',
        detail: 'Valid throughout intended stay; translate & notarize Citizenship',
        requiresNotarization: true,
      },
      {
        id: 'nz-2',
        category: 'Academic',
        stage: 'offer',
        label: 'SEE, +2 & Bachelor Transcripts / Migration + IELTS / PTE Scorecard',
        detail: 'IELTS 6.0 (UG) / 6.5 (PG) or PTE 50+ / 58+; include CDC equivalency if foreign board',
        requiresNotarization: true,
      },
      {
        id: 'nz-3',
        category: 'Prepared',
        stage: 'offer',
        label: 'Offer of Place & Statement of Purpose (SOP)',
        detail: 'From NZQA-approved provider; detail course ROI and any study gap',
      },
      {
        id: 'nz-4',
        category: 'Financial',
        stage: 'visa',
        label: '6-Month "A"-Class Bank Trail / Sanctioned Education Loan',
        detail: 'Covers 1-yr tuition + NZD 20,000 (~NRS 17.2L) living + NZD 2,000 (~NRS 1.72L) travel',
        expiryNote: 'Clean 6-mo source trail',
      },
      {
        id: 'nz-5',
        category: 'Government',
        stage: 'visa',
        label: 'Ward Relationship, Income & Tax Clearance (Kar Chuktani)',
        detail: 'Translate & notarize Nata Pramanit, Birth Certificate & Tax Clearance',
        requiresNotarization: true,
      },
      {
        id: 'nz-6',
        category: 'Government',
        stage: 'visa',
        label: 'INZ Panel eMedical (Chest X-Ray) & Nepal Police Clearance (PCC)',
        detail: 'eMedical for >12 mos stay; Nepal Police PCC if aged 17+ and staying 24+ mos',
        expiryNote: 'PCC valid 6 mos',
      },
      {
        id: 'nz-7',
        category: 'Government',
        stage: 'visa',
        label: 'INZ Online Filing (NZD 850) → Receive Approval in Principle (AIP)',
        detail: 'Wait for AIP letter before wiring tuition & FTS living funds',
      },
      {
        id: 'nz-8',
        category: 'Financial',
        stage: 'visa',
        label: 'MoEST NOC + 1-Year Tuition Payment + ANZ FTS (NZD 20,000) Wire',
        detail: 'Apply NOC via noc.moest.gov.np (NRS 2,000); upload receipts & ANZ FTS confirmation',
      },
    ],
    calculator: {
      currency: 'NZD',
      livingFloorSingle: 20000,
    },
  },
  {
    id: 'south-korea',
    index: '09',
    navName: 'South Korea',
    title: 'South Korea',
    visaPathway: 'D-2 Degree Visa / D-4 Language Visa',
    regionLabel: 'East Asia',
    lastVerified: 'Dec 2026',
    snapshot: [
      {
        label: 'Bank Balance Benchmark',
        value: 'USD 10K+ / 20K+ (~NRS 14.8L–29.6L+)',
        note: 'US Dollars (USD) (~NRS 14.8L+ D-4 Language / ~NRS 29.6L+ D-2 Degree) + 6-mo statement',
        targetTab: '2',
      },
      {
        label: 'Visa + KVAC Fee',
        value: 'NRS 11,300',
        note: 'Nepalese Rupees (NRS) 9,300 visa (KVAC rate 1 USD = 155 NPR) + NRS 2,000 service fee',
        targetTab: '5',
      },
      {
        label: 'Nepal No Objection Certificate (NOC)',
        value: 'Required (NRS 2,000)',
        note: 'Plus National Examinations Board (NEB), Ministry of Foreign Affairs (MOFA) & Embassy verification',
        targetTab: '3',
      },
      {
        label: 'Core Anchor Docs',
        value: 'COA & TB Report',
        note: 'Certificate of Admission + Tuberculosis (TB) Medical Report',
        targetTab: '3',
      },
    ],
    quickAnswer: {
      cashBeforeFlyingNRS: 'NRS 6 – 11 Lakh',
      cashBreakdown: [
        'National Examinations Board (NEB) + Ministry of Foreign Affairs (MOFA) + Korean Embassy verification, Tuberculosis (TB) medical, No Objection Certificate (NOC) & Korea Visa Application Center (KVAC) fee (NRS 11,300): ~NRS 45,000–70,000',
        '1 Semester Tuition + Dormitory Fee (before Certificate of Admission / COA): typically NRS 3.5–7.5 Lakh',
        'One-way flight + landing pocket money: ~NRS 1.6–2.4 Lakh',
      ],
      bankBalanceShowNRS: 'NRS 14.8L+ (D-4) / NRS 29.6L+ (D-2)',
      bankShowRule:
        'US Dollars (USD) 10,000+ (~NRS 14.8L+) for D-4 Language or USD 20,000+ (~NRS 29.6L+) for D-2 Degree with a 6-month bank statement.',
      totalTimeline: '3 – 5 months (start academic verification early)',
    },
    notarizationDocs: [
      'Academic Transcripts & Certificates: National Examinations Board (NEB) + Ministry of Foreign Affairs (MOFA) + Korean Embassy verification mandatory',
      'Citizenship, Birth Certificate & Ward Relationship (*Nata Pramanit*): Notarized English translations attached with Nepali originals',
      'Sponsor Income, Business & Tax Clearance (*Kar Chuktani*): Notarized English translations attached with Nepali originals',
      'Sponsor Financial Affidavit of Support (notarized)',
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** National Examinations Board (NEB) +2 / Grade 12 (commonly 55%–65%+ / Grade Point Average or GPA 2.6+) for D-4 Korean Language Visa or D-2 Degree Bachelor's programs; Bachelor's degree (commonly 60%–65%+) for D-2 Master's programs.",
        '**Language proficiency:** International English Language Testing System (IELTS, commonly 5.5–6.5) or Test of Proficiency in Korean (TOPIK, commonly Level 3+) for D-2 degree tracks depending on English/Korean medium; D-4 language tracks often do not mandate a prior language score upfront, though individual universities set their own admission rules.',
        '**Required academic records:** Secondary Education Examination (SEE) and +2 transcripts, provisional, character, and migration certificates (plus Bachelor’s documents for Master’s), verified through National Examinations Board (NEB) / Council for Technical Education and Vocational Training (CTEVT), attested by Nepal Ministry of Foreign Affairs (MOFA), and **verified by the Embassy of the Republic of Korea in Nepal** (or apostilled if completed outside Nepal).',
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**Bank balance benchmark:** Typically **US Dollars (USD) 10,000+** (~Nepalese Rupees / NRS 14.8+ Lakh) for D-4 language programs and **USD 20,000+** (~NRS 29.6+ Lakh) for D-2 degree programs, depending on university and embassy guidance.',
        '**Bank statement & hold rules:** Bank balance certificate and **6-month bank transaction statement** from an accepted bank showing clean funding sources, plus tuition payment proof / scholarship letter where applicable.',
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Embassy-verified & civil documents:** Valid Nepali Machine-Readable Passport (at least 6 months validity), embassy-verified academic documents, Ward Relationship (*Nata Pramanit*) & Birth Certificates, sponsor citizenship/income/tax documents (*Kar Chuktani*, translated into English and notarized with Nepali originals), and Nepal Ministry of Education, Science and Technology (MoEST) **No Objection Certificate (NOC)**.',
        '**Tuberculosis (TB) medical report:** **TB medical examination report** issued by an embassy-designated hospital in Nepal (such as Patan Hospital, Civil Service Hospital, Korea Nepal Friendship Hospital, or Sukraraj Tropical and Infectious Disease Hospital).',
      ],
    },
    section4: {
      title: '4. Documents That Need to Be Prepared',
      items: [
        "**Study plan & sponsorship:** Study Plan / Personal Statement, Sponsor's Financial Affidavit, and notarized English translations of all Nepali civil/academic documents.",
        '**Visa form & photos:** Completed visa application form and passport-size photos (**35 mm × 45 mm**) meeting embassy specifications.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Complete required academic verifications (National Examinations Board / NEB, Ministry of Foreign Affairs / MOFA, and Korean Embassy verification).',
        'Apply to a South Korean university, complete any interview, pay tuition, and receive the **Certificate of Admission (COA)**.',
        'Complete the **Tuberculosis (TB) medical test** at a designated hospital and obtain Nepal **No Objection Certificate (NOC)** (`noc.moest.gov.np`).',
        'Prepare 6-month financial statements and notarized translations, then submit the D-2 Degree / D-4 Language visa application through the **Korea Visa Application Center (KVAC)** in Kathmandu.',
        'Collect visa upon approval and apply for your **Alien Registration Card (ARC)** in Korea after arrival.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'Single-entry visa + Korea Visa Application Center (KVAC) fee: **Nepalese Rupees (NRS) 11,300** (NRS 9,300 visa fee + NRS 2,000 KVAC fee).',
        'Nepal No Objection Certificate (NOC) fee: **Nepalese Rupees (NRS) 2,000**.',
        'Document verification, translations & Tuberculosis (TB) medical: roughly **Nepalese Rupees (NRS) 10,000–20,000+** depending on document count.',
        'Tuition: varies by university and program (often Nepalese Rupees / NRS 4–12+ Lakh/year).',
      ],
    },
    counselling: {
      intakes: ['March (Spring – Main)', 'September (Fall – Main)', 'June / December (D-4 Language tracks)'],
      intakeCutoffs:
        'Apply by **Sep–Nov** for March intake · **Mar–May** for September intake (start NEB + MOFA + Embassy verification 4 weeks before deadlines).',
      leadTimeMonths:
        'Start 5–6 months ahead (allow 3–4 weeks for National Examinations Board / NEB, Ministry of Foreign Affairs / MOFA & Embassy verification)',
      processingTime: '2–5 weeks after Korea Visa Application Center (KVAC) submission',
      partTimeWork:
        '**D-2 Degree:** up to 20–30 hrs/week (based on TOPIK & GPA); **D-4 Language:** work permitted ONLY after 6 months + TOPIK Level 2 & high attendance.',
      partTimeReality:
        'Reality check: D-4 language students CANNOT legally work for the first 6 months! Families must cover full Semester 1 living & dorm expenses upfront.',
      postStudyWork:
        '**D-10 Job-Seeking Visa (6 mos, up to 2 yrs)** after graduation → transition to E-7 Professional Work Visa.',
      dependentPolicy:
        '**D-2 Degree:** F-3 Dependent Visa allowed (mainly Master’s/PhD or after 1st semester with strong funds); **D-4 Language:** NO dependents.',
      gapPolicy:
        '**Strict ≤ 2 yrs gap** preferred after +2 for D-2 / D-4 unless backed by formal employment or ongoing university study.',
      languageSummary:
        'International English Language Testing System (IELTS) 5.5–6.5 or Test of Proficiency in Korean (TOPIK) Level 3+ for D-2 Degree; D-4 Language often accepts interview/basic Korean.',
      bankRuleSummary:
        'US Dollars (USD) 10,000+ (~NRS 14.8L+) for D-4 Language / USD 20,000+ (~NRS 29.6L+) for D-2 Degree with 6-month clean bank transaction history.',
      sponsorIncomeRule:
        '**Accepted sponsors:** Parents (primary); both parents’ Ward Income & Tax Clearance (*Kar Chuktani*) translated into English + notarized with Nepali originals. **Check D-4 NOC rule:** Verify MoEST NOC policy before taking standalone D-4 language fees.',
      studentFit: {
        academicsAndGap:
          '+2 **55%–65%+** (GPA 2.6+). **Strict ≤ 2 yr gap** after +2; needs NEB + MOFA + Korean Embassy stamp.',
        englishOrWaiver:
          'D-2 English track: IELTS **5.5–6.5**. D-2 Korean: TOPIK **3+**. D-4 Language: interview/basic Korean.',
        bankAccountAndSponsor:
          '**USD 10K+ (~NRS 14.8L+) for D-4** / **USD 20K+ (~NRS 29.6L+) for D-2** + **6-mo bank statement** + notarized tax docs.',
        spouseRule:
          '**D-2 Degree (Master’s/PhD):** Yes (F-3 Visa). **D-4 Language:** NO dependents.',
        topRefusalTrap:
          'Starting NEB + MOFA + Embassy attestation too late, using non-designated clinic for TB test, or promising Day-1 part-time work on D-4.',
        borderlineBackup:
          'If gap is >2 yrs or MoEST NOC blocked for standalone language → pivot to **Japan (COE + NOC allowed)**.',
      },
      redFlags: [
        'Forgetting National Examinations Board (NEB) + Ministry of Foreign Affairs (MOFA) + Korean Embassy document verification before university Certificate of Admission (COA) deadlines.',
        'Assuming D-4 language students can legally work immediately upon arrival (6-month wait + Test of Proficiency in Korean / TOPIK & attendance rule applies).',
        'Submitting a Tuberculosis (TB) report from a non-designated clinic instead of the 4 embassy-approved hospitals.',
      ],
      interviewQuestions: [
        {
          question:
            'Why did you choose this South Korean university and track (Korean-taught vs English-taught)?',
          tip: 'Highlight university scholarships (30%–100% TOPIK/IELTS tuition waivers), specific major modules, and Korean industry reputation.',
        },
        {
          question:
            'How will you fund tuition and living costs during the first 6 months before part-time work is allowed (if on a D-4 Language Visa)?',
          tip: 'State clearly that parents’ savings (USD 10,000+ / ~NRS 14.8L+) cover all 6 months of dorm & living costs with zero reliance on part-time work.',
        },
        {
          question: 'What are your post-graduation career goals in Korea or Nepal?',
          tip: 'Describe realistic IT/engineering/management roles in Nepal or global Korean firms rather than vague "settle in Korea" answers.',
        },
      ],
      faqs: [
        {
          question: 'Can I work part-time right after arriving in South Korea on a D-4 language visa?',
          answer:
            'No. D-4 language students must complete at least 6 months of study with high attendance and meet Test of Proficiency in Korean (TOPIK) / immigration criteria before applying for part-time work permission.',
        },
        {
          question: 'How long does National Examinations Board (NEB), Ministry of Foreign Affairs (MOFA), and Korean Embassy document verification take?',
          answer:
            'Typically 2 to 4 weeks in Kathmandu depending on queue volume—start academic verification early before university Certificate of Admission (COA) deadlines.',
        },
        {
          question: 'Do I get a Nepal Ministry of Education (MoEST) No Objection Certificate (NOC) for a D-4 Korean language course?',
          answer:
            'Verify current Ministry of Education, Science and Technology (MoEST) No Objection Certificate (NOC) policy before applying: standalone language NOCs are strictly restricted (Japan is the primary standalone language NOC exception), whereas degree tracks (D-2) and approved university programs obtain NOCs normally.',
        },
      ],
    },
    checklist: [
      {
        id: 'kr-1',
        category: 'Academic',
        stage: 'offer',
        label: 'National Examinations Board (NEB) + Ministry of Foreign Affairs (MOFA) + Korean Embassy Verification',
        detail: 'Allow 2–4 weeks in Kathmandu',
        requiresNotarization: true,
      },
      {
        id: 'kr-2',
        category: 'Academic',
        stage: 'offer',
        label: 'International English Language Testing System (IELTS) / Test of Proficiency in Korean (TOPIK) & Study Plan',
        detail: 'Match medium of instruction (D-2 Degree vs D-4 Language)',
      },
      {
        id: 'kr-3',
        category: 'Financial',
        stage: 'visa',
        label: 'US Dollars (USD) 10K–20K (~NRS 14.8L–29.6L) Bank Balance + 6-Month Statement',
        detail: 'Matched with notarized sponsor tax & income translations',
        requiresNotarization: true,
        expiryNote: '6-mo statement + fresh balance',
      },
      {
        id: 'kr-4',
        category: 'Government',
        stage: 'visa',
        label: 'Certificate of Admission (COA) & Ministry of Education (MoEST) No Objection Certificate (NOC)',
        detail: 'Verify D-2 Degree vs D-4 Language eligibility',
      },
      {
        id: 'kr-5',
        category: 'Government',
        stage: 'visa',
        label: 'Designated Hospital Tuberculosis (TB) Report + 35×45mm Photos',
        detail: 'Patan, Civil Service, Korea-Nepal Friendship, or Sukraraj Hospital',
        expiryNote: 'Designated hospital only',
      },
      {
        id: 'kr-6',
        category: 'Government',
        stage: 'visa',
        label: 'Korea Visa Application Center (KVAC) Filing (Nepalese Rupees / NRS 11,300)',
        detail: 'Include notarized English translations of all civil/tax docs',
        requiresNotarization: true,
      },
    ],
    calculator: {
      currency: 'USD',
      livingFloorSingle: 10000,
    },
  },
  {
    id: 'uae',
    index: '10',
    navName: 'United Arab Emirates (UAE / Dubai)',
    title: 'United Arab Emirates / Dubai',
    visaPathway: 'University-Sponsored Student Residence Visa',
    regionLabel: 'Middle East',
    lastVerified: 'Dec 2026',
    snapshot: [
      {
        label: 'Bank Benchmark',
        value: 'AED 15K–30K+ (~NRS 6.0–12.0L)',
        note: 'UAE Dirham (AED) (~Nepalese Rupees / NRS 6.0–12.0 Lakh) if requested',
        targetTab: '2',
      },
      {
        label: 'Visa, Emirates ID & Medical',
        value: 'AED 2,500–4,200 (~NRS 1.0–1.68L)',
        note: 'UAE Dirham (AED) for Emirates ID (EID) + Medical (~NRS 1.0–1.68 Lakh; excl. refundable deposit)',
        targetTab: '5',
      },
      {
        label: 'Nepal No Objection Certificate (NOC)',
        value: 'CAA-Accredited Only (NRS 2,000)',
        note: 'Federal Commission for Academic Accreditation (CAA) mandatory',
        targetTab: '3',
      },
      {
        label: 'Core Anchor Docs',
        value: 'MOFA & UAE Attest.',
        note: 'Nepal Ministry of Foreign Affairs (MOFA) + United Arab Emirates (UAE) Entry Permit & Emirates ID',
        targetTab: '1',
      },
    ],
    quickAnswer: {
      cashBeforeFlyingNRS: 'NRS 6 – 13 Lakh',
      cashBreakdown: [
        'Ministry of Foreign Affairs (MOFA) & United Arab Emirates (UAE) Embassy attestation, No Objection Certificate (NOC) & English test (if required): ~Nepalese Rupees (NRS) 40,000–65,000',
        'Initial Tuition Installment + Refundable Visa Deposit: typically UAE Dirham (AED) 8,000–22,000 (~NRS 3.2–8.8 Lakh)',
        'UAE Visa, Emirates ID (EID), Medical & Insurance (AED 2,500–4,200 / ~NRS 1.0–1.68L) + Flight (~NRS 65K–95K)',
      ],
      bankBalanceShowNRS: 'NRS 0 – 12 Lakh (Low Bank Hurdle)',
      bankShowRule:
        'Usually no large locked bank balance required—only tuition/visa deposit, plus a recent AED 15K–30K (~NRS 6.0–12.0L) statement if requested.',
      totalTimeline: '1.5 – 3 months from Offer Letter to flying',
    },
    notarizationDocs: [
      'Secondary Education Examination (SEE), +2 & Bachelor Certificates: Ministry of Foreign Affairs (MOFA) + United Arab Emirates (UAE) Embassy / Visa Facilitation Services (VFS) Attestation mandatory',
      'Nepali Citizenship & Birth/Relationship Documents (notarized English/Arabic translations where required)',
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** National Examinations Board (NEB) +2 / Grade 12 (commonly 50%–60%+) for Bachelor's; recognized Bachelor's degree (commonly 55%–60%+) for Master's.",
        '**English proficiency:** International English Language Testing System (IELTS) Academic (commonly 5.5–6.5) or Test of English as a Foreign Language (TOEFL) / Emirates Standardized Test (EmSAT) / university internal English test; many Dubai campuses waive external tests if prior study meets their Medium of Instruction (MOI) criteria.',
        "**Required academic records:** Secondary Education Examination (SEE) and +2 transcripts/certificates (and Bachelor's documents for Master's), attested by **Nepal Ministry of Foreign Affairs (MOFA) and the United Arab Emirates (UAE) Embassy / Visa Facilitation Services (VFS Global) UAE Attestation Centre in Kathmandu** (plus equivalence if required by UAE authorities).",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**Bank balance & deposits:** Lower upfront bank-balance hurdles than Western countries—typically **United Arab Emirates Dirham (AED) 15,000 – 30,000+** (~Nepalese Rupees / NRS 6.0–12.0 Lakh) in recent bank statements if requested by the institution or immigration, alongside first tuition installment payment and a refundable visa security deposit.',
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        "**Ministry of Education (MoEST) No Objection Certificate (NOC) & Commission for Academic Accreditation (CAA) rule:** Valid Nepali passport (at least 6 months validity) and Nepal Ministry of Education, Science and Technology (MoEST) **No Objection Certificate (NOC)**. **Crucial rule:** Nepal's Ministry of Education restricts NOCs in the United Arab Emirates (UAE) to institutions accredited by the federal **Commission for Academic Accreditation (CAA)**—confirm federal CAA accreditation (not only Dubai's Knowledge and Human Development Authority / KHDA) before applying for an NOC.",
        '**UAE residency & health:** Entry Permit sponsored by the university via General Directorate of Residency and Foreigners Affairs (GDRFA) / Federal Authority for Identity, Citizenship, Customs & Port Security (ICP), followed after arrival in Dubai by a **UAE Medical Fitness Test** and **Emirates ID (EID)** biometrics for the student residence visa.',
      ],
    },
    section4: {
      title: '4. Documents That Need to Be Prepared',
      items: [
        '**Visa & sponsorship paperwork:** Completed university student visa sponsorship forms, passport photos (white background), United Arab Emirates (UAE)-valid health insurance policy, and accommodation/flight details.',
        '**Attested translations:** Certified English/Arabic translations of any documents not already in English/Arabic.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Confirm the Dubai university/college holds federal **Commission for Academic Accreditation (CAA)** accreditation and apply for admission.',
        'Attest academic certificates via **Nepal Ministry of Foreign Affairs (MOFA)** and **United Arab Emirates (UAE) Embassy / Visa Facilitation Services (VFS Global) UAE Attestation** in Kathmandu.',
        'Pay tuition deposit and visa processing/security deposit, then obtain Nepal **No Objection Certificate (NOC)** (`noc.moest.gov.np`).',
        'University applies for your United Arab Emirates (UAE) **Entry Permit**; travel to Dubai once issued.',
        'Complete United Arab Emirates (UAE) **Medical Fitness Test** and **Emirates ID (EID)** biometrics in Dubai to finalize your Student Residence Visa.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'Nepal No Objection Certificate (NOC) fee: **Nepalese Rupees (NRS) 2,000**.',
        'United Arab Emirates (UAE) visa, medical, Emirates ID (EID) & insurance: typically **UAE Dirham (AED) 2,000 – 4,200** (~Nepalese Rupees / NRS 74,000–1.55 Lakh), plus a refundable deposit (often AED 1,000–2,500, ~NRS 37,000–92,500).',
        'Tuition: varies widely by institution and degree level (often UAE Dirham / AED 25,000–120,000+/year, ~NRS 9.3–44.4+ Lakh/year).',
      ],
    },
    counselling: {
      intakes: ['September (Main)', 'January (Major)', 'May / Summer (Multiple private campuses)'],
      intakeCutoffs:
        'Rolling fast admissions: Apply **6–10 weeks before intake** (Entry Permit takes just 2–4 weeks; allow 2 weeks for MOFA + UAE Embassy attestation).',
      leadTimeMonths: 'Start 2–4 months ahead (fast Entry Permit turnaround)',
      processingTime: '2–4 weeks for Entry Permit after deposit',
      partTimeWork:
        '**15–20 hrs/week** (requires university + Ministry of Human Resources and Emiratisation / MOHRE permit) or paid internships.',
      partTimeReality:
        'Reality check: Entry-level part-time shifts help with daily food/transport, while Dubai shared housing + tuition installments still need family support.',
      postStudyWork:
        '**UAE Work Visa, 2-Year Jobseeker Visa, or 10-Year Golden Visa** for high-GPA graduates from UAE-accredited universities.',
      dependentPolicy:
        '**Single-student visa initially.** Family sponsorship is possible only after employment (meeting UAE salary/housing minimums) or Golden Visa.',
      gapPolicy:
        '**Very flexible**—accepts longer study gaps and mature applicants smoothly compared to Australia/Canada.',
      languageSummary:
        'International English Language Testing System (IELTS) 5.5–6.5 or university internal English placement / Medium of Instruction (MOI) waiver.',
      bankRuleSummary:
        'Low bank barrier (UAE Dirham / AED 15K–30K+, ~NRS 6.0–12.0 Lakh if requested); focuses on tuition installment.',
      sponsorIncomeRule:
        '**Minimal bank hurdle:** Universities sponsor the Entry Permit based on **initial tuition deposit + refundable visa deposit**, not a locked 40-Lakh bank balance. Keep a recent AED 15K–30K (~NRS 6.0–12.0L) parent statement ready if requested.',
      studentFit: {
        academicsAndGap:
          '+2 **50%–60%+**; Bachelor’s **55%–60%+**. **Very gap-friendly** (long gaps accepted smoothly).',
        englishOrWaiver:
          'IELTS **5.5–6.5** OR **MOI waiver / internal university placement test** at many Dubai campuses.',
        bankAccountAndSponsor:
          '**NO large locked bank show**—just tuition/visa deposit + recent AED 15K–30K (~NRS 6.0–12.0L) statement if asked.',
        spouseRule:
          '**Single-student Entry Permit** initially (family sponsorship later via work salary/Golden Visa).',
        topRefusalTrap:
          'Enrolling in a KHDA-only branch campus lacking **federal Commission for Academic Accreditation (CAA)** → Nepal MoEST **blocks NOC**!',
        borderlineBackup:
          'Best fast-track option (1.5–3 mos) when **bank balance is low, IELTS is pending, or student has long gap**.',
      },
      redFlags: [
        'Applying to a free-zone branch campus in Dubai that only has Knowledge and Human Development Authority (KHDA) approval and lacks federal **Commission for Academic Accreditation (CAA)** accreditation (Nepal Ministry of Education, Science and Technology / MoEST refuses No Objection Certificate / NOC without CAA).',
        'Skipping Nepal Ministry of Foreign Affairs (MOFA) + United Arab Emirates (UAE) Embassy attestation prior to arrival (needed for UAE degree equivalency).',
        'Overestimating part-time wages vs high Dubai housing costs without family backing.',
      ],
      interviewQuestions: [
        {
          question:
            'Is this Dubai campus federally Commission for Academic Accreditation (CAA)-accredited so Nepal Ministry of Education (MoEST) will issue a No Objection Certificate (NOC)?',
          tip: 'Always verify the campus directly on MoEST’s CAA list—KHDA-only campuses cannot get a Nepal NOC for bank tuition transfers.',
        },
        {
          question:
            'Have you budgeted Dubai accommodation and Emirates ID (EID) / medical fees beyond the tuition deposit?',
          tip: 'Factor AED 1,500–2,800/month (~NRS 60K–1.12L/month) shared housing + food plus AED 2,500–4,200 EID/medical/insurance.',
        },
        {
          question:
            'Are you using the United Arab Emirates (UAE) campus as a degree base or planning an inter-campus transfer later?',
          tip: 'Confirm credit-transfer rules in writing if the student plans to transfer from a Dubai branch campus to UK/Australia in Year 2.',
        },
      ],
      faqs: [
        {
          question: 'Why did my friend’s United Arab Emirates (UAE) No Objection Certificate (NOC) get rejected even though their Dubai university is famous?',
          answer:
            'Many international branch campuses in Dubai free zones are licensed by the Knowledge and Human Development Authority (KHDA) but do not hold federal Commission for Academic Accreditation (CAA) accreditation. Nepal’s Ministry of Education, Science and Technology (MoEST) strictly requires CAA accreditation for an NOC.',
        },
        {
          question: 'Can I study in Dubai without International English Language Testing System (IELTS)?',
          answer:
            'Yes, many United Arab Emirates (UAE) universities accept a Medium of Instruction (MOI) letter from your +2/Bachelor’s school or offer an internal online English placement test.',
        },
        {
          question: 'Do I have to show Nepalese Rupees (NRS) 30–40 Lakh in a bank account for Dubai?',
          answer:
            'No. Unlike Australia, Canada, or the United Kingdom (UK), United Arab Emirates (UAE) university-sponsored student visas normally require paying your tuition deposit plus a refundable visa deposit rather than locking large bank balances.',
        },
      ],
    },
    checklist: [
      {
        id: 'ae-1',
        category: 'Government',
        stage: 'offer',
        label: 'Verify Federal Commission for Academic Accreditation (CAA) Status',
        detail: 'Mandatory for Nepal Ministry of Education (MoEST) No Objection Certificate (NOC) approval',
      },
      {
        id: 'ae-2',
        category: 'Academic',
        stage: 'offer',
        label: 'National Examinations Board (NEB) +2 / Bachelor Transcripts + English Waiver / IELTS',
        detail: 'Check internal test waiver or International English Language Testing System (IELTS) requirement',
      },
      {
        id: 'ae-3',
        category: 'Government',
        stage: 'visa',
        label: 'Nepal Ministry of Foreign Affairs (MOFA) & United Arab Emirates (UAE) Embassy / VFS Global Attestation',
        detail: 'Attest final certificates before departure',
        requiresNotarization: true,
      },
      {
        id: 'ae-4',
        category: 'Financial',
        stage: 'visa',
        label: 'Tuition Deposit + Refundable Visa Security Deposit',
        detail: 'Keep UAE Dirham (AED) 15K–30K (~NRS 6.0–12.0L) recent statement ready',
      },
      {
        id: 'ae-5',
        category: 'Government',
        stage: 'visa',
        label: 'Ministry of Education (MoEST) No Objection Certificate (NOC) & University Entry Permit',
        detail: 'Complete Medical & Emirates ID (EID) after landing',
      },
    ],
    calculator: {
      currency: 'AED',
      livingFloorSingle: 24000,
    },
  },
  {
    id: 'uk',
    index: '11',
    navName: 'United Kingdom (UK)',
    title: 'United Kingdom',
    visaPathway: 'UK Student Visa',
    regionLabel: 'Europe',
    lastVerified: 'Dec 2026',
    snapshot: [
      {
        label: 'Maintenance (9 Mos)',
        value: '£1,570 / £1,203 (~NRS 2.97L / 2.27L)',
        note: 'British Pounds (GBP): 9 mos London £14,130 (~NRS 26.7L) / Outside £10,827 (~NRS 20.5L); eff. 30 Nov 2026',
        targetTab: '2',
      },
      {
        label: 'Visa Fee + IHS',
        value: '£558 (~NRS 1.05L) + £776/yr',
        note: 'Visa ~NRS 1,05,500 + Student Immigration Health Surcharge (IHS) £776/yr (~NRS 1.47L/yr)',
        targetTab: '5',
      },
      {
        label: 'Nepal No Objection Certificate (NOC)',
        value: 'Required (NRS 2,000)',
        note: 'Nepalese Rupees (NRS) + mandatory 28-day consecutive bank hold',
        targetTab: '3',
      },
      {
        label: 'Core Anchor Docs',
        value: 'CAS & IOM TB Test',
        note: 'Confirmation of Acceptance for Studies + International Organization for Migration Tuberculosis (TB) Test',
        targetTab: '3',
      },
    ],
    quickAnswer: {
      cashBeforeFlyingNRS: 'NRS 13 – 24 Lakh (Actual Spend)',
      cashBreakdown: [
        'English Test (International English Language Testing System / IELTS for UK Visas and Immigration / UKVI or Pearson Test of English / PTE) + Nepal docs, No Objection Certificate (NOC) & International Organization for Migration (IOM) Tuberculosis (TB) test: ~Nepalese Rupees (NRS) 55,000–70,000',
        'Tuition Deposit (to get Confirmation of Acceptance for Studies / CAS): typically British Pounds (£) 3,000–8,000 (~NRS 5.7–15.1 Lakh)',
        'United Kingdom (UK) Student Visa (£558 / ~NRS 1,05,500) + Upfront Student IHS at £776/yr (£1,164 / ~NRS 2.20L for 1-yr Master’s; £2,716 / ~NRS 5.13L for 3-yr Bachelor’s)',
        'One-way flight + landing pocket money: ~NRS 1.8–2.6 Lakh',
      ],
      bankBalanceShowNRS: 'NRS 35 – 50+ Lakh (28-Day Hold — NOT Spent)',
      bankShowRule:
        'Must hold 9 months living (£10,827 / ~NRS 20.5L outside London or £14,130 / ~NRS 26.7L in London) PLUS unpaid 1st-year CAS tuition continuously for 28 consecutive days in your or parents’ bank (or education loan).',
      totalTimeline: '3 – 5 months from Offer Letter to flying',
    },
    notarizationDocs: [
      'Birth Certificate / Ward Relationship Certificate (*Nata Pramanit*) (certified English translation + Notary if not already in English)',
      'Nepali Citizenship & Sponsor Tax/Income Records (certified/notarized English translation if issued in Nepali)',
      'Signed Parental Consent Letter (when using parents’ 28-day bank funds; notarized if requested by university)',
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** National Examinations Board (NEB) +2 / Grade 12 (commonly 60%–65%+) for Bachelor's or International Foundation Year; recognized Bachelor's degree (commonly 55%–60%+) for Master's.",
        '**English proficiency:** Secure English Language Test (SELT) — such as International English Language Testing System (IELTS) for UK Visas and Immigration (UKVI) or Pearson Test of English (PTE) Academic UKVI — meeting UKVI and university thresholds, or an accepted university English assessment / Medium of Instruction (MOI) waiver where permitted.',
        "**Required academic records:** Secondary Education Examination (SEE) and +2 transcripts, provisional, character, and migration certificates; Bachelor's transcript, provisional/degree, character, and migration certificates (for Master's).",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**Maintenance (living cost) funds (effective 30 November 2026):** Must show **British Pounds (GBP / £) 1,570/month** (~Nepalese Rupees / NRS 2.97 Lakh/month) for courses in London (up to 9 months = **£14,130**, ~NRS 26.7 Lakh) or **£1,203/month** (~NRS 2.27 Lakh/month) for courses outside London (up to 9 months = **£10,827**, ~NRS 20.5 Lakh), **plus** any remaining unpaid first-year tuition fees shown on your Confirmation of Acceptance for Studies (CAS).',
        '**28-day rule:** The full required amount must be held continuously for at least **28 consecutive days**, ending no more than **31 days** before the online visa application date, in an approved bank account (your own or a parent’s).',
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Confirmation of Acceptance for Studies (CAS):** Unique CAS reference number issued by your licensed United Kingdom (UK) Student sponsor university after you meet offer and deposit conditions.',
        "**Nepal civil, Tuberculosis (TB) & No Objection Certificate (NOC) records:** Valid Nepali passport, **TB Test Certificate** from an International Organization for Migration (IOM)-approved clinic in Kathmandu (valid 6 months), Birth/Relationship Certificate (*Nata Pramanit*, if relying on parents' bank funds), and Nepal Ministry of Education, Science and Technology (MoEST) **No Objection Certificate (NOC)**.",
      ],
    },
    section4: {
      title: '4. Documents That Need to Be Prepared',
      items: [
        '**Personal statement & academic docs:** Statement of Purpose (SOP) / Personal Statement, Curriculum Vitae (CV), and Letters of Recommendation (LORs) required for admission and Confirmation of Acceptance for Studies (CAS).',
        "**Parental consent (if using parents' funds):** Signed letter from parent(s) confirming relationship and permission to use the funds for your United Kingdom (UK) studies, along with evidence of the relationship.",
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Complete your English test (Secure English Language Test / SELT or accepted waiver) and apply to a licensed United Kingdom (UK) Student sponsor institution.',
        'Complete university pre-Confirmation of Acceptance for Studies (pre-CAS) credibility/interview checks and pay tuition deposit to receive your **Confirmation of Acceptance for Studies (CAS)**.',
        'Hold required funds for **28 consecutive days** and complete your **International Organization for Migration (IOM) Tuberculosis (TB) test** in Kathmandu.',
        'Obtain Nepal **No Objection Certificate (NOC)** (`noc.moest.gov.np`).',
        'Submit online application on United Kingdom Government Portal (`GOV.UK`) and pay the **Visa Application Fee** and **Immigration Health Surcharge (IHS)** upfront.',
        'Attend your appointment at **Visa Facilitation Services (VFS Global) Kathmandu** for biometrics and document submission/scanning, then await visa decision.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'United Kingdom (UK) Student Visa fee: **British Pounds (GBP / £) 558** (~Nepalese Rupees / NRS 1,05,500).',
        '**Immigration Health Surcharge (IHS):** **British Pounds (£) 776/year** (~NRS 1.47 Lakh/year) — the discounted GOV.UK Student & Dependant rate (charged in 6-month blocks of £388; £1,164 / ~NRS 2.20L for a typical 12-mo Master’s, £2,716 / ~NRS 5.13L for a 3-yr Bachelor’s).',
        'Nepal No Objection Certificate (NOC) fee: **Nepalese Rupees (NRS) 2,000**.',
        'International Organization for Migration (IOM) Tuberculosis (TB) test & Visa Facilitation Services (VFS Global) charges: roughly **Nepalese Rupees (NRS) 10,000–20,000+** combined.',
        'Tuition: varies by university and course (typically British Pounds / £12,000–25,000+/year, ~NRS 22.7–47.3+ Lakh/year).',
      ],
    },
    counselling: {
      intakes: ['September (Main)', 'January (Major)', 'May (Selected private/postgraduate providers)'],
      intakeCutoffs:
        'Apply by **Mar–Jun** for Sep intake · **Aug–Oct** for Jan intake (leave 6+ weeks before start for 28-day bank hold + pre-CAS interview).',
      leadTimeMonths: 'Start 4–6 months ahead (watch 28-day bank hold timing)',
      processingTime:
        '3 weeks standard UK Visas and Immigration (UKVI) turnaround (priority 5 days available)',
      partTimeWork:
        '**Up to 20 hrs/week** during term time (degree level); **full-time** during official university vacations.',
      partTimeReality:
        'Reality check: 20 hrs/week covers food and shared rent (especially outside London)—students should NOT rely on part-time wages to pay Master’s/Bachelor’s tuition installments.',
      postStudyWork:
        '**18 months Graduate Route** for Bachelor’s/Master’s applications submitted **on or after 1 January 2027** (2 years if applied on or before 31 Dec 2026); **3 years for PhD** graduates (unchanged).',
      dependentPolicy:
        '**NO for Undergraduate & Taught Master’s.** Dependents are allowed **ONLY for Research Master’s (MRes) / Doctor of Philosophy (PhD)** or government-sponsored scholars.',
      gapPolicy:
        '**Very gap-friendly (5–8+ yrs for Master’s)** with clean CV/work letters; pre-CAS credibility interview tests course knowledge heavily.',
      languageSummary:
        'International English Language Testing System (IELTS) for UK Visas and Immigration (UKVI) 6.0–6.5 or Medium of Instruction (MOI) waiver at select universities (with credibility check).',
      bankRuleSummary:
        'Strict 28-day continuous hold (closing ≤ 31 days prior to visa) in own or parent account.',
      sponsorIncomeRule:
        '**Strict Account Holder Rule:** Only the **student’s own bank account** or **parents’ / legal guardian’s account** is valid for the 28-day hold—**uncle, aunt, or sibling accounts are automatically refused** by UKVI. Attach Birth/Ward *Nata Pramanit* + signed Parental Consent Letter if using parents’ account.',
      studentFit: {
        academicsAndGap:
          '+2 **60%–65%+** (or Foundation); Bachelor’s **55%–60%+**. **Very gap-friendly** (5–8+ yrs with work CV).',
        englishOrWaiver:
          'IELTS UKVI **6.0–6.5** or PTE UKVI—OR **MOI waiver / internal test** at select UK universities.',
        bankAccountAndSponsor:
          '**OWN or PARENT ONLY (No uncle/sibling):** **28-day untouched hold** (~NRS 32–45L total) or **Education Loan**.',
        spouseRule:
          '**NO for Bachelor’s or Taught Master’s** — ONLY **Research Postgraduate (MRes/PhD)** allowed.',
        topRefusalTrap:
          'Closing balance dipping even **NRS 1** during the 28-day hold, using an uncle/sibling’s account, or failing the pre-CAS interview.',
        borderlineBackup:
          'If student wants to bring **spouse on Taught Master’s** → pivot immediately to **Australia** or **Finland**.',
      },
      redFlags: [
        'Dipping even Nepalese Rupees (NRS) 1 below the required maintenance + unpaid Confirmation of Acceptance for Studies (CAS) tuition during the 28-day hold window.',
        'Relying on a relative’s (uncle/aunt/sibling) bank account — UK Visas and Immigration (UKVI) accepts only the student’s or parent’s/legal guardian’s account.',
        'Failing the pre-Confirmation of Acceptance for Studies (pre-CAS) university credibility interview due to weak knowledge of modules and United Kingdom (UK) living costs.',
        'Promising dependent visas to taught Master’s applicants (ineligible under current UK Visas and Immigration / UKVI rules).',
      ],
      interviewQuestions: [
        {
          question:
            'Why did you choose this United Kingdom (UK) university over other UK universities offering a similar course?',
          tip: 'Compare 2–3 UK universities by modules, campus city living cost, accreditation, and placement support—never answer "lower fees" alone.',
        },
        {
          question:
            'Can you name at least 3–4 core modules in your degree and explain how they fit your career plan?',
          tip: 'Make the student memorize exact module titles from the university webpage and tie each one to a target job in Nepal.',
        },
        {
          question:
            'What is the exact maintenance requirement outside vs inside London and how long must it stay in your bank?',
          tip: 'Quote **£1,203/mo (£10,827 / ~NRS 20.5L)** outside London vs **£1,570/mo (£14,130 / ~NRS 26.7L)** in London (eff. 30 Nov 2026) held **28 consecutive days**.',
        },
      ],
      faqs: [
        {
          question:
            'How much money and time does it take to go to the United Kingdom (UK)? ("UK jana kati lagcha?")',
          answer:
            'There are two separate numbers to explain clearly: (1) Actual Cash Spent Before Flying is roughly Nepalese Rupees (NRS) 13–24 Lakh (English test & Nepal Tuberculosis / TB test ~NRS 60K + university tuition deposit £3,000–£8,000 / ~NRS 5.7–15.1L + visa fee £558 / ~NRS 1.05L + upfront Student IHS at £776/yr: ~NRS 2.20L for 1-yr Master’s or ~NRS 5.13L for 3-yr Bachelor’s + flight ~NRS 2L). (2) Bank Balance Show Amount (not spent, just held for 28 consecutive days) is roughly NRS 35–50+ Lakh to cover 9 months living (£10,827–£14,130) plus the remaining unpaid 1st-year tuition. Total timeline from Offer Letter to flying is 3–5 months.',
        },
        {
          question: 'Can I use my uncle’s, aunt’s, or sibling’s bank account for the United Kingdom (UK) 28-day rule?',
          answer:
            'No. UK Visas and Immigration (UKVI) strictly accepts funds held only in your own name, your parent’s name (with birth/relationship proof + consent letter), or your legal guardian’s name.',
        },
        {
          question: 'Can I take my spouse on a 1-year taught Master’s in the United Kingdom (UK)?',
          answer:
            'No. Under current UK Visas and Immigration (UKVI) rules, only Research-based Postgraduate (Master of Research / MRes or Doctor of Philosophy / PhD) students or government-funded scholars can bring dependents.',
        },
        {
          question: 'What happens if my bank balance drops for even one day during the 28 days?',
          answer:
            'Your visa will be refused automatically if the closing balance on any single day during the 28-day window falls below (Maintenance + Unpaid Confirmation of Acceptance for Studies / CAS Tuition). The 28-day clock must restart from zero.',
        },
        {
          question: 'How much is the Immigration Health Surcharge (IHS) for a 1-year Master’s?',
          answer:
            'Student visa applicants qualify for the discounted **£776/year** GOV.UK rate (charged in 6-month blocks of £388). A 12-month Master’s normally grants ~16–17 months total visa stay (including wrap-up months), so IHS totals **£1,164** (~Nepalese Rupees / NRS 2.20 Lakh) paid upfront online.',
        },
      ],
    },
    checklist: [
      {
        id: 'uk-1',
        category: 'Academic',
        stage: 'offer',
        label: 'Transcripts, Character & Migration + UK Visas and Immigration (UKVI) Secure English Language Test (SELT) / Medium of Instruction (MOI)',
        detail: 'Pass pre-Confirmation of Acceptance for Studies (CAS) credibility interview',
        requiresNotarization: true,
      },
      {
        id: 'uk-2',
        category: 'Financial',
        stage: 'visa',
        label: '28-Day Continuous Bank Balance (Own or Parent)',
        detail: 'British Pounds (£) 14,130 (~NRS 26.7L) London / £10,827 (~NRS 20.5L) Outside + unpaid CAS tuition',
        expiryNote: 'Hold 28d · ≤31d before apply',
      },
      {
        id: 'uk-3',
        category: 'Prepared',
        stage: 'visa',
        label: 'Parental Consent Letter + Birth/Relationship Certificate',
        detail: 'Mandatory if funds are in parent’s account (translate & notarize if Nepali)',
        requiresNotarization: true,
      },
      {
        id: 'uk-4',
        category: 'Government',
        stage: 'visa',
        label: 'Confirmation of Acceptance for Studies (CAS)',
        detail: 'Issued after tuition deposit',
      },
      {
        id: 'uk-5',
        category: 'Government',
        stage: 'visa',
        label: 'International Organization for Migration (IOM) Kathmandu Tuberculosis (TB) Test Certificate',
        detail: '6-month validity; book early during peak intakes',
        expiryNote: 'Valid 6 mos',
      },
      {
        id: 'uk-6',
        category: 'Government',
        stage: 'visa',
        label: 'Ministry of Education (MoEST) No Objection Certificate (NOC), GOV.UK Immigration Health Surcharge (IHS) + Visa & Visa Facilitation Services (VFS Global)',
        detail: 'Visa British Pounds (£) 558 (~NRS 1.05L) + Student IHS £776/yr (~NRS 1.47L/yr) upfront',
      },
    ],
    calculator: {
      currency: 'GBP',
      livingFloorSingle: 10827,
    },
  },
  {
    id: 'usa',
    index: '12',
    navName: 'United States of America (USA)',
    title: 'United States of America',
    visaPathway: 'F-1 Student Visa',
    regionLabel: 'North America',
    lastVerified: 'Dec 2026',
    snapshot: [
      {
        label: '1-Year Liquid Proof',
        value: 'Form I-20 (~NRS 51.8–81.4L+)',
        note: 'US Dollars (USD) 35,000–55,000+ (~Nepalese Rupees / NRS 51.8–81.4 Lakh+) pre-aid',
        targetTab: '2',
      },
      {
        label: 'SEVIS + MRV Fees',
        value: 'USD 350 + 185 (~NRS 79.2K)',
        note: 'Student and Exchange Visitor Information System (SEVIS I-901 ~NRS 51,800) + Machine Readable Visa (MRV ~NRS 27,400)',
        targetTab: '5',
      },
      {
        label: 'Nepal No Objection Certificate (NOC)',
        value: 'Required (NRS 2,000)',
        note: 'Ministry of Education (MoEST) · Nepalese Rupees (NRS) for remittance/travel',
        targetTab: '3',
      },
      {
        label: 'Core Anchor Docs',
        value: 'Form I-20 & DS-160',
        note: 'Student and Exchange Visitor Program (SEVP) school + Online Nonimmigrant Visa Form',
        targetTab: '4',
      },
    ],
    quickAnswer: {
      cashBeforeFlyingNRS: 'NRS 2.5 – 4.8 Lakh Pre-Visa (Tuition Paid After Visa)',
      cashBreakdown: [
        'English & Admissions Tests (International English Language Testing System / IELTS, Test of English as a Foreign Language / TOEFL, Duolingo English Test / DET + Scholastic Assessment Test / SAT or Graduate Record Examinations / GRE) + university application fees: ~Nepalese Rupees (NRS) 60,000–1,20,000',
        'Student and Exchange Visitor Information System (SEVIS I-901: US Dollars / USD 350 / ~NRS 51,800) + Machine Readable Visa (MRV: USD 185 / ~NRS 27,400) + Ministry of Education (MoEST) No Objection Certificate (NOC: NRS 2,000)',
        'Upfront tuition before visa interview: NRS 0 (tuition is paid only AFTER F-1 Student Visa approval)',
        'After Visa Approval: Flight (~NRS 1.8–2.5 Lakh) + 1st-semester tuition/housing as billed (~NRS 9–22+ Lakh depending on scholarships)',
      ],
      bankBalanceShowNRS: 'NRS 51.8 – 81.4+ Lakh (Net Form I-20 Deficit)',
      bankShowRule:
        'Show liquid bank balance, scholarship letters, or sanctioned education loan covering 1-year net Form I-20 cost—you do NOT spend this before the visa interview.',
      totalTimeline: '6 – 9 months (apply early for Fall scholarships & Kathmandu interview slots)',
    },
    notarizationDocs: [
      'Nepali Citizenship Certificate & Ward Relationship (*Nata Pramanit*) (certified English translation + Notary Public stamp)',
      'Academic Transcripts & Certificates (notarized/sealed copies when submitting to United States / US universities or World Education Services / WES)',
      'Sponsor Financial Affidavit of Support & Tax/Income Proofs (notarized translation if issued in Nepali)',
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** National Examinations Board (NEB) +2 / Grade 12 (commonly Grade Point Average / GPA 2.5–3.0+) for Bachelor's; 4-year Bachelor's degree (16 years of education; commonly GPA 2.75–3.0+) for Master's.",
        '**Admissions & English tests:** International English Language Testing System (IELTS), Test of English as a Foreign Language (TOEFL iBT), Pearson Test of English (PTE) Academic, or Duolingo English Test (DET) — plus Scholastic Assessment Test (SAT) / American College Testing (ACT) or Graduate Record Examinations (GRE) / Graduate Management Admission Test (GMAT) where required or helpful for scholarships.',
        "**Required academic records:** Secondary Education Examination (SEE) and +2 transcripts, provisional, character, and migration certificates; Bachelor's transcript, provisional/degree, character, and migration certificates (for Master's).",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**1-year total cost proof:** Must demonstrate liquid funds covering at least the **first-year tuition, living expenses, and insurance** listed on your **Certificate of Eligibility for Nonimmigrant Student Status (Form I-20)** (commonly US Dollars / USD 35,000–55,000+, ~Nepalese Rupees / NRS 47.6–74.8 Lakh+ unless reduced by scholarships/assistantships), plus a credible plan for subsequent years.',
        '**Accepted proof:** Official bank balance certificate and statements, scholarship/assistantship award letters, education loan sanction/disbursement letters, and sponsor income/tax/asset records.',
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Certificate of Eligibility for Nonimmigrant Student Status (Form I-20):** Issued by a Student and Exchange Visitor Program (SEVP)-certified United States (US) school after admission and financial verification (must be signed and match your passport details).',
        '**Nepal civil & No Objection Certificate (NOC) records:** Valid Nepali passport (generally 6+ months beyond intended stay), Citizenship Certificate, Ward Relationship Certificate (*Nata Pramanit*), Annual Income Verification, Tax Clearance Certificate (*Kar Chuktani*), and Nepal Ministry of Education, Science and Technology (MoEST) **No Objection Certificate (NOC)** (typically obtained once ready to remit/travel).',
      ],
    },
    section4: {
      title: '4. Documents That Need to Be Prepared',
      items: [
        '**Visa & admission forms:** Completed **Online Nonimmigrant Visa Application (Form DS-160)** (including all social media accounts/handles used over the past 5 years), Statement of Purpose (SOP) / essays, Curriculum Vitae (CV), Letters of Recommendation (LORs), and school Financial Affidavit of Support.',
        '**Fee receipts:** **Student and Exchange Visitor Information System (SEVIS) Form I-901** payment receipt and **Machine Readable Visa (MRV)** fee payment receipt / interview appointment confirmation.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Take required tests and apply to Student and Exchange Visitor Program (SEVP)-certified United States (US) institutions.',
        'Receive admission, submit financial documents, and get **Certificate of Eligibility for Nonimmigrant Student Status (Form I-20)**.',
        'Pay the **Student and Exchange Visitor Information System (SEVIS) Form I-901 fee** online (`FMJfee.com`) or via an authorized Nepali bank.',
        'Complete **Online Nonimmigrant Visa Application (Form DS-160)**, pay the **Machine Readable Visa (MRV) fee**, and schedule your **F-1 Student Visa interview at the U.S. Embassy in Kathmandu**.',
        'Attend the in-person interview with Form I-20, fee receipts, and academic/financial documents; obtain Nepal **No Objection Certificate (NOC)** (`noc.moest.gov.np`) for tuition transfer/travel.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        '**Student and Exchange Visitor Information System (SEVIS) Form I-901 fee:** **US Dollars (USD) 350** (~Nepalese Rupees / NRS 51,800).',
        '**Machine Readable Visa (MRV) application fee:** **US Dollars (USD) 185** (~Nepalese Rupees / NRS 27,400). Core government total: **USD 535** (~NRS 79,200).',
        '**Note on Visa Integrity Fee:** Applies only to selected nonimmigrant categories when enacted—standard **F-1 student visa** applicants currently pay only SEVIS I-901 + MRV unless otherwise notified by travel.state.gov.',
        'Nepal No Objection Certificate (NOC) fee: **Nepalese Rupees (NRS) 2,000**.',
        'Tuition: varies widely by university and scholarships/aid (typically USD 15,000–45,000+/year, ~NRS 22.2–66.6+ Lakh/year before scholarships).',
      ],
    },
    counselling: {
      intakes: ['August (Fall – Main & Best Scholarships)', 'January (Spring – Major)', 'May (Summer – Limited)'],
      intakeCutoffs:
        'Apply by **Oct–Jan** for Fall (best merit scholarships!) · **Jul–Sep** for Spring (book Kathmandu F-1 interview slots early).',
      leadTimeMonths:
        'Start 8–10 months ahead for Fall scholarships + United States (U.S.) Embassy interview slots',
      processingTime: 'Instant decision at U.S. Embassy Kathmandu interview (3–5 days passport pickup)',
      partTimeWork:
        '**Up to 20 hrs/week on-campus ONLY** during semester; off-campus strictly only via authorized CPT / OPT.',
      partTimeReality:
        'Reality check: On-campus jobs (library/dining/assistantship) pay pocket money/food—never assume off-campus work (illegal under F-1 and risks immediate deportation).',
      postStudyWork:
        '**12 months OPT** + **24-month STEM OPT extension (36 months total)** for Science, Technology, Engineering, and Mathematics (STEM) degrees.',
      dependentPolicy:
        '**F-2 Dependent Visa allowed** for spouse & minor children with added Form I-20 living proof, **but F-2 spouses CANNOT work** in the US.',
      gapPolicy:
        '**Academically flexible** if SAT/GRE/IELTS & scholarships are strong, but consular officers question unexplained gaps closely during the 2-minute Kathmandu interview.',
      languageSummary:
        'International English Language Testing System (IELTS) 6.0–6.5 / Test of English as a Foreign Language (TOEFL iBT) / Pearson Test of English (PTE) / Duolingo English Test (DET) widely accepted; SAT/GRE boosts scholarships.',
      bankRuleSummary:
        'Liquid 1-year Certificate of Eligibility (Form I-20) net deficit (after scholarships) — no tuition deposit needed before visa.',
      sponsorIncomeRule:
        '**Accepted sponsors:** Parents (strongest), siblings, or close relatives; **scholarship + assistantship** reduces the net Form I-20 amount and boosts approval odds dramatically. Consular officers judge **sponsor’s ongoing annual income** to pay Years 2–4, not just a single bank balance certificate.',
      studentFit: {
        academicsAndGap:
          '+2 **GPA 2.5–3.0+**; Master’s **4-yr Bachelor’s** (16 yrs, GPA 2.75+). Flexible gap with strong SAT/GRE.',
        englishOrWaiver:
          'IELTS **6.0–6.5** / TOEFL / PTE / **Duolingo (DET)** accepted. SAT/GRE unlocks major scholarships.',
        bankAccountAndSponsor:
          '**NO tuition paid pre-visa!** Show **1-yr net Form I-20** in bank/loan/scholarship (~NRS 47.6–74.8L pre-aid).',
        spouseRule:
          '**F-2 Spouse allowed**, **but spouse CANNOT work** in the United States.',
        topRefusalTrap:
          'Applying to expensive non-scholarship colleges on stretched sponsor income → Section **214(b) refusal** in 90-second interview.',
        borderlineBackup:
          'If 3-year Nepal Bachelor’s (Bachelor of Business Studies / BBS or Bachelor of Science / BSc) → verify **World Education Services (WES)** evaluation or pivot to **United Kingdom (UK) / Australia**.',
      },
      redFlags: [
        'Applying with zero scholarships to high-fee private/community colleges while showing stretched sponsor income (triggers Section 214(b) nonimmigrant-intent refusal).',
        'Memorized robotic answers during the 90-second U.S. Embassy interview instead of natural, specific academic reasoning.',
        'Inaccurate Online Nonimmigrant Visa Application (Form DS-160) disclosures (missing 5-year social media handles, prior refusals, or United States / US relatives).',
        '3-year Bachelor’s degree holders applying to United States (US) Master’s programs that strictly mandate 16 years of education without a World Education Services (WES) evaluation.',
      ],
      interviewQuestions: [
        {
          question:
            'Why this specific United States (US) university, and how many universities did you apply to / get admitted to?',
          tip: 'Answer naturally in 2–3 crisp sentences naming 3–4 universities applied, merit scholarship received, and specific labs/professors.',
        },
        {
          question:
            'What is your exact net cost on Certificate of Eligibility (Form I-20) after scholarship, and who pays the remaining amount?',
          tip: 'State the exact Form I-20 USD total minus scholarship and connect it cleanly to parents’ annual NRS income/savings/loan.',
        },
        {
          question:
            'What will you do in Nepal immediately after completing your degree (Section 214(b) home-ties check)?',
          tip: 'Give a concrete Nepali career goal (specific sector/company/family business)—never imply settling in the US.',
        },
        {
          question:
            'Why did you choose this major and what specific classes or professors attracted you?',
          tip: 'Never give a memorized coaching-center script; speak plainly about 2 favorite subjects and real projects.',
        },
      ],
      faqs: [
        {
          question: 'Do I have to pay tuition fees to the United States (US) university before my visa interview?',
          answer:
            'Usually no! Unlike Australia, Canada, or the United Kingdom (UK), most United States (US) universities issue Certificate of Eligibility (Form I-20) without an upfront full-semester tuition deposit—you pay tuition only after receiving your F-1 Student Visa.',
        },
        {
          question: 'Can I apply for a United States (US) Master’s after a 3-year Bachelor’s degree in Nepal (like Bachelor of Business Studies / BBS or Bachelor of Science / BSc)?',
          answer:
            'Many United States (US) universities strictly require 16 years of education (4-year Bachelor’s), while select universities accept 3-year degrees with a World Education Services (WES) course-by-course evaluation or a bridge year.',
        },
        {
          question: 'Can my F-2 dependent spouse work in the United States of America (USA)?',
          answer:
            'No. F-2 dependent spouses are strictly prohibited from working in the United States (US) and can only enroll in part-time recreational/vocational study.',
        },
        {
          question: 'What is Science, Technology, Engineering, and Mathematics (STEM) Optional Practical Training (OPT)?',
          answer:
            'Graduates in Science, Technology, Engineering, and Mathematics (STEM)-designated United States (US) degrees receive 12 months of standard Optional Practical Training (OPT) plus a 24-month extension—allowing up to 36 months of full-time US work experience.',
        },
      ],
    },
    checklist: [
      {
        id: 'us-1',
        category: 'Academic',
        stage: 'offer',
        label: 'Transcripts + International English Language Testing System (IELTS) / Test of English as a Foreign Language (TOEFL) / Duolingo (DET) + SAT / GRE',
        detail: 'Check 16-year education rule; notarize/seal copies for university or WES',
        requiresNotarization: true,
      },
      {
        id: 'us-2',
        category: 'Prepared',
        stage: 'offer',
        label: 'Essays / Statement of Purpose (SOP), Curriculum Vitae (CV), Letters of Recommendation (LORs) & Financial Affidavit',
        detail: 'Target merit scholarships early for Fall; notarize Sponsor Financial Affidavit',
        requiresNotarization: true,
      },
      {
        id: 'us-3',
        category: 'Government',
        stage: 'visa',
        label: 'Signed Form I-20 from Student and Exchange Visitor Program (SEVP) University',
        detail: 'Verify spelling, dates & funding figures on Certificate of Eligibility (Form I-20)',
      },
      {
        id: 'us-4',
        category: 'Financial',
        stage: 'visa',
        label: 'Bank Balance, Loan & Sponsor Tax/Income Pack',
        detail: 'Must cover 1-year net Certificate of Eligibility (Form I-20) amount (~NRS 47.6–74.8L+ pre-aid)',
        expiryNote: 'Fresh for interview',
      },
      {
        id: 'us-5',
        category: 'Prepared',
        stage: 'visa',
        label: 'Form DS-160 Confirmation, Student and Exchange Visitor Information System (SEVIS I-901) & Machine Readable Visa (MRV) Receipt',
        detail: 'SEVIS USD 350 (~NRS 51,800) + MRV USD 185 (~NRS 27,400); include 5-year social media handles',
      },
      {
        id: 'us-6',
        category: 'Government',
        stage: 'visa',
        label: 'Kathmandu Embassy Interview Prep & Ministry of Education (MoEST) No Objection Certificate (NOC)',
        detail: 'Obtain NOC (NRS 2,000) before tuition remittance/travel',
      },
    ],
    calculator: {
      currency: 'USD',
      livingFloorSingle: 16000,
    },
  },
];
