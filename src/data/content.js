/**
 * content.js
 * ─────────────────────────────────────────────────────────────────────────
 * Every piece of text on the site lives here instead of being hard-coded
 * inside components. This means you can update your bio, add a job, add a
 * certificate, or add a project WITHOUT touching any JSX/CSS.
 *
 * Fields marked "// PLACEHOLDER" are dummy/sample data so the layout has
 * realistic GRC content to show. Replace them with your real details before
 * publishing this site or sending the link to anyone.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Manahil Sabir',
  greeting: "Hi, I'm a",
  title: 'GRC Analyst',
  tagline:
    'Building information security, quality and risk programs from the ground up by turning “we have no policies yet” into audit-ready.',
  location: 'Islamabad,Pakistan', // PLACEHOLDER — set your real city if you want it public
  email: 'manahilsabir544@gmail.com', // PLACEHOLDER
  linkedin: 'https://www.linkedin.com/in/manahil-sabir', // PLACEHOLDER
  github: 'https://github.com/minni-developer', // optional — leave blank to hide
  resumeUrl: '/public/Resume.pdf', // add your real PDF to /public/resume.pdf
  socials: [
    {
      platform: 'Email',
      url: 'mailto:manahilsabir544@gmail.com', // PLACEHOLDER
      icon: 'mail',
      label: 'Email Manahil',
    },
    {
      platform: 'LinkedIn',
      url: 'https://www.linkedin.com/in/manahil-sabir-0584a8253/', // PLACEHOLDER
      icon: 'linkedin',
      label: 'Connect on LinkedIn',
    },
    {
      platform: 'ISACA Profile',
      url: '', // PLACEHOLDER — add your member link
      icon: 'shield',
      label: 'ISACA Member / Certifications',
    },
    {
      platform: 'WhatsApp',
      url: '', // PLACEHOLDER — replace or leave blank to hide
      icon: 'whatsapp',
      label: 'Chat on WhatsApp',
    },
    {
      platform: 'GitHub',
      url: 'https://github.com/minni-developer', // optional — currently blank, filtered out automatically
      icon: 'github',
      label: 'GitHub Repositories',
    },
  ],
};

// ───────────────────────────────────────────────────────────────────────────
// GRC PILLARS — "How I Work" core framing
// ───────────────────────────────────────────────────────────────────────────
export const grcPillars = [
  {
    id: 'governance',
    name: 'Governance',
    tagline: 'Strategy, Structure & Policy',
    // PLACEHOLDER — 2-3 sentences describing Manahil's governance philosophy
    description:
      'Designing structured ISMS frameworks, steering committee cadences, and practical policy hierarchies that align business strategy with ISO standards — ensuring governance enables teams rather than impeding delivery.',
    accent: '#8B5CF6',
  },
  {
    id: 'risk',
    name: 'Risk Management',
    tagline: 'Identification, Analysis & Treatment',
    // PLACEHOLDER — 2-3 sentences describing risk assessment approach
    description:
      'Applying structured risk methodologies (ISO 27005 & ISO 22301) to identify vulnerabilities, quantify asset impact, maintain living risk registers, and guide executive risk treatment decisions with defensible scoring.',
    accent: '#A855F7',
  },
  {
    id: 'compliance',
    name: 'Compliance & Audit',
    tagline: 'Control Testing & Defensible Evidence',
    // PLACEHOLDER — 2-3 sentences describing compliance and audit readiness
    description:
      'Translating controls requirements into verifiable evidence trails. Running internal audits, closing gap assessments, and validating control effectiveness ahead of external reviews.',
    accent: '#6366F1',
  },
];

// ───────────────────────────────────────────────────────────────────────────
// ABOUT — short professional summary & key metrics
// ───────────────────────────────────────────────────────────────────────────
export const about = {
  heading: 'About',
  paragraphs: [
    'I’m a GRC Analyst at SKY47, where I own information security compliance for an organization building its governance function largely from scratch.',
    'My work sits at the intersection of ISO management-system standards, PCI DSS, and internal/external audit — translating framework requirements into controls that actually get implemented, not just documented.',
    'I care about GRC that holds up under real audit scrutiny: evidence trails, measurable controls, and programs that survive the transition from “new org” to “mature org.”',
  ],
  highlights: [
    {
      value: '8+',
      numericValue: 8,
      suffix: '+',
      label: 'Standards & Frameworks',
      note: 'ISO, PCI DSS & C4I',
    },
    {
      value: '3',
      numericValue: 3,
      suffix: '',
      label: 'Management Systems Built',
      note: 'ISMS · QMS · SMS',
    },
    {
      value: '100%',
      numericValue: 100,
      suffix: '%',
      label: 'Audit Traceability',
      note: 'Evidence-backed controls',
    },
    {
      value: '1+',
      numericValue: 1,
      suffix: '+',
      label: 'Years in GRC Practice',
      note: 'Zero-to-one implementation',
    },
  ],
};

// ───────────────────────────────────────────────────────────────────────────
// EXPERIENCE — work history, most recent first
// ───────────────────────────────────────────────────────────────────────────
export const experience = [
  {
    role: 'GRC Analyst',
    company: 'SKY47',
    period: 'January 2026 — Present', // PLACEHOLDER dates — set your real start date
    pillar: 'governance',
    summary:
      'Standing up the organization’s first formal governance, risk and compliance function across information security, quality and service management.',
    bullets: [
      {
        text: 'Built the ISMS from the ground up in line with ISO/IEC 27001, including scope, risk methodology (ISO/IEC 27005), and the Statement of Applicability.',
        pillar: 'governance',
      },
      {
        text: 'Ran internal audits and gap assessments across ISO/IEC 27001, ISO/IEC 27017,ISO/IEC 27018 and PCI DSS to size up compliance debt for a newly formed org.',
        pillar: 'compliance',
      },
      {
        text: 'Authored and rolled out policies and procedures, the first documented governance layer the company has had.',
        pillar: 'governance',
      },
      {
        text: 'Established risk register, risk acceptance workflows, and residual risk tracking aligned to ISO/IEC 27005.',
        pillar: 'risk',
      },
      {
        text: 'Coordinated with stakeholders and teams to close audit findings and track remediation through to evidence sign-off.',
        pillar: 'compliance',
      },
      {
        text: 'Drafted RFPs for security frameworks, standards compliance, and information security tool onboarding, including evaluation criteria.',
        pillar: 'governance',
      },
      {
        text: 'Provided information security inputs for Service Level Agreements and Information Security annexures in legal agreements.',
        pillar: 'compliance',
      },
      {
        text: 'Drove deployment of CyWift to automate GRC workflows, risk tracking, and compliance monitoring.',
        pillar: 'governance',
      },
    ],
  },
  {
    role: 'Support Operations & QA Specialist',
    company: 'Quick Up',
    period: 'May 2025 — January 2026',
    pillar: 'governance',
    summary: 'Drove mobile application and vendor portal QA, streamlined live operations, and coordinated cross-functional delivery for local and international food, restaurant, and grocery platforms.',
    bullets: [
      {
        text: 'Performed functional testing of mobile applications and vendor portals, validating workflows, identifying defects, and ensuring a seamless user experience.',
        pillar: 'compliance',
      },
      {
        text: 'Tested end-to-end order management workflows across restaurant, food delivery, and grocery platforms serving local and international markets.',
        pillar: 'compliance',
      },
      {
        text: 'Translated vendor requirements into actionable technical tasks, bridging business needs with cross-functional development and operations teams.',
        pillar: 'governance',
      },
      {
        text: 'Coordinated with global vendors and stakeholders to resolve operational issues, communicate requirements, and ensure smooth service delivery.',
        pillar: 'governance',
      },
      {
        text: 'Supported live operations through issue tracking, troubleshooting, and QA coordination to maintain operational continuity and service quality.',
        pillar: 'risk',
      },
    ],
  },
  {
    role: 'Cybersecurity Intern',
    company: 'DevelopersHub.co',
    period: 'March — April 2025',
    summary: 'Gained hands-on cybersecurity experience through penetration testing and application security assessments, identifying vulnerabilities and supporting remediation.',
    bullets: [
      {
        text: 'Conducted penetration testing to identify application security vulnerabilities and potential attack vectors.',
      },
      {
        text: 'Assessed application security weaknesses and supported remediation to strengthen overall security posture.',
      },
      {
        text: 'Documented identified vulnerabilities and recommended mitigation measures to improve application security.',
      },
    ],
  },
  {
    role: 'Cybersecurity Apprentice',
    company: 'Ultrasoft Systems',
    period: 'August - September2024',
    summary: 'Performed security assessments of WordPress applications, identifying vulnerabilities and developing practical mitigation strategies.',
    bullets: [
      {
        text: 'Conducted security testing of WordPress applications to identify vulnerabilities and potential security weaknesses.',
      },
      {
        text: 'Analyzed identified vulnerabilities and documented findings with recommended remediation strategies.',
      },
      {
        text: 'Contributed to improving application security through vulnerability assessment and mitigation planning.',
      },
    ],
  },
  {
    role: 'SQA, SEO & Content Writing Intern',
    company: 'Icon Pro Solutions',
    period: 'January — April 2024',
    summary: 'Combined software quality assurance, website optimization, and content development to improve web application quality and digital visibility.',
    bullets: [
      {
        text: 'Performed manual testing of web applications to validate functionality, visual consistency, and user experience.',
      },
      {
        text: 'Identified, documented, and reported functional and UI defects to support software quality improvements.',
      },
      {
        text: 'Applied SEO techniques and content optimization strategies to improve website visibility and search performance.',
      },
    ],
  },

];

// ───────────────────────────────────────────────────────────────────────────
// STANDARDS & FRAMEWORKS — tagged with GRC Pillars
// ───────────────────────────────────────────────────────────────────────────
export const standards = [
  {
    code: 'ISO/IEC 27001',
    name: 'Information Security Management (ISMS)',
    pillar: 'governance',
    scope: 'Organizational Security',
    note: 'Core framework — scope definition, risk treatment, SoA, and internal audit oversight.',
  },
  {
    code: 'ISO/IEC 27005',
    name: 'Information Security Risk Management',
    pillar: 'risk',
    scope: 'Risk Methodology',
    note: 'Risk identification, threat/vulnerability analysis, impact scoring, and treatment plans.',
  },
  {
    code: 'ISO/IEC 27017',
    name: 'Cloud Security Controls',
    pillar: 'compliance',
    scope: 'Cloud Environment',
    note: 'Cloud-specific control verification layered on top of ISO/IEC 27002.',
  },
  {
    code: 'ISO/IEC 27018',
    name: 'Protection of PII in the Cloud',
    pillar: 'compliance',
    scope: 'Data Privacy',
    note: 'Privacy controls for personally identifiable information stored in multi-tenant cloud services.',
  },
  {
    code: 'ISO 22301',
    name: 'Business Continuity Management',
    pillar: 'risk',
    scope: 'Resilience & BCP',
    note: 'Support Business impact analysis (BIA), disaster recovery alignment, and continuity testing.',
  },
  {
    code: 'ISO 9001',
    name: 'Quality Management System (QMS)',
    pillar: 'governance',
    scope: 'Quality & Process',
    note: 'Process consistency, non-conformance logging, root cause analysis, and continual improvement.',
  },
  {
    code: 'ISO/IEC 20000',
    name: 'IT Service Management (ITSM)',
    pillar: 'governance',
    scope: 'Service Operations',
    note: 'Support Service delivery controls, incident/change/problem management alignment, and SLA tracking.',
  },
  /*   {
      code: 'ISO/IEC 42001',
      name: 'AI Management System',
      pillar: 'governance',
      scope: 'AI Governance',
      note: 'Governance controls for responsible AI usage, data lineage, and model risk management.',
    }, */
  {
    code: 'PCI DSS v4.0',
    name: 'Payment Card Industry Data Security Standard',
    pillar: 'compliance',
    scope: 'Cardholder Security',
    note: 'Cardholder data environment (CDE) scoping, network segmentation, and control validation.',
  },
  /*   {
      code: 'C4I Audit',
      name: 'Command, Control, Communications & Intelligence',
      pillar: 'compliance',
      scope: 'Mission-Critical Systems',
      note: 'Audit exposure to C4I environments and rigorous operational control testing.',
    }, */
];

