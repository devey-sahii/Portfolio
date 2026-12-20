export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: string;
}

export interface StatItem {
  value: string;
  label: string;
  accentColor: 'accent' | 'blush';
}

export interface SkillItem {
  name: string;
  icon: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  direction: 'left' | 'right';
  durationSeconds: number;
  items: SkillItem[];
}

export interface ProjectItem {
  number?: string;
  category: string;
  title: string;
  description: string;
  contributions: string[];
  image: string;
  imageAlt: string;
  tags: string[];
  liveUrl: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  category: string;
  role: string;
  duration?: string;
  description: string;
  dotVariant: 'filled' | 'accent-outline' | 'outline';
}

export interface AchievementItem {
  badge: string;
  badgeVariant: 'primary-container' | 'accent' | 'neutral';
  icon: string;
  iconAccent?: boolean;
  title: string;
  subtitle: string;
  year?: string;
  image?: string;
  imageAlt?: string;
}

export interface ChannelItem {
  label: string;
  href: string;
  primary?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME', href: '#home', icon: 'home' },
  { id: 'about', label: 'ABOUT', href: '#about', icon: 'person' },
  { id: 'achievements', label: 'ACHIEVEMENTS', href: '#achievements', icon: 'emoji_events' },
  { id: 'experience', label: 'EXPERIENCE', href: '#experience', icon: 'work_outline' },
  { id: 'expertise', label: 'SKILLS', href: '#expertise', icon: 'code' },
  { id: 'projects', label: 'PROJECTS', href: '#projects', icon: 'folder_open' },
  { id: 'contact', label: 'CONTACT', href: '#contact', icon: 'mail' },
];

