export type SkillCategoryId = 'cloud' | 'hardening' | 'endpoint' | 'infra';

export interface SkillDomain {
  id: SkillCategoryId;
  index: string;
  title: string;
  shortLabel: string;
  summary: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  designation: string;
  years: string;
  duration: string;
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  index: string;
  name: string;
  issuer: string;
  track: string;
  badgeUrl: string;
  badgeScaleClass?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  stack: string;
  summary: string;
  details: string[];
  metricLabel?: string;
  demoUrl?: string;
  demoLabel?: string;
  githubUrl?: string;
}

export interface ProfileStat {
  value: string;
  label: string;
}

export const PORTFOLIO_PROFILE = {
  brandPrefix: 'the',
  brandSuffix: 'Venkatesh',
  name: 'Venkatesh Kumar',
  title: 'Cloud Security & M365 Consultant',
  email: 'thevenkatesh.in@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/thevenkatesh/',
  credlyUrl: 'https://www.credly.com/users/thevenkatesh',
  githubUrl: 'https://github.com/thevenkateshkumar',
  portfolioUrl: 'https://thevenkateshkumar.github.io',
  featuredDemoUrl: 'https://m365shield.netlify.app/',
  mediumUrl: 'https://medium.com/@thevenkateshkumar',
  totalExperience: '~4 Years (2022 – Present)',
  languages: 'English, Tamil',
  education:
    'B.Sc. Computer Science — VLB Janaki Ammal College of Arts and Science (2018 – 2021)',
  availability: 'Open for Freelance Projects & Remote Consulting',
  portraitUrl: '/assets/aistudio/VK_Designer_HD_c05b5646.png',
  heroSubtitle:
    'Microsoft 365 · Entra ID · Defender · Intune · Endpoint Defense',
  aboutParagraphs: [
    "I'm Venkatesh Kumar, a Cloud Security & M365 Consultant with nearly 4 years of active hands-on experience securing enterprise Microsoft 365 environments, managing endpoint defense at scale, and hardening identity and access controls.",
    "Across enterprise client operations at LTM and large-fleet endpoint security at Ecaps, I focus on practical tenant hardening—Entra ID governance, Defender & Intune MDM/MAM, Kaspersky Next EDR/XDR, and CIS compliance controls.",
  ],
  stats: [
    { value: '~4 Yrs', label: 'Active Experience (2022 – Present)' },
    { value: '12,500+', label: 'Endpoints Secured (EDR/XDR)' },
    { value: '92%', label: 'Microsoft Secure Score Achieved' },
    { value: '98%', label: 'Ticket Resolution Rate (25+/wk)' },
  ] satisfies ProfileStat[],
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'ltm',
    company: 'LTM',
    designation:
      'Engineer – Cloud and Infrastructure Management (L2 Microsoft 365 Support)',
    years: '2025 – Present',
    duration: '~1 Year 6 Months',
    summary:
      'Delivered L2-level Microsoft Office 365 administration, security configuration, and incident resolution for an enterprise client (under NDA).',
    highlights: [
      'Managed identity, access, and endpoint security controls across Microsoft Entra ID, Defender, Intune, SharePoint, and Teams',
      'Investigated escalated L2 tickets with strict SLA adherence and structured root-cause analysis',
      'Executed ongoing Microsoft 365 tenant hardening and access governance improvements',
    ],
  },
  {
    id: 'ecaps',
    company: 'Ecaps',
    designation: 'Technical Support Engineer',
    years: '2022 – 2025',
    duration: '~2 Years 5 Months',
    summary:
      'Deployed and monitored Kaspersky Next EDR/XDR to neutralize malware, phishing, and endpoint threats while driving Microsoft 365 security posture improvements.',
    highlights: [
      'Configured Microsoft 365 security suites (Intune MDM & Microsoft Defender), raising Microsoft Secure Score to 92%',
      'Resolved 25+ complex security and system tickets weekly with a 98% resolution rate across Windows, Linux, and macOS',
      'Designed and secured LAN/WAN network layouts for SME clients',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'sc-100',
    index: '01',
    name: 'Microsoft Certified: Cybersecurity Architect Expert (SC-100)',
    issuer: 'Microsoft',
    track: 'Expert',
    badgeUrl: '/assets/badges/sc-100.png',
    badgeScaleClass: 'max-h-[112px]',
  },
  {
    id: 'm365-admin-expert',
    index: '02',
    name: 'Microsoft 365 Certified: Administrator Expert',
    issuer: 'Microsoft',
    track: 'Expert',
    badgeUrl: '/assets/badges/m365-admin-expert.png',
    badgeScaleClass: 'max-h-[112px]',
  },
  {
    id: 'sc-300',
    index: '03',
    name: 'Microsoft Certified: Identity and Access Administrator Associate (SC-300)',
    issuer: 'Microsoft',
    track: 'Identity',
    badgeUrl: '/assets/badges/sc-300.png',
    badgeScaleClass: 'max-h-[112px]',
  },
  {
    id: 'fortinet',
    index: '04',
    name: 'Fortinet Certified Associate in Cybersecurity',
    issuer: 'Fortinet',
    track: 'Network',
    badgeUrl: '/assets/badges/fortinet-fca.png',
    badgeScaleClass: 'max-h-[96px]',
  },
  {
    id: 'ceh-v11',
    index: '05',
    name: 'Certified Ethical Hacker (CEH v11)',
    issuer: 'EC-Council',
    track: 'Offensive',
    badgeUrl: '/assets/badges/ceh-v11.png',
    badgeScaleClass: 'max-h-[98px]',
  },
];

