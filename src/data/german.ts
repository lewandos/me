/**
 * German copy for the recruiter path: /de/ (profile), /de/lebenslauf/ (CV)
 * and /de/kontakt/ (contact). English remains the canonical content; this
 * module only holds translations of text that already exists in English.
 */

export const german = {
  headline: 'Cloud-Architekt und technischer Lead',
  location: 'Au ZH, Schweiz',

  person: {
    lead:
      'Ich baue und betreibe Cloud-Plattformen für regulierte Unternehmen – und die Evidenz, die beweist, dass sie funktionieren.',
    paragraphs: [
      'Ich bin Cloud-Architekt in Au ZH am Zürichsee. Seit zwölf Jahren baue und betreibe ich Infrastruktur auf Linux, AWS, Azure und hybriden Umgebungen, zuletzt eine Azure-Plattform für ein reguliertes Finanzunternehmen. Ich arbeite als technischer Lead für ein Team von vier und habe WOMBAT gegründet, ein Open-Source-Framework zur Prüfung von Cloud-Architekturen gegen Compliance-Anforderungen.',
      'Meine Arbeit liegt dort, wo Architektur, Sicherheit und Automatisierung zusammentreffen: Landing Zones, die ein Audit überstehen, Migrationen, die keine zweite Umgebung schaffen, und Systeme, die ein anderer Ingenieur übernehmen kann. Ich achte auf Entscheidungen, die nachvollziehbar bleiben, Kriterien, die einen Anbieterwechsel überstehen, und Evidenz, die überprüfbar ist.',
    ],
    leadership:
      'Ich arbeite seit etwa acht Jahren als technischer Lead. Bei SMS digital und bei LGT Capital Partners leitete ich die technische Arbeit eines Teams von vier. Über meine Laufbahn habe ich vier bis fünf Nachwuchsingenieure entwickelt.',
  },

  leadershipPractices: [
    {
      title: 'Entscheidungsprotokolle',
      text:
        'Jede Architekturentscheidung, die eine Grenze oder eine Kontrolle verändert, bekommt ein kurzes Protokoll im Repository – mit dem Team geschrieben, damit der nächste Ingenieur nachvollziehen kann, warum.',
    },
    {
      title: 'Kontrollen in der Pipeline',
      text:
        'Sicherheits- und Compliance-Kontrollen laufen in der Pipeline gegen den echten Code und die echte Konfiguration. Jede Ausnahme hat einen Owner und ein Review-Datum.',
    },
    {
      title: 'Ownership und Runbooks',
      text:
        'Jede Ingenieurin und jeder Ingenieur verantwortet einen Plattformbereich und stellt seine Entscheidungen vor. Jede operative Änderung hinterlässt ein Runbook und einen benannten Operator, der nicht der Autor ist.',
    },
  ],

  outcomes: [
    {
      title: '10 AWS-Accounts',
      text: 'auf einer Basis in unter drei Monaten bei FLOWFACT.',
    },
    {
      title: 'Bis zu 75 % Einsparung',
      text: 'in ausgewählten Kostenfeldern bei SMS digital, voller Monat vor/nach.',
    },
    {
      title: 'Auditfähige Azure-Plattform',
      text: 'bei LGT, mit expliziten Kontrollen und Übergabe.',
    },
    {
      title: 'WOMBAT',
      text: 'Open-Source-Framework, Apache 2.0, Gründer und Maintainer.',
    },
  ],

  roles: {
    dresen: {
      companyDescription:
        'Familiengeführte Mehrmarken-Autohausgruppe mit Sitz in Neuss und über 20 Standorten in Nordrhein-Westfalen.',
      role: 'Systemadministrator',
      detail:
        'Aufbau der ersten Private Cloud des Unternehmens für über 20 Autohäuser und die Zentrale.',
      highlights: [
        'Aufbau der ersten Private Cloud für über 20 Autohäuser und die Zentrale.',
        'Präsentation der gemeinsamen Dokumentenplattform für die IHK.',
      ],
    },
    reuter: {
      companyDescription:
        'Familiengeführter deutscher Onlinehändler für Bad, Licht und Möbel mit Sitz in Mönchengladbach.',
      role: 'Systemadministrator',
      detail:
        'Windows- und Linux-Systeme, interne IT und Webserver. Verantwortlich für das Monitoring der Serverlandschaft.',
      highlights: [
        'Betrieb der internen IT und der Webserver-Landschaft.',
        'Verantwortung für System- und Server-Monitoring über die gesamte Landschaft.',
      ],
    },
    flowfact: {
      companyDescription:
        'CRM- und Maklersoftware für Immobilien; in dieser Zeit Teil von Scout24.',
      role: 'Linux-Administrator, Cloud-Engineer',
      detail:
        'Linux-Administration ab 2016. Ab Februar 2017 Betrieb der AWS-Infrastruktur hinter der SaaS-Plattform und Aufbau der Multi-Account-Landing-Zone.',
      scope:
        'Multi-Account-AWS-Landing-Zone: 10 Accounts auf einer Basis in unter drei Monaten.',
      highlights: ['Betrieb der AWS-Infrastruktur hinter der SaaS-Plattform.'],
    },
    sms: {
      companyDescription:
        'Digitaltochter der SMS group für die Stahl- und Metallindustrie. Heute Teil der Lifecycle-Services der SMS group.',
      role: 'Senior Cloud Engineer',
      detail:
        'Hybride AWS- und Azure-Architektur, Sicherheitsarchitektur, DevOps-Automatisierung. Technischer Lead eines Teams von vier.',
      scope:
        'Technischer Lead, Team von vier. Hybride AWS-/Azure-Konnektivität mit einem getesteten Pfad über das Transit Gateway, Sicherheitsarchitektur, Terraform und CI/CD.',
      highlights: ['Cloud Native Rockstar Award für Kostenarbeit in der Hybrid Cloud.'],
    },
    lgt: {
      companyDescription:
        'Globaler Spezialist für alternative Anlagen und Teil der LGT Group, der Liechtensteinischen Bank im Besitz des Fürstenhauses.',
      role: 'Associate Director | Cloud Architect',
      detail:
        'Azure-Plattformarchitektur für ein reguliertes Finanzumfeld. Technischer Lead eines Teams von vier.',
      scope:
        'Technischer Lead, Team von vier. Azure-Landing-Zone-Muster, Sicherheitskontrollen der Plattform und Automatisierung für die Anwendungsteams auf der Plattform.',
      highlights: [
        'Kontrollen explizit, Automatisierung wiederholbar, Plattform auf Übergabe ausgelegt.',
      ],
    },
  },

  credentials: {
    'IT-Security Officer (TÜV)': {
      detail:
        'Am 9. Mai 2019 durch TÜV Rheinland zertifiziert. Zwei dreijährige Laufzeiten, 2019–2025; nach dem Umzug in die Schweiz nicht verlängert.',
      date: '9. Mai 2019',
    },
    'LCCI Business English': {
      detail: 'Wirtschaftsenglisch-Prüfung, mit Auszeichnung bestanden.',
      date: null,
    },
    'Puppet certified': {
      detail: 'Infrastructure as Code mit Puppet.',
      date: null,
    },
  },

  award: {
    detail:
      'Verliehen auf der Cloud Native Conference für Kostenarbeit in einer hybriden AWS-/Azure-Landschaft.',
    issuer: 'Cloud Native Conference',
  },

  languages: [
    { name: 'Deutsch', level: 'Muttersprache' },
    { name: 'Englisch', level: 'Berufspraktisch, LCCI-zertifiziert' },
  ],

  professionalProjects: [
    {
      title: 'AWS-Landing-Zone',
      detail:
        'Eine Multi-Account-Landing-Zone nach aktueller AWS-Sicherheitsempfehlung, bereit für hybride und Multi-Account-Workloads.',
    },
    {
      title: 'FLOWFACT-Migration',
      detail:
        'Die AWS-Landschaft von FLOWFACT mit Infrastructure as Code und CloudFormation in unter drei Monaten neu aufgebaut.',
    },
    {
      title: 'Private Cloud',
      detail:
        'Eine Private Cloud für den Dokumentenaustausch zwischen über 20 Autohäusern und der Zentrale, vorgestellt für die IHK.',
    },
    {
      title: 'Hybrid Cloud',
      detail:
        'Freigegebene Konnektivität zwischen verschiedenen Cloud-Anbietern, damit jeder Workload den passenden Dienst nutzen konnte.',
    },
    {
      title: 'Transit Gateway',
      detail:
        'Unternehmensübergreifende Transit-Gateway-Implementierung, Schritt für Schritt mit dem Netzwerkteam getestet und dokumentiert.',
    },
    {
      title: 'Kostenoptimierung',
      detail:
        'Cloud-Kostenarbeit, ausgezeichnet mit dem Cloud Native Rockstar Award. Gemessen als voller Monat vor/nach in ausgewählten Kostenfeldern.',
    },
  ],

  personalProjects: [
    {
      title: 'HUAWEI.Blog und App',
      detail:
        'Unternehmensblog, Serverbetreuung und eine native Android-App bei Google Play mit über 50.000 Downloads.',
    },
    { title: 'AbiWillich.de', detail: 'Plattform zur Unterstützung der Abiturvorbereitung.' },
    {
      title: 'DJK VFL Willich und Niersia 1919 Neersen',
      detail: 'Websites für zwei lokale Fußballvereine.',
    },
    { title: 'Honor.News', detail: 'Blog, Serverbetreuung und Programmierung.' },
  ],

  conferenceLocation: {
    'Frankfurt, Germany': 'Frankfurt, Deutschland',
    'Heidelberg, Germany': 'Heidelberg, Deutschland',
    'Cologne, Germany': 'Köln, Deutschland',
    'Central Germany': 'Mitteldeutschland',
  } as Record<string, string>,
} as const;

export const roleGerman = (logoKey: string) =>
  (german.roles as Record<string, (typeof german.roles)[keyof typeof german.roles]>)[logoKey];
