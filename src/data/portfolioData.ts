export const CV_PATH = '/Eyad-Ayoub-Resume.pdf';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/tensi4';
export const GITHUB_URL = 'https://github.com/Tensii';

export const ABOUT_TEXT = [
  'Penetration tester with four years of professional offensive security experience across web, mobile, API, network, and thick client environments. Recognized in bug bounty programs at Google, Sony, IBM, Pfizer, and Epic Games.',
  'Android security specialist with expertise in dynamic instrumentation, APK reverse engineering, and exploit development. Currently leading a government security engineering team in Eastern Province, Saudi Arabia.',
];

export type HofItem = {
  name: string;
  /** Leave out when there is no official logo: the company's initial is shown instead. */
  logo?: string;
};

export const HOF_ITEMS: HofItem[] = [
  { name: 'Google VRP', logo: '/icons/si-google.svg' },
  { name: 'Sony', logo: '/icons/si-sony.svg' },
  { name: 'IBM', logo: '/icons/si-ibm.svg' },
  { name: 'Epic Games', logo: '/icons/si-epicgames.svg' },
  { name: 'Pfizer', logo: '/pfizer.svg' },
  { name: 'TIDAL', logo: '/icons/si-tidal.svg' },
  { name: 'Grammarly', logo: '/icons/si-grammarly.svg' },
  { name: 'Marriott', logo: '/icons/si-marriott.svg' },
  { name: 'SHEIN', logo: '/icons/i8-shein.png' },
  { name: 'JetBlue', logo: '/icons/si-jetblue.svg' },
  { name: 'Global', logo: '/global.png' },
  { name: 'Nominet' },
  { name: 'Montea' },
];

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'hof', label: 'Hall of Fame' },
  { id: 'certs', label: 'Certifications' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const EXPERIENCE_DATA = [
  {
    company: 'Eastern Province Eamana',
    role: 'Cyber Security Engineer',
    date: '2025/01 – Present',
    summary:
      'Leading a government security engineering team in Eastern Province, Saudi Arabia, overseeing security operations for critical infrastructure.',
    points: [
      'Led a team of engineers to manage security posture and operational priorities across the organization.',
      'Directed security assessments and technical decision-making for complex escalations.',
      'Improved internal security workflows and reporting quality across various government engagements.',
    ],
    tags: ['Leadership', 'Security Engineering', 'GovSec', 'Risk Management'],
  },
  {
    company: 'CyberGulf',
    role: 'Penetration Tester',
    date: '2024/09 – 2024/12',
    summary:
      'Delivered web/mobile/API security testing engagements and helped standardize testing processes and client scoping.',
    points: [
      'Performed penetration testing on Web, Mobile, and API targets across multiple clients.',
      'Created internal guidelines to standardize testing methodology and reporting.',
      'Bridged technical team and sales to ensure accurate scope and expectations.',
    ],
    tags: ['Web', 'Mobile', 'API', 'Reporting'],
  },
  {
    company: 'Pentix',
    role: 'Cybersecurity Consultant',
    date: '2024/02 – 2025/02',
    summary:
      'Consulted on multi-surface security assessments, focusing on actionable remediation and measurable risk reduction.',
    points: [
      'Assessed Web, Mobile, API, Network, and Thick Client applications.',
      'Translated findings into clear remediation plans for dev/infra teams.',
      'Researched emerging threats to keep testing coverage current.',
    ],
    tags: ['Assessments', 'Threat Research', 'Remediation'],
  },
  {
    company: 'Resecurity',
    role: 'Security Researcher',
    date: '2022/12 – 2023/12',
    summary:
      'Conducted vulnerability identification and audits with a focus on intelligence-driven research and automation.',
    points: [
      'Identified vulnerabilities using cyber intelligence techniques and testing.',
      'Conducted network/security audits and documented risks and mitigations.',
      'Automated scanning to surface potential security threats at scale.',
    ],
    tags: ['Research', 'Automation', 'Auditing'],
  },
];

export const PROJECTS_DATA = [
  {
    name: 'BreachPilot',
    desc: 'AI-assisted recon-to-exploit orchestrator. It takes a target from surface discovery to targeted vulnerability verification, and filters out hardening noise to focus on real exploit candidates.',
    tags: ['Go', 'AI-assisted', 'Automation', 'Exploit verification'],
    github: 'https://github.com/Tensii/BreachPilot',
  },
  {
    name: 'reconHarvest',
    desc: 'Modular Python reconnaissance framework for automated target mapping, subdomain discovery, and surface area analysis across large-scale environments.',
    tags: ['Python', 'Recon', 'Attack surface mapping'],
    github: 'https://github.com/Tensii/reconHarvest-PythonV',
  },
];

export const CERTIFICATIONS_DATA = [
  {
    name: 'eMAPT',
    sub: 'Mobile Application Penetration Tester',
    href: 'https://certs.ine.com/7b65c7a0-4871-4292-8382-fe277a260ff2#acc.KcR2LF31',
  },
  {
    name: 'CAP',
    sub: 'Certified Application Security Practitioner',
    href: 'https://candidate.speedexam.net/certificate.aspx?SSTATE=am4131EniU8ntjp4bO5mXT4EbN2w6ECBRx7UCNm238DyGAghx9RMsz3v1htXv/Yr9NBh+TRqvhUkq/rY7/vNU9PJ0DDqOvdgkhd6d+vkK94=',
  },
  {
    name: 'ACE',
    sub: 'API Certified Expert',
    href: 'https://www.credly.com/badges/652d0952-4835-46b1-a63d-b4e4cea1cfe1/public_url',
  },
];

export const SKILLS_DATA = [
  {
    group: 'Testing',
    items: [
      'Web applications',
      'Mobile (Android)',
      'APIs',
      'Networks',
      'Active Directory',
      'Thick clients',
      'Vulnerability assessment',
      'Security auditing',
    ],
  },
  {
    group: 'Android tooling',
    items: ['Frida', 'MobSF', 'Drozer', 'APKTool', 'JADX'],
  },
  {
    group: 'Web and network tooling',
    items: [
      'Burp Suite',
      'OWASP ZAP',
      'Nuclei',
      'FFUF',
      'SQLMap',
      'Metasploit',
      'Nmap',
      'Wireshark',
      'BloodHound',
      'Kali Linux',
    ],
  },
  {
    group: 'Programming',
    items: ['Go', 'Python', 'Bash', 'PowerShell', 'C/C++', 'Java', 'JavaScript'],
  },
];

export const CONTACT_DATA = [
  {
    label: 'Email',
    value: 'tensi4@protonmail.com',
    href: 'mailto:tensi4@protonmail.com',
  },
  {
    label: 'Phone',
    value: '+966 53 399 1872',
    href: 'tel:+966533991872',
  },
  {
    label: 'LinkedIn',
    value: 'in/tensi4',
    href: LINKEDIN_URL,
  },
  {
    label: 'GitHub',
    value: 'Tensii',
    href: GITHUB_URL,
  },
];
