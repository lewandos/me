export type WorkStudy = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  stack: string[];
  summary: string;
  short: string;
  employer: string;
  scope: string;
  team?: string;
  context?: string;
  note?: string;
  resultNote?: string;
  result: string;
  image: string;
  imageAlt: string;
  bodyImage: string;
  bodyImageAlt: string;
  diagram: { nodes: { title: string; text: string }[]; flow: string };
  brief: string;
  approach: string[];
  outcome: string[];
  quote?: { text: string; name: string; role: string };
  next: string;
};

export const work: WorkStudy[] = [
  {
    slug: 'aws-landing-zone',
    title: 'Ten accounts, one baseline',
    metaTitle: 'Multi-account AWS landing zone, FLOWFACT',
    metaDescription: 'Ten AWS accounts on one baseline in under three months.',
    subtitle:
      'A repeatable, secure AWS baseline for a SaaS platform that had been growing one account at a time.',
    category: 'Cloud architecture',
    year: '2017 — 2019',
    role: 'Cloud engineer',
    employer: 'FLOWFACT',
    stack: ['AWS', 'CloudFormation', 'IAM', 'Transit Gateway'],
    summary:
      'A multi-account AWS landing zone built so the next product team could move without inventing its own security model.',
    short:
      'FLOWFACT’s AWS accounts had grown one decision at a time. I built a multi-account setup with one coded baseline, so a new team could start with security, networking and logging already in place. It took under three months for ten accounts.',
    scope:
      'Multi-account AWS landing zone: identity, networking, logging and guardrails in one coded baseline.',
    note: 'Employed at FLOWFACT since 2016. The cloud role and this case study cover 2017–2019.',
    result: '10 accounts · 1 baseline · under 3 months',
    image: '/images/place/au-from-felsenegg.webp',
    imageAlt: 'Lake Zurich and the Au peninsula seen from the Felsenegg ridge',
    bodyImage: '/images/place/au-lake.webp',
    bodyImageAlt: 'The village of Au on the shore of Lake Zurich',
    diagram: {
      nodes: [
        { title: 'Accounts', text: 'one baseline, many teams' },
        { title: 'Guardrails', text: 'secure by default' },
        { title: 'Network', text: 'ready for hybrid' },
      ],
      flow: 'The same baseline, every time.',
    },
    brief:
      'FLOWFACT’s AWS footprint had grown the way most footprints grow: one account, one decision, and one exception at a time. The next product team needed a baseline that was secure by default and repeatable. Another snowflake would have been easy. It would also have been the wrong answer.',
    approach: [
      'Defined a multi-account structure with clear boundaries between environments, teams, and shared services.',
      'Codified the baseline in CloudFormation: identity, networking, logging, and the guardrails that keep a new account from becoming an incident.',
      'Built the path for hybrid connectivity early, so the platform could reach the existing estate without opening it up.',
      'Made the security review part of the build, not a gate at the end.',
    ],
    outcome: [
      'A landing zone that made the next accounts repeatable instead of bespoke.',
      'The FLOWFACT AWS environment built from scratch in under three months.',
      'A foundation for the multi-account and hybrid work that followed.',
    ],
    next: 'hybrid-cloud',
  },
  {
    slug: 'hybrid-cloud',
    title: 'Hybrid without the hand-waving',
    metaTitle: 'Hybrid AWS and Azure network path, SMS digital',
    metaDescription: 'A tested, documented path between AWS and Azure.',
    subtitle:
      'Approved connectivity between providers, tested and documented, so each workload could use the cloud that fit it.',
    category: 'Hybrid & network',
    year: '2019 — 2023',
    role: 'Senior cloud engineer',
    employer: 'SMS digital',
    stack: ['AWS', 'Azure', 'Transit Gateway', 'Terraform', 'CI/CD'],
    summary:
      'A tested and documented hybrid path between cloud providers and the estate, with security approved rather than assumed.',
    short:
      'The group ran workloads on several cloud providers, and the network between them needed formal approval. I designed and tested the connection between AWS and Azure with the network team, documented it, and automated the repeatable parts.',
    scope:
      'AWS and Azure hybrid connectivity with one tested path via Transit Gateway, security architecture, Terraform and CI/CD.',
    team: 'Technical lead, team of four',
    resultNote:
      'Measured as the full monthly spend in the affected cost fields before the change, compared with the full month after the change.',
    result: '75% cost savings · 1 tested path',
    image: '/images/place/au-lake.webp',
    imageAlt: 'The village of Au on the shore of Lake Zurich',
    bodyImage: '/images/place/au-from-felsenegg.webp',
    bodyImageAlt: 'Lake Zurich and the Alps seen from the Felsenegg ridge',
    diagram: {
      nodes: [
        { title: 'AWS', text: 'workload platform' },
        { title: 'Transit Gateway', text: 'approved path' },
        { title: 'Azure', text: 'workload platform' },
      ],
      flow: 'One tested path, documented for the next workload.',
    },
    brief:
      'The group’s estates spanned providers. Teams wanted the best service for each workload, but the network and security story had to be approved, not assumed. “Hybrid” is easy to put on a slide. The work is in the routing, the boundaries, and the documentation.',
    approach: [
      'Designed the connectivity and security architecture around the workloads that actually had to cross the boundary.',
      'Implemented the Transit Gateway work with the network team, testing each step rather than declaring victory at the diagram.',
      'Documented the path so the next workload did not need to rediscover it.',
      'Automated the repeatable parts with Terraform and CI/CD, and kept the exceptions visible.',
    ],
    outcome: [
      'A tested, documented path between providers that teams could actually use.',
      'Up to 75% savings in selected cost fields, recognised with the Cloud Native Rockstar award at the Cloud Native Conference.',
      'A repeatable model for the next workload, instead of another one-off connection.',
    ],
    quote: {
      text:
        'It was a great meeting today with an active session between Madhu from Noodle and Sascha from SMS to get the Transit Gateway implementation done and tested. I would take this opportunity to thank and appreciate the level of granularity and steps followed in getting this done.',
      name: 'Raghavendra Kulkarni',
      role: 'Director Cloud Operations',
    },
    next: 'azure-platform',
  },
  {
    slug: 'azure-platform',
    title: 'A regulated Azure estate',
    metaTitle: 'Regulated Azure platform, LGT Capital Partners',
    metaDescription: 'An Azure platform for a regulated financial environment, built for audit and handover.',
    subtitle:
      'An Azure platform for a financial firm, designed to be audited, operated, and handed over.',
    category: 'Regulated platform',
    year: '2023 — present',
    role: 'Associate Director | Cloud Architect',
    employer: 'LGT Capital Partners',
    stack: ['Azure', 'Infrastructure as code', 'CI/CD', 'Security'],
    summary:
      'Azure architecture and platform management in a regulated environment, with controls and automation built for handover.',
    short:
      'LGT needed an Azure platform that auditors could review and other teams could run without me. I designed the platform boundaries, the security controls and the automation.',
    scope:
      'Azure landing-zone patterns, platform security controls and automation for the application teams on the platform.',
    team: 'Technical lead, team of four',
    context: 'Regulated financial environment',
    note: 'Details are limited to what my employer allows me to share.',
    result: 'Audit-ready · built for handover',
    image: '/media/fog-loop-poster.jpg',
    imageAlt: 'Morning fog drifting over a lake',
    bodyImage: '/images/place/au-from-felsenegg.webp',
    bodyImageAlt: 'Lake Zurich and the Au peninsula seen from the Felsenegg ridge',
    diagram: {
      nodes: [
        { title: 'Landing zone', text: 'clear place to build' },
        { title: 'Controls', text: 'explicit and auditable' },
        { title: 'Automation', text: 'repeatable by the team' },
      ],
      flow: 'Designed for handover from the first commit.',
    },
    brief:
      'In a regulated financial environment, a platform is only successful if the controls are understandable, the automation is repeatable, and another engineer can operate it without the original architect in the room. The brief is not “move to Azure”. It is “build something that holds”.',
    approach: [
      'Set the platform boundaries and landing-zone patterns so teams had a clear place to build.',
      'Made security controls explicit: what is enforced by the platform, what is checked, and what a team owns.',
      'Automated the repeatable work and documented the exceptions, so the estate could be operated by more than its author.',
      'Stayed close to the teams using the platform, because architecture that is not used is only a diagram.',
    ],
    outcome: [
      'An Azure estate that the team can operate and extend, not just the architect.',
      'Controls that can be explained to an auditor without a translation layer.',
      'A platform designed for handover from the first commit.',
    ],
    next: 'aws-landing-zone',
  },
];

export function getWork(slug: string) {
  return work.find((study) => study.slug === slug);
}
