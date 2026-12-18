export const vision = {
  kicker: 'Cloud architect and technical lead · Zurich area',
  title: 'The Provable Cloud.',
  subtitle:
    'I design and run cloud platforms for regulated companies, on AWS, Azure and hybrid setups. After 12 years in infrastructure, I work as technical lead for a team of four on an Azure platform in financial services.',
  short:
    'A cloud design is easier to trust when the reasons behind it can be traced and checked. This page explains how I use neutral criteria and automated evidence for that, and how it shapes the way I lead technical work.',
  balance:
    'Provider frameworks and compliance checklists are useful starting points, and most teams should begin with them. My concern is narrower: a design can pass every item and still fail in production, so the checks need to run against the real code and configuration.',
  leadership:
    'Every architecture decision that changes a boundary or a control gets a short decision record in the repository, written with the team, so the next engineer can reconstruct why. Security and compliance controls run in the pipeline against the real code and configuration, and every exception has an owner and a review date. Each engineer owns a platform area and presents its decisions, and every operational change leaves a runbook and a named operator who is not its author. These are the rules I would keep or introduce, and agree with the team.',
  glossary: [
    {
      term: 'Landing zone',
      definition:
        'The standard account or subscription setup a team starts from, with identity, network, logging and guardrails in place.',
    },
    {
      term: 'Sovereignty',
      definition: 'Control over where data lives and who can access it.',
    },
    {
      term: 'Lock-in',
      definition: 'Being unable to leave a provider without high cost.',
    },
    {
      term: 'Hash-verified',
      definition:
        'A file whose content can be checked against a fingerprint, so changes are detectable.',
    },
    {
      term: 'RFC',
      definition: 'A public proposal that others can comment on before it is adopted.',
    },
  ],
  meta: 'By Sascha Lewandowski · Cloud architect · Au ZH, Switzerland',
  premise: {
    label: 'The premise',
    note: 'Why this exists',
    title: 'Cloud architecture is still mostly persuasion.',
    lead:
      'Every platform has a story. Too few have a trail. The next operating model starts with evidence: criteria, trade-offs, and proof that travel with the decision.',
    problems: [
      {
        title: 'Vendor lock-in',
        text: 'Provider frameworks are valuable, but product-centric. The neutral layer between them is missing.',
        fix: 'A provider-neutral layer, a scored comparison, and an exit plan.',
      },
      {
        title: 'Checklists that pass while the system fails',
        text: 'A checklist can pass while the architecture still fails. Evidence has to be verifiable, not presented.',
        fix: 'Controls enforced in the platform, not presented in a deck.',
      },
      {
        title: 'Architecture that lives in slides',
        text: 'Reviews depended on the story. Criteria, trade-offs, and proof should travel with the decision.',
        fix: 'Decision records and evidence a reviewer can replay.',
      },
    ],
    quote: 'Traceability instead of gut feeling. Criteria instead of buzzwords.',
    quoteSource: 'The principle behind the work',
  },
  shift: {
    label: 'The shift',
    note: 'What changes',
    title: 'The shift is already visible.',
    lead:
      'The cloud conversation is moving from who can tell the best story to who can show the proof.',
    rows: [
      {
        from: 'From persuasion',
        to: 'to proof',
        text: 'The scan is the argument.',
      },
      {
        from: 'From provider narratives',
        to: 'to neutral criteria',
        text: 'The same lens across AWS, Azure, GCP, and European clouds.',
      },
      {
        from: 'From screenshots',
        to: 'to evidence',
        text: 'A hash-verified package an auditor can check independently.',
      },
      {
        from: 'From lock-in',
        to: 'to open governance',
        text: 'Apache 2.0, public RFCs, clear roles, decisions in the open.',
      },
    ],
  },
  principles: [
    {
      id: 'traceability',
      title: 'Traceability over gut feeling',
      lead: 'A platform is not a story. It is a decision you should be able to reconstruct.',
      body:
        'Every architecture leaves a trail: the constraint, the criteria, the trade-off, the evidence. If another architect cannot reconstruct why a system looks the way it does, the architecture is not finished. Traceability is not documentation at the end; it is the design.',
      change: 'What it changes: reviews become reproducible, not performative.',
      practice: 'Decision records, trade-off logs, and a review another engineer can replay.',
      example:
        'The FLOWFACT landing zone records the account structure, guardrails and network in code, so the next team can replay it.',
      exampleHref: '/work/aws-landing-zone/',
      exampleLabel: 'Read the FLOWFACT case',
    },
    {
      id: 'criteria',
      title: 'Criteria over buzzwords',
      lead: 'The same question should survive a change of provider.',
      body:
        'Provider frameworks are useful, but they start from a product. A neutral lens starts from the question. What does good look like for this workload, under this regulation, at this cost, with these people? The answer should hold across AWS, Azure, GCP, and European clouds — not change with the logo on the slide.',
      change: 'What it changes: multi-cloud becomes a comparison, not a collection of exceptions.',
      practice: 'A provider-neutral scorecard used before the first product decision.',
      example:
        'The AWS–Azure path at SMS digital was approved against explicit security criteria before it was built.',
      exampleHref: '/work/hybrid-cloud/',
      exampleLabel: 'Read the SMS digital case',
    },
    {
      id: 'evidence',
      title: 'Evidence over slides',
      lead: 'The review is not over when the deck is finished. It is over when the proof can be checked.',
      body:
        'Scans, scores, and hash-verified packages turn architecture quality into something another person can inspect. A screenshot can be staged. A report can be reproduced. Evidence is the difference between an opinion and a position.',
      change: 'What it changes: auditors, platform teams, and architects can work from the same artifact.',
      practice: 'A signed artifact pack an auditor can verify independently.',
      example:
        'The LGT platform controls are explicit and built for handover, not for a slide at the end.',
      exampleHref: '/work/azure-platform/',
      exampleLabel: 'Read the LGT case',
    },
    {
      id: 'open',
      title: 'Open over lock-in',
      lead: 'An argument that only works inside one vendor is not an argument.',
      body:
        'The framework, the controls, the governance, and the roadmap should be public and open to challenge. Apache 2.0, an RFC process, and clear roles are not community decoration. They are how a framework stays honest when the market changes.',
      change: 'What it changes: the framework belongs to the practice, not to a product.',
      practice: 'Public RFCs, Apache 2.0, and decisions made where they can be challenged.',
      example:
        'WOMBAT is published under Apache 2.0 with public controls and an open RFC process.',
      exampleHref: 'https://wombat-gov.dev/',
      exampleLabel: 'Visit WOMBAT',
    },
  ],
  person: {
    label: 'The person',
    note: 'The person behind it',
    lead:
      'I design cloud platforms for regulated enterprises. I write about the operating model that makes them provable.',
    paragraphs: [
      'I’m Sascha Lewandowski, a cloud architect in Au ZH, on the shore of Lake Zurich. I’ve spent twelve years building and running platforms across Linux, AWS, Azure, and hybrid estates — the last nine in public cloud.',
      'My work sits where architecture, security, and automation meet: landing zones that survive an audit, migrations that don’t create a second estate, and systems another engineer can pick up.',
      'I founded an open-source framework for sovereign, secure, audit-ready cloud. It is the practical expression of the argument on this site. The framework is one piece of evidence; the argument is the point.',
    ],
    stats: [
      { value: '12+', label: 'years in infrastructure' },
      { value: '9+', label: 'years in public cloud' },
      { value: '75%', label: 'savings in selected cost fields' },
      { value: '3×', label: 'Cloud Native speaker' },
    ],
  },
  invitation: {
    title: 'Test it against your platform.',
    copy:
      'I take on a small number of architecture and advisory conversations. Bring the constraint that cannot move, the deadline, and the thing that keeps coming back.',
  },
};
