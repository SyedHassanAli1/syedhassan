/**
 * Experience section content.
 * Source: LinkedIn (linkedin.com/in/syedhassanali01). Job titles match LinkedIn exactly,
 * because recruiters cross-check. Dates are 'YYYY-MM'; leave `end` out for a current role.
 * The internship (Interns Pakistan, 2020) is intentionally left off the portfolio.
 */
export interface RoleStep {
  title: string;
  start: string;
  end?: string;
}

export interface ExperienceEntry {
  company: string;
  title?: string; // single-title roles
  steps?: readonly RoleStep[]; // promotions within one company, newest first
  employment?: string; // e.g. Contract
  start: string;
  end?: string;
  location: string;
  summary?: string; // omit for a compact one-line entry
  domains?: readonly string[];
}

export interface OrganisationGroup {
  label: string;
  names: readonly string[];
}

export const experience = {
  summary: ['5+ years in product design & front-end development', 'UAE & Qatar', 'Government & enterprise platforms'],

  entries: [
    {
      company: 'ADRES',
      title: 'Experience Design Analyst',
      employment: 'Contract',
      start: '2026-02',
      location: 'Dubai · Remote',
      summary:
        'Designing enterprise real-estate platforms: turning complex business requirements into clear journeys, flows and high-fidelity interfaces, and maintaining reusable design-system components.',
      domains: ['Enterprise platforms', 'Real estate', 'Design systems'],
    },
    {
      company: 'Conecore PDC',
      title: 'Front-End Developer & UI/UX Designer',
      start: '2025-11',
      end: '2025-12',
      location: 'Dubai · On-site',
    },
    {
      company: 'Microvision IT Solutions',
      steps: [
        { title: 'Senior UI/UX & Front-End Developer', start: '2024-08', end: '2025-10' },
        { title: 'UI/UX & Product Designer', start: '2023-07', end: '2024-08' },
        { title: 'UI/UX Designer', start: '2022-07', end: '2023-07' },
      ],
      start: '2022-07',
      end: '2025-10',
      location: 'Dubai · On-site',
      summary:
        'Designed and built front-ends for government platforms across the UAE and Qatar, from legacy portal redesigns to complex service forms, extending government design systems into reusable, accessible components. Promoted twice on performance.',
      domains: ['Government services', 'Judicial systems', 'CMS platforms', 'Design systems'],
    },
    {
      company: 'Hashtag Marketing',
      title: 'Web Designer & Developer',
      start: '2021-02',
      end: '2022-06',
      location: 'Karachi · Remote',
      summary:
        'Designed and built responsive marketing websites for client brands, from layout and UI to front-end implementation.',
      domains: ['Web design', 'Front-end'],
    },
  ] satisfies ExperienceEntry[],

  organisations: [
    {
      label: 'UAE public sector',
      names: [
        'Ministry of Finance',
        'Dubai Now',
        'Awqaf Dubai',
        'IACAD',
        'Mohammed Bin Rashid School of Government',
        'UAE Football Association',
      ],
    },
    {
      label: 'Qatar public sector',
      names: ['Ministry of Labour', 'Supreme Judiciary Council'],
    },
    {
      label: 'Enterprise & real estate',
      names: ['DARI', 'ADREC', 'ThinkProp'],
    },
  ] satisfies OrganisationGroup[],
};
