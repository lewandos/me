export const wombat = {
  name: 'WOMBAT',
  formerName: 'WAF++',
  role: 'Founder & maintainer',
  url: 'https://wombat-gov.dev',
  visionUrl: 'https://wombat-gov.dev/vision/',
  aboutUrl: 'https://wombat-gov.dev/about/',
  docsUrl: 'https://wombat-gov.dev/docs/',
  quickstartUrl: 'https://wombat-gov.dev/wombatpass/',
  githubUrl: 'https://github.com/waf2p/framework',
  orgUrl: 'https://github.com/waf2p/',
  communityUrl: 'https://wombat-gov.dev/governance-community/',
  profileUrl: 'https://wombat-gov.dev/staff_members/sascha/',
  tagline: 'Cloud governance that starts with proof.',
  statement: 'The neutral layer between provider frameworks.',
  description:
    'WOMBAT is an open, cloud-agnostic framework that makes infrastructure sovereign, secure, and audit-ready by design — with 100+ controls across 8 pillars.',
  quote: 'Traceability instead of gut feeling. Criteria instead of buzzwords.',
  problem:
    'For years, cloud architecture reviews meant lock-in to one vendor, fake compliance checklists, or consultants with slide decks. WOMBAT starts from a clean slate: a vendor-neutral framework, a static CLI that reads your code, and proof anyone can verify.',
  stats: [
    { value: '8', label: 'pillars' },
    { value: '100+', label: 'controls' },
    { value: '50+', label: 'compliance frameworks' },
    { value: '15+', label: 'countries & regions' },
  ],
  pillars: [
    {
      name: 'Security',
      text: 'Protect workloads against threats, misconfiguration, and unauthorised access.',
    },
    {
      name: 'Cost Optimization',
      text: 'Make spend, waste, and optimization potential visible across teams.',
    },
    {
      name: 'Performance Efficiency',
      text: 'Right-size workloads and keep them fast at scale.',
    },
    {
      name: 'Reliability',
      text: 'Build systems that recover gracefully and serve users consistently.',
    },
    {
      name: 'Operational Excellence',
      text: 'Run infrastructure with repeatable, auditable operations.',
    },
    {
      name: 'Sustainability',
      text: 'Measure and reduce the environmental footprint of cloud workloads.',
    },
    {
      name: 'Sovereign',
      text: 'Retain control of data, workloads, and infrastructure decisions.',
      highlight: true,
    },
    {
      name: 'Agentic',
      text: 'AI-assisted architecture reviews and policy-aware autonomous agents.',
      highlight: true,
    },
  ],
  steps: [
    {
      label: 'Write',
      title: 'Write Terraform',
      text: 'Build infrastructure as code the way you already do. WOMBAT stays out of your workflow until you run it.',
    },
    {
      label: 'Run',
      title: 'Run WOMBATpass',
      text: 'A static scan reads every resource against 100+ controls. No credentials, no cloud API calls.',
    },
    {
      label: 'Prove',
      title: 'Ship proof',
      text: 'Export an auditor-ready PDF, or lock the run into a hash-verified evidence package anyone can verify.',
    },
  ],
  principles: [
    {
      title: 'Vendor-neutral & open',
      text: 'No product lock-in. Decisions are principle-based.',
    },
    {
      title: 'Traceable',
      text: 'Criteria, evidence, and trade-offs are documented and reproducible.',
    },
    {
      title: 'Practical',
      text: 'Built from operations, projects, and audits.',
    },
    {
      title: 'Transparent governance',
      text: 'Public discussions, clear roles, and transparent decisions.',
    },
  ],
  maintainers: ['Artem Lajko', 'Sebastian Meyer', 'Tim Urlaub'],
  images: {
    mark: '/images/wombat/mark.webp',
    dashboard: '/images/wombat/dashboard.webp',
    scanner: '/images/wombat/scanner.webp',
    evidence: '/images/wombat/evidence.webp',
    regions: '/images/wombat/regions.webp',
    run: '/images/wombat/run.webp',
  },
};
