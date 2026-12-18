export type Role = {
  from: string;
  to: string;
  company: string;
  companyUrl: string;
  companyDescription: string;
  role: string;
  detail: string;
  logoKey: string;
  country: string;
  countryName: string;
  stack: string[];
  highlights: string[];
  scope?: string;
  caseSlug?: string;
};

export type Credential = {
  title: string;
  detail: string;
  issuer: string;
  date: string | null;
  country: string;
  countryName: string;
};

export const profile = {
  name: 'Sascha Lewandowski',
  headline: 'Cloud architect and technical lead',
  location: 'Au ZH, Switzerland',
  yearsInfrastructure: 12,
  yearsPublicCloud: 9,
  publicCloudSince: '2017-02',
  currentTitle: 'Associate Director | Cloud Architect',

  links: {
    email: 'sle-page@it-lew.de',
    linkedin: 'https://ch.linkedin.com/in/sascha-lewandowski',
    github: 'https://github.com/lewandos',
    gitlab: 'https://git.it-lew.de/sle',
    xing: 'https://xing.com/profile/Sascha_Lewandowski2',
    cvPdf: '/downloads/sascha-lewandowski-cv.pdf',
    cvPdfDe: '/downloads/sascha-lewandowski-lebenslauf.pdf',
    introductionPdfDe: '/downloads/sascha-lewandowski-vorstellung.pdf',
    wombatSite: 'https://wombat-gov.dev/',
    wombatRepo: 'https://github.com/waf2p/wafpass-core',
  },

  roles: [
    {
      from: 'Pre-2013',
      to: '',
      company: 'Dresen',
      companyUrl: 'https://dresen.de/',
      companyDescription:
        'Family-owned, multi-brand car dealership group based in Neuss, with 20+ locations across North Rhine-Westphalia.',
      role: 'System administrator',
      detail:
        'Built the company’s first private cloud for 20+ car dealerships and its head office.',
      logoKey: 'dresen',
      country: 'DE',
      countryName: 'Germany',
      stack: ['Private cloud', 'Document sharing'],
      highlights: [
        'Built the first private cloud for 20+ car dealerships and the head office.',
        'Presented the shared document platform for the IHK.',
      ],
    },
    {
      from: '2013',
      to: '2016',
      company: 'reuter.de',
      companyUrl: 'https://www.reuter.de/',
      companyDescription:
        'Family-owned German online retailer for bathrooms, lighting, and furniture, based in Mönchengladbach.',
      role: 'System administrator',
      detail:
        'Windows and Linux systems, in-house IT and web servers. Responsible for monitoring the server estate.',
      logoKey: 'reuter',
      country: 'DE',
      countryName: 'Germany',
      stack: ['Windows', 'Linux', 'Monitoring'],
      highlights: [
        'Ran the in-house IT and web server estate.',
        'Owned system and server monitoring across the estate.',
      ],
    },
    {
      from: '2016',
      to: '2019',
      company: 'FLOWFACT',
      companyUrl: 'https://www.flowfact.de/',
      companyDescription:
        'Real-estate CRM and broker software; part of Scout24 during this period.',
      role: 'Linux administrator, cloud engineer',
      detail:
        'Linux administration from 2016. From February 2017, ran the AWS infrastructure behind the SaaS platform and built its multi-account landing zone.',
      scope:
        'Multi-account AWS landing zone: 10 accounts on one baseline in under three months.',
      logoKey: 'flowfact',
      country: 'DE',
      countryName: 'Germany',
      stack: ['AWS', 'CloudFormation', 'IAM', 'Linux', 'MSSQL'],
      highlights: [
        'Ran the AWS infrastructure behind the SaaS platform.',
      ],
      caseSlug: 'aws-landing-zone',
    },
    {
      from: '2019',
      to: '2023',
      company: 'SMS digital',
      companyUrl: 'https://www.sms-group.com/company/our-brands/sms-digital',
      companyDescription:
        'Digital subsidiary of SMS group for the steel and metals industry. Now part of SMS group’s lifecycle services.',
      role: 'Senior cloud engineer',
      detail:
        'Hybrid AWS and Azure architecture, security architecture, DevOps automation. Technical lead of a team of four.',
      scope:
        'Technical lead, team of four. AWS and Azure hybrid connectivity with one tested path via Transit Gateway, security architecture, Terraform and CI/CD.',
      logoKey: 'sms',
      country: 'DE',
      countryName: 'Germany',
      stack: ['AWS', 'Azure', 'Transit Gateway', 'Terraform', 'CI/CD'],
      highlights: [
        'Cloud Native Rockstar award for hybrid-cloud cost work.',
      ],
      caseSlug: 'hybrid-cloud',
    },
    {
      from: '2023',
      to: 'Present',
      company: 'LGT Capital Partners',
      companyUrl: 'https://www.lgtcp.com/',
      companyDescription:
        'Global specialist in alternative investing and part of LGT Group, the Liechtenstein bank owned by the Princely Family.',
      role: 'Associate Director | Cloud Architect',
      detail:
        'Azure platform architecture for a regulated financial environment. Technical lead of a team of four.',
      scope:
        'Technical lead, team of four. Azure landing-zone patterns, platform security controls and automation for the application teams on the platform.',
      logoKey: 'lgt',
      country: 'CH',
      countryName: 'Switzerland',
      stack: ['Azure', 'Infrastructure as code', 'CI/CD', 'Security'],
      highlights: [
        'Controls explicit, automation repeatable, and the platform built for handover.',
      ],
      caseSlug: 'azure-platform',
    },],

  credentials: [
    {
      title: 'IT-Security Officer (TÜV)',
      detail:
        'Certified by TÜV Rheinland on 9 May 2019. Held for two three-year terms, 2019–2025; not renewed after moving to Switzerland.',
      issuer: 'TÜV Rheinland',
      date: '9 May 2019',
      country: 'DE',
      countryName: 'Germany',
    },
    {
      title: 'LCCI Business English',
      detail: 'Business English examination, passed with distinction.',
      issuer: 'London Chamber of Commerce and Industry',
      date: null,
      country: 'GB',
      countryName: 'United Kingdom',
    },
    {
      title: 'Puppet certified',
      detail: 'Infrastructure as code with Puppet.',
      issuer: 'Puppet',
      date: null,
      country: 'US',
      countryName: 'United States',
    },
  ],

  languages: [
    { name: 'German', level: 'Native' },
    { name: 'English', level: 'Professional, LCCI certified' },
  ],

  recommendations: [
    {
      name: 'Mihai Anton',
      role: 'IT Manager',
      relation: 'Worked in the same team',
      date: 'June 2023',
      quote:
        'Working together with Sascha had to be one of the best work collaborations so far in my career. He is extremely skilled, focused, results oriented and able to simplify very difficult technical problems into simple and efficient solutions.',
    },
    {
      name: 'Deepthi Magaji',
      role: 'Cloud Platform Engineer',
      relation: 'Senior to Deepthi, not a direct manager',
      date: 'June 2023',
      quote:
        'Sascha consistently demonstrated outstanding mentorship skills, remarkable breadth of knowledge and an impressive ability to navigate complex cloud technologies. He has a unique talent for translating complex concepts into understandable terms, which has significantly contributed to my professional growth.',
    },
    {
      name: 'Tiago Fortunato Lino',
      role: 'Senior Cloud Architect, Platform Engineering',
      relation: 'Worked together at different companies',
      date: 'January 2023',
      quote:
        'Sascha is one of the best people I had the pleasure of working with. Deeply knowledgeable in the Cloud, SRE and Security space, keen to spend a great amount of time helping out, troubleshooting and making things work the best way possible.',
    },
  ],

  conferences: [
    {
      name: 'Cloud Native Conference 2025',
      displayDate: '28 May 2025',
      date: '2025-05-28',
      location: 'Frankfurt, Germany',
      status: 'past',
      url: 'https://www.cloudnativeconference.de/',
    },
    {
      name: 'Cloud Native Conference 2026',
      displayDate: '13 May 2026',
      date: '2026-05-13',
      location: 'Frankfurt, Germany',
      status: 'past',
      url: 'https://www.cloudnativeconference.de/',
    },
    {
      name: 'Cloud Computing Conference (CCX) 2026',
      displayDate: '29 September 2026',
      date: '2026-09-29',
      location: 'Heidelberg, Germany',
      status: 'past',
      url: 'https://www.ccxconference.de/2026-speaker-lewandowski-sascha',
    },
    {
      name: 'Cloud Native Conference 2027',
      displayDate: '14–15 June 2027',
      date: '2027-06-14',
      location: 'Cologne, Germany',
      status: 'upcoming',
      url: 'https://www.cloudnativeconference.de/',
    },
  ],

  awards: [
    {
      title: 'Cloud Native Rockstar',
      detail:
        'Awarded at the Cloud Native Conference for cloud cost work in a hybrid AWS and Azure estate.',
      issuer: 'Cloud Native Conference',
      date: null,
      country: 'DE',
      countryName: 'Germany',
    },
  ],
} as const;