// ───────────────────────────────────────────────────────────────────────────
// METHODOLOGY — 4-Step GRC Engagement Lifecycle (NEW SECTION)
// ───────────────────────────────────────────────────────────────────────────
export const methodology = {
  eyebrow: 'Engagement Methodology',
  heading: 'How I Build Audit-Ready Programs',
  intro:
    'A pragmatic 4-phase methodology designed to bring clarity and control to zero-to-one compliance initiatives without bureaucratic paralysis.', // PLACEHOLDER
  steps: [
    {
      step: '01',
      title: 'Scoping & Gap Assessment',
      pillar: 'risk',
      timeframe: 'Weeks 1 — 3',
      description:
        'Establish organizational boundaries, map data flows (CDE/PII), and evaluate current operational reality against target frameworks.',
      deliverables: ['Gap Analysis Matrix', 'CDE & Data Flow Diagrams', 'Executive Risk Overview'],
    },
    {
      step: '02',
      title: 'Control Architecture & Policies',
      pillar: 'governance',
      timeframe: 'Weeks 4 — 7',
      description:
        'Draft fit-for-purpose policies and procedures that reflect realistic engineering practices while satisfying rigorous standard clauses.',
      deliverables: ['Information Security Policy Set', 'Statement of Applicability (SoA)', 'RACI Governance Matrix'],
    },
    {
      step: '03',
      title: 'Operational Rollout & Evidence',
      pillar: 'compliance',
      timeframe: 'Weeks 8 — 12',
      description:
        'Integrate controls into existing workflows, establishing automated and repeatable evidence gathering.',
      deliverables: ['Risk Treatment Plans', 'Control Implementation Evidence', 'Vendor Risk Baseline'],
    },
    {
      step: '04',
      title: 'Internal Audit & Continuous Assurance',
      pillar: 'compliance',
      timeframe: 'Ongoing Cadence',
      description:
        'Execute internal audit cycles, test control operational effectiveness, resolve corrective actions, and prepare leadership for external audits.',
      deliverables: ['Internal Audit Report', 'Corrective Action Plan (CAP)', 'Management Review Pack'],
    },
  ],
};