export const KEY_PROJECTS: ProjectItem[] = [
  {
    id: 'm365-l2-ops',
    index: '01',
    name: 'Enterprise Microsoft 365 L2 Security & Operations',
    stack: 'Microsoft 365 · Entra ID · Defender · Intune · SharePoint · Teams',
    summary:
      'L2 administration, tenant hardening, Conditional Access/RBAC enforcement, and incident remediation for an enterprise client (NDA).',
    details: [
      'Enforced least-privilege RBAC and Conditional Access policies across enterprise identities',
      'Hardened SharePoint, Teams, and Defender configurations while resolving escalated L2 security incidents',
      'Maintained thorough root-cause documentation and SLA-compliant operational hygiene',
    ],
  },
  {
    id: 'cs-next-edr',
    index: '02',
    name: 'Enterprise Endpoint Security Implementation (CS-NEXT EDR ENT)',
    stack: 'Kaspersky Next EDR/XDR · Microsoft Defender · Intune · Entra ID',
    summary:
      'Rollout, onboarding, policy governance, monitoring, and threat containment across 12,500+ endpoints, alongside integrated M365 security operations.',
    metricLabel: '12,500+ Endpoints Secured',
    details: [
      'Led structured agent rollout and onboarding governance across 12,500+ corporate endpoints',
      'Tuned EDR/XDR detection policies to neutralize malware, phishing, and behavioral anomalies',
      'Coordinated endpoint security posture seamlessly with Microsoft Defender and Intune MDM',
    ],
  },
  {
    id: 'medshield-cis',
    index: '03',
    name: 'MedShield-CIS Hardening Suite',
    stack: 'Microsoft Graph API · CIS Benchmarks · Active Directory',
    summary:
      'CIS and Microsoft 365 / Active Directory compliance auditing across 15 high-impact security controls.',
    metricLabel: '15 High-Impact CIS Controls',
    demoUrl: 'https://m365shield.netlify.app/',
    demoLabel: 'Launch Live Demo',
    details: [
      'Audits tenant and Active Directory posture against 15 high-impact CIS security controls',
      'Leverages Microsoft Graph API for repeatable compliance checks and reporting',
      'Live interactive showcase deployed at m365shield.netlify.app',
    ],
  },
  {
    id: 'local-file-encryption',
    index: '04',
    name: 'Local File Encryption Utility',
    stack: 'PBKDF2HMAC · Desktop Utility · Local Security',
    summary:
      'Standalone desktop encryption tool built for secure local file protection.',
    githubUrl: 'https://github.com/thevenkateshkumar',
    details: [
      'Implements strong key derivation using PBKDF2HMAC for protecting sensitive local files',
      'Packaged as a standalone desktop executable for zero-dependency execution',
      'Designed for simple, offline-first file security workflows',
    ],
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'cloud',
    index: '01',
    title: 'Cloud & M365 Security',
    shortLabel: 'Cloud & M365',
    summary: 'Tenant hardening, identity governance, and unified endpoint & collaboration defense.',
    skills: [
      'Microsoft 365 Security',
      'Microsoft Defender',
      'Microsoft Intune (MDM/MAM)',
      'Microsoft Entra ID (RBAC, Conditional Access)',
      'SharePoint & Teams Security',
    ],
  },
  {
    id: 'hardening',
    index: '02',
    title: 'Compliance & Hardening',
    shortLabel: 'Hardening',
    summary: 'Repeatable compliance auditing and security posture hardening across M365 and AD.',
    skills: [
      'Microsoft Graph API',
      'CIS Benchmark Hardening',
      'Tenant Hardening',
      'Conditional Access Governance',
    ],
  },
  {
    id: 'endpoint',
    index: '03',
    title: 'Endpoint & Network Defense',
    shortLabel: 'Endpoint & Net',
    summary: 'Large-fleet threat containment, patching discipline, and SME network security.',
    skills: [
      'Kaspersky Next EDR/XDR',
      'Fortinet Cybersecurity',
      'Threat Monitoring & Remediation',
      'Vulnerability & Patch Management',
      'LAN/WAN Hardening',
    ],
  },
  {
    id: 'infra',
    index: '04',
    title: 'Infrastructure & ITSM',
    shortLabel: 'Infrastructure',
    summary: 'Multi-OS enterprise operations, backup resilience, and SLA-driven support.',
    skills: [
      'Azure',
      'Active Directory',
      'Windows Server',
      'Windows / Linux / macOS',
      'ServiceNow',
      'Veeam',
    ],
  },
];

export const INQUIRY_TOPICS = [
  'General Inquiry',
  'Certification advice',
  'Career Consultant',
  'Job opportunity',
  'Voucher related',
] as const;
