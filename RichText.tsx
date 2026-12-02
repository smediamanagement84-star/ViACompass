import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

const KNOWN_ACRONYM_EXPANSION_RE =
  /(\b(?:International English Language Testing System|Pearson Test of English|Test of English as a Foreign Language|Duolingo English Test|Scholastic Assessment Test|American College Testing|Graduate Record Examinations|Graduate Management Admission Test|Ministry of Education, Science and Technology|Ministry of Education|No Objection Certificate|Ministry of Foreign Affairs|National Examinations Board|Secondary Education Examination|School Leaving Certificate|Curriculum Development Centre|Certificate of Eligibility for Nonimmigrant Student Status|Online Nonimmigrant Visa Application|Student and Exchange Visitor Information System|Student and Exchange Visitor Program|Confirmation of Acceptance for Studies|Confirmation of Enrolment|Overseas Student Health Cover|Overseas Student Health Cover \/ OSHC|UK Visas and Immigration|Secure English Language Test|Immigration Health Surcharge|International Organization for Migration|Visa Facilitation Services|Guaranteed Investment Certificate|Designated Learning Institution|Provincial\/Territorial Attestation Letter|Post-Graduation Work Permit|Spouse Open Work Permit|Immigration, Refugees and Citizenship Canada|Police Clearance Certificate|Letter of Explanation|Letter of Acceptance|European Credit Transfer and Accumulation System|Danish Agency for International Recruitment and Integration|Finnish Immigration Service|Korea Visa Application Center|Commission for Academic Accreditation|Knowledge and Human Development Authority|General Directorate of Residency and Foreigners Affairs|Ministry of Human Resources and Emiratisation|Indian Council for Cultural Relations|University Grants Commission|All India Council for Technical Education|National Medical Commission|Nepal Medical Council|Nepal Engineering Council|National Eligibility cum Entrance Test|World Education Services|Optional Practical Training|Curricular Practical Training|Science, Technology, Engineering, and Mathematics|Japanese-Language Proficiency Test|Japan Foundation Test for Basic Japanese|Japan Foundation Test|Nihongo Achievement Test|Immigration Services Agency of Japan|Test of Proficiency in Korean|Medium of Instruction|Department of Home Affairs|Genuine Student|Statement of Purpose|Letters? of Recommendation|Chartered Accountant|Grade Point Average|Post-Study Work|Nepalese Rupees|Australian Dollars|Canadian Dollars|Danish Krone|Japanese Yen|US Dollars|United Arab Emirates Dirham|UAE Dirham|British Pounds|United Kingdom|United States of America|United States|Bachelor of Medicine, Bachelor of Surgery|Bachelor of Dental Surgery|Emirates ID|Tuberculosis|Euro)\s+\([A-Za-z0-9/£&.\- ]{2,20}\))/g;

function renderWithAcronymContrast(segment: string, keyPrefix: string): React.ReactNode {
  const parts = segment.split(KNOWN_ACRONYM_EXPANSION_RE);
  if (parts.length === 1) return segment;

  return parts.map((part, idx) => {
    const match = part.match(/^(.+?)\s+(\([A-Za-z0-9/£&.\- ]{2,20}\))$/);
    if (match && KNOWN_ACRONYM_EXPANSION_RE.test(part)) {
      KNOWN_ACRONYM_EXPANSION_RE.lastIndex = 0;
      return (
        <React.Fragment key={`${keyPrefix}-${idx}`}>
          <span className="text-[#64748B] dark:text-[#94A3B8] text-[0.92em] font-normal">
            {match[1]}
          </span>{' '}
          <span className="font-medium text-[#0F172A] dark:text-[#F8FAFC]">
            {match[2]}
          </span>
        </React.Fragment>
      );
    }
    KNOWN_ACRONYM_EXPANSION_RE.lastIndex = 0;
    return <React.Fragment key={`${keyPrefix}-${idx}`}>{part}</React.Fragment>;
  });
}

/**
 * Safely renders inline **bold**, *italic*, `code`, and visually de-emphasized
 * long acronym expansions without HTML injection.
 */
export const RichText: React.FC<RichTextProps> = ({ text, className }) => {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (token.startsWith('**') && token.endsWith('**')) {
          return (
            <strong
              key={idx}
              className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
            >
              {renderWithAcronymContrast(token.slice(2, -2), `b-${idx}`)}
            </strong>
          );
        }
        if (token.startsWith('*') && token.endsWith('*')) {
          return (
            <em key={idx} className="italic">
              {token.slice(1, -1)}
            </em>
          );
        }
        if (token.startsWith('`') && token.endsWith('`')) {
          return (
            <code
              key={idx}
              className="font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-[#F1F5F9] dark:bg-[#1E293B] text-[#1D4ED8] dark:text-[#60A5FA]"
            >
              {token.slice(1, -1)}
            </code>
          );
        }
        return (
          <React.Fragment key={idx}>
            {renderWithAcronymContrast(token, `t-${idx}`)}
          </React.Fragment>
        );
      })}
    </span>
  );
};