// ───────────────────────────────────────────────────────────────────────────
// PROJECTS / CASE STUDIES — tagged with GRC Pillars
// ───────────────────────────────────────────────────────────────────────────
export const projects = [
  // PLACEHOLDER — sample case studies shaped around zero-to-one GRC work

  /*   {
      title: 'AI Governance Groundwork',
      tag: 'ISO/IEC 42001',
      pillar: 'governance',
      problem:
        'Teams began adopting AI tools with no governance layer around proprietary data privacy, model risk, or oversight.',
      action:
        'Drafted an initial AI usage policy, data boundary guidelines, and risk-assessment template aligned to ISO/IEC 42001.',
      result:
        'Gave executive leadership a lightweight governance baseline before AI tooling scaled further across engineering.',
    }, */

  {
    id: 'isms-implementation',
    title: 'Enterprise ISMS Implementation & Certification Readiness',
    pillar: 'governance',
    standard: 'ISO/IEC 27001:2022',
    badge: 'ISMS Implementation',
    summary:
      'Contributed to the establishment and implementation of an organization-wide Information Security Management System across Head Office and Data Center operations, covering documentation, risk management, control ownership, and audit coordination.',
    highlight:
      'Tracked 106 ISMS documentation requirements, with 66 marked ready at the reported progress snapshot. Supported Stage 1 and Stage 2 certification audit activities.',
    format: 'Enterprise Compliance Initiative',
    tags: [
      'ISMS Documentation',
      'Risk Register',
      'Statement of Applicability',
      'Control Implementation',
      'Certification Readiness',
    ],
  },

  {
    id: 'cywift-deployment',
    title: 'Enterprise GRC Platform Deployment – CyWift',
    pillar: 'technology',
    standard: 'GRC Governance & Automation',
    badge: 'Platform Deployment',
    summary:
      'Contributed to the selection and enterprise deployment of CyWift as a centralized GRC platform. Coordinated vendor engagement, infrastructure requirements, architecture review inputs, implementation dependencies, and internal stakeholder requirements.',
    highlight:
      'Supported the transition from procurement to production deployment planning, including ARB engagement, HLD/LLD requirements, VM provisioning, and vendor connectivity coordination.',
    format: 'Technology Implementation Initiative',
    tags: [
      'GRC Automation',
      'Vendor Coordination',
      'Architecture Review',
      'HLD / LLD',
      'Infrastructure Requirements',
    ],
  },

  {
    id: 'pci-dss-readiness',
    title: 'PCI DSS v4.0 Compliance Readiness',
    pillar: 'compliance',
    standard: 'PCI DSS v4.0',
    badge: 'Compliance Readiness',
    summary:
      'Contributed to PCI DSS readiness activities through requirement identification and coordination across infrastructure, network, security, and governance functions. Focus areas included CDE scoping, asset inventory, network segmentation, data flow documentation, public IP identification, and third-party service provider requirements.',
    highlight:
      'Helped translate PCI DSS requirements into actionable technical and governance dependencies, including ASV scanning, evidence requirements, and security policy considerations.',
    format: 'Compliance Readiness Initiative',
    tags: [
      'CDE Scoping',
      'Network Segmentation',
      'Asset Inventory',
      'TPSP Governance',
      'ASV Scanning',
    ],
  },

  {
    id: 'security-awareness',
    title: 'Enterprise Information Security Awareness Program',
    pillar: 'awareness',
    standard: 'ISO/IEC 27001 | Security Awareness',
    badge: 'Security Culture',
    summary:
      'Developed and delivered information security awareness communications and employee engagement activities addressing organizational security risks, secure workplace practices, phishing awareness, approved software, VPN usage, AI security, Shadow IT, and incident reporting.',
    highlight:
      'Produced 28 security advisories, delivered 2 awareness sessions, conducted 1 new-employee orientation, and organized 2 security knowledge assessment quizzes.',
    format: 'Awareness & Engagement Program',
    tags: [
      'Security Advisories',
      'Employee Awareness',
      'Phishing Awareness',
      'Security Orientation',
      'Knowledge Assessment',
    ],
  },

  {
    id: 'kaspersky-asap',
    title: 'Kaspersky ASAP Security Awareness Platform Initiative',
    pillar: 'awareness',
    standard: 'Kaspersky Automated Security Awareness Platform',
    badge: 'Security Awareness Technology',
    summary:
      'Contributed to the Kaspersky ASAP initiative, supporting discussions around platform licensing, Active Directory synchronization across cloud and on-premises environments, and deployment requirements for organizational security awareness.',
    highlight:
      'Supported platform planning involving 130 licenses, with integration considerations for cloud and on-premises Active Directory environments.',
    format: 'Security Platform Implementation Initiative',
    tags: [
      'Kaspersky ASAP',
      'Security Awareness',
      'License Planning',
      'Active Directory',
      'Platform Integration',
    ],
  },

  {
    id: 'third-party-governance',
    title: 'Third-Party Information Security & Contractual Governance',
    pillar: 'risk',
    standard: 'Third-Party Risk Management',
    badge: 'Vendor Governance',
    summary:
      'Contributed information security requirements to legal agreements, vendor engagements, and procurement activities. Worked on security clauses and IS annexures while coordinating with Legal, Supply Chain, and relevant business stakeholders.',
    highlight:
      'Integrated information security considerations into contractual documentation and vendor engagement processes through security annexure and agreement review contributions.',
    format: 'Contractual Security Governance',
    tags: [
      'Third-Party Risk',
      'Security Clauses',
      'IS Annexures',
      'Legal Coordination',
      'Vendor Requirements',
    ],
  },

  {
    id: 'security-assessment-rfps',
    title: 'Information Security Assessment & Compliance RFP Contributions',
    pillar: 'governance',
    standard: 'Security Assessment & Compliance Frameworks',
    badge: 'Procurement Governance',
    summary:
      'Contributed to the preparation of RFP requirements for CMMI security assessment, compliance framework and standards alignment, and information security solution onboarding.',
    highlight:
      'Supported the translation of information security and compliance requirements into procurement and vendor evaluation documentation.',
    format: 'RFP & Technical Requirements',
    tags: [
      'CMMI Security Assessment',
      'Compliance Frameworks',
      'Security Solutions',
      'RFP Development',
      'Vendor Evaluation',
    ],
  },

  {
    id: 'isms-internal-audit',
    title: 'ISMS Internal Audit & Departmental Compliance Coordination',
    pillar: 'assurance',
    standard: 'ISO/IEC 27001:2022',
    badge: 'Audit & Assurance',
    summary:
      'Supported internal ISMS audit activities and departmental follow-ups across Technology, Administration, HR, and other organizational functions. Coordinated evidence and reviewed observations relating to access management, asset management, logging, visitor management, employee awareness, and employee termination.',
    highlight:
      'Supported identification and follow-up of departmental control gaps, evidence requirements, and corrective action responsibilities.',
    format: 'Internal Audit & Compliance Assessment',
    tags: [
      'Internal Audit',
      'Evidence Collection',
      'Control Assessment',
      'Nonconformity Follow-up',
      'Corrective Actions',
    ],
  },

  {
    id: 'departmental-risk-assessments',
    title: 'Departmental Information Security Risk Assessment',
    pillar: 'risk',
    standard: 'ISO/IEC 27005',
    badge: 'Risk Management',
    summary:
      'Contributed to information security risk management activities through departmental coordination, risk identification, risk register inputs, and follow-up on treatment requirements across organizational functions.',
    highlight:
      'Supported the integration of departmental risk considerations into the broader ISMS risk management and compliance activities.',
    format: 'Risk Assessment & Coordination',
    tags: [
      'ISO 27005',
      'Risk Identification',
      'Risk Register',
      'Risk Treatment',
      'Departmental Coordination',
    ],
  },

  {
    id: 'application-security-testing',
    title: 'Web Application Security Testing & Vulnerability Assessment',
    pillar: 'security',
    standard: 'Web Application Security',
    badge: 'Technical Security',
    summary:
      'Conducted web application security testing during cybersecurity internships at DevelopersHub.co and Ultrasoft Systems, including penetration testing and security assessments of WordPress applications to identify vulnerabilities and evaluate mitigation approaches.',
    highlight:
      'Gained practical experience in penetration testing, vulnerability identification, and remediation-oriented application security assessments.',
    format: 'Application Security Assessment',
    tags: [
      'Penetration Testing',
      'Web Application Security',
      'WordPress Security',
      'Vulnerability Assessment',
      'Remediation',
    ],
  },

  {
  id: 'android-vulnerability-research',
  title: 'Android Application Vulnerability Research',
  pillar: 'risk',
  standard: 'Mobile Application Security',
  badge: 'Final Year Research Project',
  summary:
    'Conducted academic research into Android application vulnerabilities, exploring reverse engineering techniques and machine learning approaches to investigate potential security weaknesses in mobile applications.',
  highlight:
    'Combined mobile application security research with reverse engineering and machine learning, developing practical insight into Android application analysis and vulnerability research.',
  format: 'Undergraduate Research Project',
  tags: [
    'Android Security',
    'Reverse Engineering',
    'Machine Learning',
    'Mobile Application Security',
    'Vulnerability Research',
  ],
},

];