export const ABOUT_STATS: StatItem[] = [
  { value: '2', label: 'PROJECTS BUILT', accentColor: 'accent' },
  { value: '5', label: 'HACKATHONS PARTICIPATED', accentColor: 'blush' },
  { value: '4', label: 'AWARDS AND RECOGNITIONS', accentColor: 'accent' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'cybersecurity',
    label: '01 — CYBERSECURITY',
    direction: 'left',
    durationSeconds: 34,
    items: [
      { name: 'Linux', icon: 'linux' },
      { name: 'Bash / Terminal', icon: 'bash' },
      { name: 'Computer Networking', icon: 'networking' },
      { name: 'Nmap', icon: 'nmap' },
      { name: 'Wireshark', icon: 'wireshark' },
      { name: 'Burp Suite', icon: 'burp-suite' },
      { name: 'OWASP', icon: 'owasp' },
      { name: 'CTF / TryHackMe', icon: 'ctf' },
    ],
  },
  {
    id: 'frontend',
    label: '02 — FRONTEND',
    direction: 'right',
    durationSeconds: 40,
    items: [
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'React', icon: 'react' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'Vite', icon: 'vite' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
    ],
  },
  {
    id: 'ui-ux-design',
    label: '03 — UI/UX DESIGN',
    direction: 'left',
    durationSeconds: 36,
    items: [
      { name: 'Figma', icon: 'figma' },
      { name: 'FigJam', icon: 'figjam' },
      { name: 'Google Stitch', icon: 'stitch' },
      { name: 'Wireframing', icon: 'wireframing' },
      { name: 'Prototyping', icon: 'prototyping' },
      { name: 'Design Systems', icon: 'design-systems' },
      { name: 'Responsive Design', icon: 'responsive' },
      { name: 'User Research', icon: 'user-research' },
      { name: 'Interface Design', icon: 'interface-design' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    category: 'FRONTEND ENGINEERING · DIGITAL PRODUCT EXPERIENCE',
    title: 'SOLLVIN',
    description:
      "Designed and developed the frontend of Sollvin's digital presence, translating its brand identity into a responsive, modern web experience. Built structured service showcases, interactive sections and intuitive navigation to communicate the company's digital capabilities and strengthen its online identity.",
    contributions: [
      'Frontend Architecture',
      'Responsive Interface Development',
      'Interactive UI Components',
      'Brand-led Digital Experience',
    ],
    image: '/images/sollvin-preview.png',
    imageAlt: 'Sollvin digital product experience website homepage preview',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://www.sollvin.in/',
  },
  {
    number: '02',
    category: 'E-COMMERCE · WEB EXPERIENCE',
    title: 'ITIKA OPTICS',
    description:
      'Designed and built a modern e-commerce storefront for Itika Optics & Time Centre, showcasing eyeglasses, sunglasses, prescription lenses, and luxury watches with product discovery, search, and online eye-test appointment booking.',
    contributions: [
      'Storefront UI Architecture',
      'Product & Category Browsing',
      'Search & Cart Experience',
      'Eye Test Booking Flow',
    ],
    image: '/images/itika-optics-preview.png',
    imageAlt: 'Itika Optics & Time Centre e-commerce website homepage preview',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    liveUrl: 'https://itika-optics.vercel.app/',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    category: 'LEADERSHIP · VENTURE',
    role: 'Co-Founder — Sollvin Pvt. Ltd.',
    duration: '2026 – Present',
    description:
      'Driving product direction, technical architecture, and cross-functional execution from concept to delivery.',
    dotVariant: 'filled',
  },
  {
    category: 'EDITORIAL · COMMUNITY',
    role: 'Content Wing Subcore — RCC Talkies',
    duration: '2026 – Present',
    description:
      'Leading content strategy, editorial direction, and community storytelling across events and publications.',
    dotVariant: 'accent-outline',
  },
  {
    category: 'COMMUNICATION · EDITORIAL',
    role: 'Content Wing, Editorial Team — RCC Talkies',
    duration: '2025 – 2026',
    description:
      'Shaping technical narratives, editorial copy, and clear communication for events and community publications.',
    dotVariant: 'outline',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    badge: '3rd Place',
    badgeVariant: 'accent',
    icon: 'military_tech',
    iconAccent: true,
    title: 'Codeflow — SHREY',
    subtitle: "Open Innovation Track, St. Thomas' College of Engineering",
    image: '/Achievements/Codeflow.jpeg',
    imageAlt: "3rd Place at Codeflow — SHREY Open Innovation Track, St. Thomas' College of Engineering",
  },
  {
    badge: 'Runner-up',
    badgeVariant: 'primary-container',
    icon: 'emoji_events',
    iconAccent: true,
    title: 'Deadline Diaries',
    subtitle: 'Loreto College',
    image: '/Achievements/Deadline Diaries.jpg',
    imageAlt: 'Runner-up trophy for Deadline Diaries at Loreto College',
  },
  {
    badge: 'Top 20',
    badgeVariant: 'neutral',
    icon: 'verified',
    title: 'Hack to Hire Ideathon',
    subtitle: 'GDG On Campus FIEM',
    image: '/Achievements/Hack-to-Hire Ideathon.png',
    imageAlt: 'Hack to Hire Ideathon certificate hosted by GDG On Campus FIEM',
  },
  {
    badge: 'Top 100 Performer',
    badgeVariant: 'accent',
    icon: 'workspace_premium',
    title: 'Study Jam – Google Cloud',
    subtitle: 'GDG on Campus RCCIIT',
    image: '/Achievements/Top 100 Studyjam.png',
    imageAlt: 'Top 100 Performer certificate for Study Jam – Google Cloud by GDG on Campus RCCIIT',
  },
  {
    badge: 'Participant',
    badgeVariant: 'neutral',
    icon: 'code',
    title: 'Webverse',
    subtitle: 'GDG On Campus RCCIIT',
    image: '/Achievements/Webverse.png',
    imageAlt: 'Webverse certificate organized by GDG On Campus RCCIIT',
  },
  {
    badge: 'Participant',
    badgeVariant: 'neutral',
    icon: 'terminal',
    title: 'Cipher 8.0',
    subtitle: 'RCC Techz, RCCIIT',
    image: '/Achievements/Cipher.png',
    imageAlt: 'Cipher 8.0 certificate organized by RCC Techz, RCCIIT',
  },
];

export const CONTACT_EMAIL = 'sahina.parveen2505@gmail.com';
export const GMAIL_WEB_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`;
export const MAILTO_EMAIL_URL = `mailto:${CONTACT_EMAIL}`;

/**
 * Returns `mailto:` on mobile/touch devices so tapping Email opens the native
 * mail app's compose screen instead of mobile web `mail.google.com`, and the
 * Gmail web compose URL on desktop browsers.
 */
export function getEmailHref(): string {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return GMAIL_WEB_COMPOSE_URL;
  }
  const isMobile =
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
    (window.matchMedia?.('(hover: none) and (pointer: coarse)').matches ?? false);
  return isMobile ? MAILTO_EMAIL_URL : GMAIL_WEB_COMPOSE_URL;
}

export const CONTACT_CHANNELS: ChannelItem[] = [
  { label: 'Email', href: getEmailHref() },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sahina-parveen-522a41396/' },
  { label: 'GitHub', href: 'https://github.com/devey-sahii' },
  { label: 'Instagram', href: 'https://www.instagram.com/gentlestorm__/' },
];
