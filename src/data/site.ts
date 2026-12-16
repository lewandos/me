export const site = {
  name: 'Sascha Lewandowski',
  firstName: 'Sascha',
  lastName: 'Lewandowski',
  monogram: 'S/L',
  role: 'Cloud architect',
  credential: 'IT-Security Officer (TÜV)',
  location: 'Au ZH, Switzerland',
  address: '8804 Au ZH, Switzerland',
  email: 'sle-page@it-lew.de',
  url: `${(import.meta.env.SITE ?? 'https://www.lewandos.me').replace(/\/$/, '')}${import.meta.env.BASE_URL ?? '/'}`.replace(/\/$/, ''),
  title: 'The Provable Cloud — Sascha Lewandowski',
  description:
    'Independent cloud architecture for regulated enterprises: sovereignty, neutral criteria, verifiable evidence, and open governance. By Sascha Lewandowski, cloud architect in Au ZH, Switzerland.',
  tagline: 'Cloud systems, built to hold.',
  heroLabel: 'Cloud architect · founder · Au ZH',
  heroCopy:
    'I design and run cloud platforms for regulated enterprises. I’m also the founder of WOMBAT, the open framework for sovereign, secure, audit-ready infrastructure.',
  heroProof: ['Founder of WOMBAT', 'Cloud Native Rockstar', 'TÜV-certified IT-Security Officer', '12 years in infrastructure'],
  availability: 'Open to select architecture and advisory conversations.',
  stats: [
    { value: 12, suffix: '+', label: 'years in infrastructure' },
    { value: 8, suffix: '+', label: 'years in public cloud' },
    { value: 75, suffix: '%', label: 'savings in selected cost fields' },
    { value: 3, suffix: '', label: 'platforms: AWS, Azure, hybrid' },
  ],
  capabilities: [
    {
      title: 'Cloud architecture',
      text: 'Landing zones, account structures, and platform boundaries that make the next decision easier.',
      span: 'wide',
    },
    {
      title: 'Security & compliance',
      text: 'TÜV-certified security work that survives an audit, not a checklist that survives a slide.',
      span: 'normal',
    },
    {
      title: 'Automation & IaC',
      text: 'Terraform, CloudFormation, CI/CD. The second environment should not be built by hand.',
      span: 'normal',
    },
    {
      title: 'Hybrid & multi-cloud',
      text: 'Approved connectivity and clear boundaries between AWS, Azure, and the estate.',
      span: 'normal',
    },
    {
      title: 'Migration & modernisation',
      text: 'Move with a plan, not a lift-and-shift reflex. Keep what earns its place.',
      span: 'normal',
    },
    {
      title: 'Technical leadership',
      text: 'Architecture reviews, mentoring, and the uncomfortable conversations that keep a platform honest.',
      span: 'wide',
    },
  ],
  principles: [
    {
      title: 'Constraints first',
      text: 'The best architecture starts with what cannot move: regulation, latency, budget, people.',
    },
    {
      title: 'Make the safe path easy',
      text: 'Guardrails belong in the platform, not in a wiki nobody reads at 2am.',
    },
    {
      title: 'Automate the second time',
      text: 'The first environment can be manual. The second one is a product.',
    },
    {
      title: 'Leave a system that runs',
      text: 'Handover is part of the design, not a document at the end.',
    },
  ],
  faqs: [
    {
      q: 'What is WOMBAT?',
      a: 'WOMBAT (formerly WAF++) is an open, cloud-agnostic framework for sovereign, secure, audit-ready cloud architecture. It maps 100+ controls across 8 pillars and ships as a static CLI with verifiable evidence. I am its founder and a maintainer. Read more at wombat-gov.dev.',
    },
    {
      q: 'What kind of cloud work do you take on?',
      a: 'Architecture and advisory work for AWS and Azure estates: landing zones, hybrid connectivity, security architecture, migrations, and the automation that keeps them repeatable.',
    },
    {
      q: 'Do you work with regulated companies?',
      a: 'Yes. Most of my work has been in regulated or security-sensitive environments, including financial services. I am a certified IT-Security Officer (TÜV Rheinland).',
    },
    {
      q: 'Are you available for freelance or contract work?',
      a: 'I am open to conversations about the right engagement. Send the context, the constraint, and the timeline, and I will tell you honestly whether I am the right fit.',
    },
    {
      q: 'Can you take over an existing AWS or Azure estate?',
      a: 'Yes. I start with an assessment of the boundaries, the controls, and the handover risk, then agree what to fix first. I am not interested in a rewrite for its own sake.',
    },
  ],
  socials: [
    { label: 'LinkedIn', url: 'https://ch.linkedin.com/in/sascha-lewandowski' },
    { label: 'GitHub', url: 'https://github.com/lewandos' },
    { label: 'GitLab', url: 'https://git.it-lew.de/sle' },
    { label: 'Xing', url: 'https://xing.com/profile/Sascha_Lewandowski2' },
  ],
  companies: ['Dresen', 'reuter.de', 'FLOWFACT', 'SMS digital', 'LGT Capital Partners'],
  companyLogos: [
    { name: 'Dresen', src: '/images/logos/dresen.png', key: 'dresen', country: 'DE', countryName: 'Germany', width: 362, height: 47 },
    { name: 'reuter.de', src: '/images/logos/reuter.png', key: 'reuter', country: 'DE', countryName: 'Germany', width: 1200, height: 372 },
    { name: 'FLOWFACT', src: '/images/logos/flowfact.png', key: 'flowfact', country: 'DE', countryName: 'Germany', width: 800, height: 126 },
    { name: 'SMS digital', src: '/images/logos/sms.png', key: 'sms', country: 'DE', countryName: 'Germany', width: 1499, height: 275 },
    { name: 'LGT Capital Partners', src: '/images/logos/lgt.png', key: 'lgt', country: 'CH', countryName: 'Switzerland', width: 1200, height: 84 },
  ],
  credentialLogos: [
    { name: 'TÜV Rheinland', src: '/images/logos/tuv.png', key: 'tuv', country: 'DE', countryName: 'Germany', width: 600, height: 200 },
    { name: 'LCCI Business English', src: '/images/logos/lcci.png', key: 'lcci', country: 'GB', countryName: 'United Kingdom', width: 473, height: 473 },
    { name: 'Puppet', src: '/images/logos/puppet.svg', key: 'puppet', country: 'US', countryName: 'United States', width: 1000, height: 433 },
    { name: 'Cloud Native Conference', src: '/images/logos/cloud-native-conference.webp', key: 'cn', country: 'DE', countryName: 'Germany', width: 1020, height: 419 },
  ],
  experience: [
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
        'Ran and maintained the AWS infrastructure behind FLOWFACT’s SaaS platform, plus Linux and Microsoft SQL Server administration.',
      logoKey: 'flowfact',
      country: 'DE',
      countryName: 'Germany',
      stack: ['AWS', 'CloudFormation', 'IAM', 'Linux', 'MSSQL'],
      highlights: [
        'Built a multi-account AWS landing zone: 10 accounts, one baseline, under three months.',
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
        'Digital subsidiary of SMS group, building IIoT and software solutions for the steel and metals industry.',
      role: 'Senior cloud engineer',
      detail:
        'Hybrid cloud architecture, security architecture (TÜV certified), and DevOps automation across CI/CD and continuous testing.',
      logoKey: 'sms',
      country: 'DE',
      countryName: 'Germany',
      stack: ['AWS', 'Azure', 'Transit Gateway', 'Terraform', 'CI/CD'],
      highlights: [
        'Designed and tested the hybrid path between AWS, Azure, and the estate; security approved, not assumed.',
        'Up to 75% savings in selected cost fields; Cloud Native Rockstar award.',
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
      role: 'Cloud architect, senior cloud engineer',
      detail:
        'Azure platform architecture and management for a regulated financial environment. Security, automation, and infrastructure as code.',
      logoKey: 'lgt',
      country: 'CH',
      countryName: 'Switzerland',
      stack: ['Azure', 'Infrastructure as code', 'CI/CD', 'Security'],
      highlights: [
        'Azure platform architecture for a regulated financial environment.',
        'Controls explicit, automation repeatable, and the platform built for handover.',
      ],
      caseSlug: 'azure-platform',
    },
  ],
  certifications: [
    {
      title: 'IT-Security Officer (TÜV)',
      detail: 'Certified by TÜV Rheinland on 9 May 2019.',
      country: 'DE',
      countryName: 'Germany',
    },
    {
      title: 'LCCI Business English',
      detail: 'Business English examination, passed with distinction.',
      country: 'GB',
      countryName: 'United Kingdom',
    },
    { title: 'Puppet certified', detail: 'Infrastructure as code with Puppet.', country: 'US', countryName: 'United States' },
  ],
  award: {
    title: 'Cloud Native Rockstar',
    detail:
      'Awarded at the Cloud Native Conference for the way we used cloud to save up to 75% in different cost fields.',
    country: 'DE',
    countryName: 'Germany',
  },
  talks: [
    {
      title: 'Next-Gen Security: Cloud Native Firewalls richtig implementieren',
      venue: 'Cloud Native Conference',
    },
    {
      title: 'Event-driven Cloud Native Architecture — Wenn Container die Lösung sind',
      venue: 'Cloud Native Conference',
    },
  ],
  articles: [
    {
      title: 'Software as subscription',
      outlet: 'SMS group',
      url: 'https://www.sms-group.com/en-it/insights/all-insights/software-as-subscription',
    },
    {
      title: 'Secure workloads with the cloud',
      outlet: 'SMS group techblog',
      url: 'https://techblog.sms-group.com/secure-workloads-with-the-cloud',
    },
    {
      title: 'Welches Teamarbeitstool taugt wofür?',
      outlet: 'Golem.de',
      url: 'https://www.golem.de/news/jira-trello-asana-zendesk-welches-teamarbeitstool-taugt-wofuer-1910-143591.html',
    },
  ],
  professionalProjects: [
    {
      title: 'AWS landing zone',
      detail:
        'A multi-account landing zone built to current AWS security guidance, ready for hybrid and multi-account workloads.',
    },
    {
      title: 'Flowfact migration',
      detail:
        'The FLOWFACT AWS landscape rebuilt with infrastructure as code and CloudFormation in under three months.',
    },
    {
      title: 'Private cloud',
      detail:
        'A private cloud sharing internal documents between more than 20 car dealerships and the head office, presented for the IHK.',
    },
    {
      title: 'Hybrid cloud',
      detail:
        'Approved connectivity between different cloud providers, so each workload could use the service that fit it best.',
    },
    {
      title: 'Transit gateway',
      detail:
        'Cross-company transit gateway implementation, tested and documented step by step with the network team.',
    },
    {
      title: 'Cost optimisation',
      detail:
        'Cloud cost work recognised with the Cloud Native Rockstar award, with savings up to 75% in several fields.',
    },
  ],
  personalProjects: [
    {
      title: 'HUAWEI.Blog and app',
      detail:
        'Enterprise blog, server support, and a native Android app published on Google Play with more than 50,000 downloads.',
    },
    { title: 'AbiWillich.de', detail: 'A-level study support platform.' },
    {
      title: 'DJK VFL Willich and Niersia 1919 Neersen',
      detail: 'Websites for two local football clubs.',
    },
    { title: 'Honor.News', detail: 'Blog, server support, and programming.' },
  ],
  languages: [
    { name: 'German', level: 'Native' },
    { name: 'English', level: 'Professional, LCCI certified' },
  ],
  testimonials: [
    {
      quote:
        'You showed the best of FLOWFACT and demonstrated why culture beats strategy!',
      name: 'Daniel Kim',
      role: 'CTO',
    },
    {
      quote:
        'It was a great meeting today with an active session between Madhu from Noodle and Sascha from SMS to get the Transit Gateway implementation done and tested. I would take this opportunity to thank and appreciate the level of granularity and steps followed in getting this done by Sascha and Madhu.',
      name: 'Raghavendra Kulkarni',
      role: 'Director Cloud Operations',
    },
  ],
  credits: [
    {
      title: 'Felsenegg — Zürichsee — Halbinsel Au',
      author: 'Roland zh',
      licence: 'CC BY-SA 3.0',
      url: 'https://commons.wikimedia.org/wiki/File:Felsenegg_-_Z%C3%BCrichsee_-_Halbinsel_Au_IMG_3239.JPG',
    },
    {
      title: 'Au ZH — Zürichsee',
      author: 'Roland zh',
      licence: 'CC BY-SA 3.0',
      url: 'https://commons.wikimedia.org/wiki/File:Au_ZH_-_Z%C3%BCrichsee_IMG_3826.JPG',
    },
    {
      title: 'Au 1673',
      author: 'Hans Erhard Escher',
      licence: 'Public domain',
      url: 'https://commons.wikimedia.org/wiki/File:Au_1673.jpg',
    },
    {
      title: 'Atlas international des nuages, plate 02',
      author: 'Hugo Hildebrandsson',
      licence: 'Public domain',
      url: 'https://commons.wikimedia.org/wiki/File:Atlas-international-des-nuages-1896_02.jpg',
    },
    {
      title: 'Meteorology: types of cloud formations',
      author: 'J. W. Lowry',
      licence: 'CC BY 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Meteorology;_types_of_cloud_formations,_and_a_waterspout_(bo_Wellcome_V0025129ER.jpg',
    },
    {
      title: 'Morning Fog on Lake (video)',
      author: 'Alabama Extension',
      licence: 'CC0',
      url: 'https://commons.wikimedia.org/wiki/File:Morning_Fog_on_Lake_BRoll_10s.webm',
    },
  ],
};