// ───────────────────────────────────────────────────────────────────────────
// CERTIFICATIONS & CONTINUOUS LEARNING
// ───────────────────────────────────────────────────────────────────────────
export const certifications = [
  // PLACEHOLDER — sample certifications; replace with actual credentials
  {
    name: 'Certified Ethical Hacker (CEH)',
    issuer: 'EC-Council',
    year: '2026',
    status: 'Certified',
    pillar: 'risk',
    id: 'ECCOUNCIL-CEH',
  },
  {
    name: 'Certified in Cybersecurity (CC)',
    issuer: 'ISC2',
    year: '2026',
    status: 'Certified',
    pillar: 'governance',
    id: 'ISC2-CC',
  },
  {
    name: 'Google Cybersecurity Specialization',
    issuer: 'Google / Coursera',
    year: '—',
    status: 'Completed',
    pillar: 'risk',
    id: 'GOOGLE-CYBERSECURITY',
  },
  {
    name: 'Ethical Hacking Essentials (EHE)',
    issuer: 'EC-Council / Coursera',
    year: '—',
    status: 'Completed',
    pillar: 'risk',
    id: 'ECCOUNCIL-EHE',
  },
  {
    name: 'Internet of Things',
    issuer: 'NAVTTC',
    year: '—',
    status: 'Completed',
    pillar: 'compliance',
    id: 'NAVTTC-IOT',
  },
  {
    name: 'WordPress Security',
    issuer: 'Udemy',
    year: '—',
    status: 'Completed',
    pillar: 'risk',
    id: 'UDEMY-WORDPRESS-SECURITY',
  },
];

