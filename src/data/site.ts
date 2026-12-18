import { profile } from './profile';
import { basePath } from '../utils/base';

export const site = {
  name: profile.name,
  firstName: 'Sascha',
  lastName: 'Lewandowski',
  monogram: 'S/L',
  role: profile.headline,
  credential: 'IT-Security Officer (TÜV)',
  location: profile.location,
  address: '8804 Au ZH, Switzerland',
  email: 'sle-page@it-lew.de',
  url: `${(import.meta.env.SITE ?? 'https://lewandos.me').replace(/\/$/, '')}${basePath}`.replace(/\/$/, ''),
  title: 'The Provable Cloud — Sascha Lewandowski',
  description:
    'Cloud architecture for regulated enterprises: sovereignty, neutral criteria, verifiable evidence, and open governance. By Sascha Lewandowski, cloud architect and technical lead in Au ZH, Switzerland.',
  tagline: 'Cloud systems, built to hold.',
  heroLabel: 'Cloud architect and technical lead · Zurich area',
  heroCopy:
    'I design and run cloud platforms for regulated enterprises. I’m also the founder of WOMBAT, the open framework for sovereign, secure, audit-ready infrastructure.',
  heroProof: ['Founder of WOMBAT', 'Cloud Native Rockstar', 'TÜV-certified IT-Security Officer', '12 years in infrastructure'],
  stats: [
    { value: 12, suffix: '+', label: 'years in infrastructure' },
    { value: profile.yearsPublicCloud, suffix: '+', label: 'years in public cloud' },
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
  experience: profile.roles,
  certifications: profile.credentials,
  award: profile.awards[0],
  talks: [
    {
      title: 'Next-Gen Security: Cloud Native Firewalls richtig implementieren',
      venue: 'Cloud Native Conference',
    },
    {
      title: 'Event-driven Cloud Native Architecture — Wenn Container die Lösung sind',
      venue: 'Cloud Native Conference',
    },
    {
      title: 'Keep Calm, AI Isn’t Taking Your Job – Warum Automatisierung ≠ KI ist und Menschen unersetzlich bleiben',
      venue: 'CCX Cloud Computing Conference 2026',
      url: 'https://www.ccxconference.de/2026-speaker-lewandowski-sascha',
      note: 'AI accelerates repetitive work; architecture, governance and responsibility stay human.',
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
        'Cloud cost work recognised with the Cloud Native Rockstar award. Measured as full month before vs after, selected cost fields.',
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
  languages: profile.languages,
  conferences: profile.conferences,
  recommendations: profile.recommendations,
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
