export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
  accentColor: 'accent' | 'blush';
}

export interface ExpertiseItem {
  index: string;
  icon: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ProjectItem {
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  imageFirst: boolean;
}

export interface ExperienceItem {
  category: string;
  role: string;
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
}

export interface ChannelItem {
  label: string;
  href: string;
  primary?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_PORTRAIT = {
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrBQXoaSPksKErkOPLW5_btmV7GU1Fm9C_uOlnDMP0163KSBnelHuATkDoy0rqy2p34q4SRsfNUcciIFt7pPT4BRz2-97mDkw0Ve5R9LLiW1ez5fdlXK8cUmdZz2XltnfL1_D2lw98YVPZJa-D1wXRVs_FR_N4zO1SYDqtGo0SRj8hGP-oSIQ7Ecg16iammZaaF_-8LaI8-xZqVzNPdzYPXdou5vfW6UEqtlNylN9vNn_Ytl6AsTXTs_',
  alt: 'Editorial portrait of Sahina Parveen, software developer and UI/UX designer',
};

export const ABOUT_STATS: StatItem[] = [
  { value: '[ — ]', label: 'Projects built', accentColor: 'accent' },
  { value: '[ — ]', label: 'Hackathons participated', accentColor: 'blush' },
  { value: '[ — ]', label: 'Awards and recognitions', accentColor: 'accent' },
  { value: '[ — ]', label: 'Technical domains explored', accentColor: 'blush' },
];

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    index: '01',
    icon: 'code',
    title: 'Full-Stack Development',
    description:
      'Building responsive web applications and scalable backend services with clean architecture and dependable data flows.',
    tags: ['React', 'JavaScript', 'TypeScript', 'Node.js', 'MongoDB', 'Firebase'],
  },
  {
    index: '02',
    icon: 'shield_lock',
    title: 'Cybersecurity',
    description:
      'Developing security-first intuition through systems exploration, network analysis, and hands-on Capture The Flag problem-solving.',
    tags: ['Linux', 'Networking', 'Security Fundamentals', 'Ethical Hacking', 'CTF Exploration'],
  },
  {
    index: '03',
    icon: 'design_services',
    title: 'UI/UX Design',
    description:
      'Crafting clear information hierarchies, interactive prototypes, and cohesive design systems that translate seamlessly to code.',
    tags: ['Figma', 'Wireframing', 'Prototyping', 'Design Systems', 'Responsive Interfaces'],
  },
  {
    index: '04',
    icon: 'terminal',
    title: 'Software Engineering',
    description:
      'Structuring maintainable codebases, designing reliable APIs, and collaborating effectively across product and engineering workflows.',
    tags: ['Problem-Solving', 'Git', 'APIs', 'Databases', 'Collaborative Dev'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    category: 'BACKEND ARCHITECTURE · CIVIC TECH',
    title: 'Apka Sikayat',
    description:
      'An AI-powered grievance management platform featuring complaint registration, automated departmental routing, real-time status tracking, and geographic insights. Contributed core backend development—structuring APIs, routing workflows, and database schemas.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBvFFGFHHaH8PbdFc3fksiVJ2XiR6xFs0-U-ouxxjIibnBYF-z3qY3dJtgDWdi96LX1KtdZyo2lFutAM5Ov-peE3fjvg_TH1HVDJRc0ctZOxdbC0qJgaglHmwOgGg2qSQavR12IHMiw1fwFFlJE3MOap_2MQJAW5an5BsTzabVj28U0lR1z7L7Z2CHTChbGzGzwwRb-qiXkDYDevLM1HmKt5bGngStdheWH4WmdOCJKdnUtWXjBLciAjLR4dWi7dA',
    imageAlt: 'Apka Sikayat AI-powered grievance management platform dashboard interface',
    tags: ['Node.js', 'MongoDB', 'REST APIs', 'AI Routing'],
    liveUrl: '#projects',
    githubUrl: '#projects',
    imageFirst: true,
  },
  {
    category: 'STARTUP CONCEPT · PRODUCT DESIGN',
    title: 'Pujo Planner',
    description:
      'A startup concept focused on improving Puja planning and organization—bringing structured itinerary mapping, route coordination, and group scheduling into a calm, accessible experience. Recognized at Jadavpur University.',
    image: '/images/pujo-planner.png',
    imageAlt: 'Pujo Planner itinerary and route planning application interface mockup',
    tags: ['React', 'UI/UX Design', 'Figma', 'Product Strategy'],
    liveUrl: '#projects',
    githubUrl: '#projects',
    imageFirst: false,
  },
  {
    category: 'RAPID PROTOTYPING · TEAM ENGINEERING',
    title: 'Hackathon Projects',
    description:
      'A collection of rapid-build software prototypes showcasing applied problem-solving, full-stack execution, and collaborative engineering under tight hackathon constraints.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCtHNjlpexvgBYu7SakqNRK-04SOoazp7EkzJE4A0MfEmalURVDDwDf16GsrMwnshCQL6ezLZ6P4QI_GHHmp6VOo0BdCmkfFhXjU_bXtJxS6zlehJFfnGu-UljvjxtyKvBouZTMC-xpAM8fkzzD_zSLv3g2q3L-R8nqUStj3TPwH0zc8rmBhgPchpVCpJuLvXs37fQX8YXW7rlJj6TgIbRFBXPu0ohF8OssP2wD9GGbyxMkclY6Yj6BUC5wOg',
    imageAlt: 'Hackathon engineering and security analytics workspace interface mockup',
    tags: ['TypeScript', 'Firebase', 'APIs', 'Open Innovation'],
    liveUrl: '#projects',
    githubUrl: '#projects',
    imageFirst: true,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    category: 'LEADERSHIP · VENTURE',
    role: 'Co-Founder — Sollvin Pvt. Ltd.',
    description:
      'Driving product direction, technical architecture, and cross-functional execution from concept to delivery.',
    dotVariant: 'filled',
  },
  {
    category: 'ENGINEERING · COMMUNITY',
    role: 'Web Development Sub-Core — Club of IgniteX',
    description:
      'Collaborating on web initiatives, mentoring peers on modern frontend and backend workflows, and shipping community platforms.',
    dotVariant: 'accent-outline',
  },
  {
    category: 'TECHNICAL · EXPLORATION',
    role: 'Blockchain Sub-Core — RCC Talkies',
    description:
      'Exploring decentralized architectures, contributing to technical discussions, and coordinating hands-on sessions.',
    dotVariant: 'outline',
  },
  {
    category: 'COMMUNICATION · EDITORIAL',
    role: 'Content Wing — RCC Talkies',
    description:
      'Shaping technical narratives, editorial copy, and clear communication for events and community publications.',
    dotVariant: 'outline',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    badge: '1st Place',
    badgeVariant: 'primary-container',
    icon: 'emoji_events',
    iconAccent: true,
    title: 'Kritanj Techno Management Fest',
    subtitle: 'Business Pitch',
  },
  {
    badge: '1st Place',
    badgeVariant: 'primary-container',
    icon: 'emoji_events',
    iconAccent: true,
    title: 'UI-Phoria',
    subtitle: 'UI/UX Redesign',
  },
  {
    badge: '3rd Place',
    badgeVariant: 'accent',
    icon: 'military_tech',
    title: 'Codeflow',
    subtitle: 'Open Innovation',
  },
  {
    badge: 'Top 20',
    badgeVariant: 'neutral',
    icon: 'verified',
    title: 'Codeflow — Chakravyuh 2.0',
    subtitle: 'Competitive Engineering & Problem Solving',
  },
  {
    badge: 'Startup Idea',
    badgeVariant: 'neutral',
    icon: 'lightbulb',
    title: 'Syncronicity 2.0',
    subtitle: 'Jadavpur University Startup Idea',
  },
  {
    badge: 'Recognition',
    badgeVariant: 'neutral',
    icon: 'workspace_premium',
    title: 'Pujo Planner',
    subtitle: 'Jadavpur University Startup Idea Recognition',
  },
];

export const CONTACT_CHANNELS: ChannelItem[] = [
  { label: 'Email', href: '#contact', primary: true },
  { label: 'LinkedIn', href: '#contact' },
  { label: 'GitHub', href: '#contact' },
  { label: 'Instagram', href: '#contact' },
];