export const continuousLearning = [
  // PLACEHOLDER — active learning, communities, and reading
  {
    title: 'ISACA Member & Emerging Leader Community',
    type: 'Professional Community',
    details: 'Active participation in local ISACA chapter sessions on cyber risk quantification and AI security.',
  },
  /*   {
      title: 'ISO/IEC 42001 AI Auditor Curriculum',
      type: 'Self-Study & Training',
      details: 'Tracking international AI management standards, model validation principles, and data provenance.',
    }, */
  {
    title: 'PCI SSC Guidance on v4.0 Multi-Factor Authentication',
    type: 'Industry Research',
    details: 'Technical review of updated authentication requirements and phased compliance deadlines.',
  },
];

// ───────────────────────────────────────────────────────────────────────────
// EDUCATION
// ───────────────────────────────────────────────────────────────────────────
export const education = [
  {
    degree: 'BS, Software Engineering',
    school: 'Balochistan University of Information Technology, Engineering and Management Sciences', // PLACEHOLDER — add your real university name
    period: '2020 — 2024', // PLACEHOLDER
    note: 'Graduated with a CGPA of 3.50/4.00. Academic foundation in software development, systems analysis and design, database management, computer networks, software quality assurance, and information security. Developed a solid understanding of how software and technology systems are designed, developed, and secured, forming the technical foundation for my work in cybersecurity.',
  },
];

// ───────────────────────────────────────────────────────────────────────────
// SKILLS — quick-scan chips grouped by category
// ───────────────────────────────────────────────────────────────────────────
export const skillGroups = [
  {
    category: 'Frameworks & Standards',
    items: ['ISO/IEC 27001', 'ISO/IEC 27005', 'ISO 9001', 'ISO/IEC 20000', 'PCI DSS', 'ISO 22301'],
  },
  {
    category: 'GRC Practice',
    items: ['Risk Assessment', 'Internal Audit', 'Gap Analysis', 'Policy Drafting', 'Control Testing', 'Audit Evidence Management', 'Statement of Applicability'],
  },
  {
    category: 'Tools & Platforms', // PLACEHOLDER — swap in the tools you actually use
    items: ['Google Workspace', 'Microsoft 365', 'SharePoint', 'ServiceNow', 'Cywift', 'Kaspersky ASAP'],
  },
];

// Section labels used in the nav pill — keep this in sync with the <section id="..."> values
export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Pillars & Standards' },
  { id: 'methodology', label: 'Methodology' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];
