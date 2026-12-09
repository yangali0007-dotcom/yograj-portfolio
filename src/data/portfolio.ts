export type SkillProficiency = 'proficient' | 'learning';

export interface SkillItem {
  name: string;
  level: SkillProficiency;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: SkillItem[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  highlights: string[];
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  isPlaceholder?: boolean;
}

export interface ActivityEntry {
  id: string;
  role: string;
  context: string;
  period: string;
  category: string;
  description: string;
}

export interface SocialLink {
  id: 'email' | 'github' | 'linkedin' | 'instagram';
  label: string;
  displayValue: string;
  href: string;
  placeholderNote?: string;
}

export const HERO_VISUAL_PATH = '/src/assets/images/hero_data_prism_1796784739032.jpg';

export const profile = {
  name: 'Yograj Yangali',
  headline: 'Building Ideas Into Digital Products.',
  description:
    "I'm a Data Science student exploring software development, AI, automation and entrepreneurship. I enjoy turning real-world problems into useful digital solutions.",
  location: 'Mumbai, India',
  email: 'yangali0007@gmail.com',
  roleSummary: 'First-Year BSc Data Science Student · Aspiring Software Developer & Entrepreneur',
  rotatingInterests: [
    'Data Science & Analytics',
    'Software Development',
    'AI & Workflow Automation',
    'Digital Product Entrepreneurship',
  ],
  aboutParagraphs: [
    'I am a first-year BSc Data Science student at KES Shroff College in Mumbai with a strong curiosity for how code, data, and thoughtful product design solve everyday problems.',
    'Right now, I am building a solid engineering foundation across Python, SQL, data analysis, and modern web development while exploring how AI tools and automation can streamline workflows for students and small businesses.',
    'Beyond coursework, I think like a builder and aspiring entrepreneur—taking observations from campus life and local businesses and shaping them into structured software concepts like PocketPilot, StudyPilot AI, and Routiva.',
  ],
  aboutPrinciples: [
    {
      index: '01',
      title: 'Problem-First Thinking',
      detail: 'Starting with real everyday friction faced by students and local businesses before writing code.',
    },
    {
      index: '02',
      title: 'Structured Data Foundations',
      detail: 'Applying Python, SQL, and analytical thinking to design clean, reliable digital systems.',
    },
    {
      index: '03',
      title: 'Consistent Learning Velocity',
      detail: 'Learning in public through hands-on experiments across web development, AI workflows, and product design.',
    },
  ],
  resumePdfUrl: '', // Add "/resume.pdf" after placing your PDF in the /public folder
};

export const socialLinks: SocialLink[] = [
  {
    id: 'email',
    label: 'Email',
    displayValue: 'yangali0007@gmail.com',
    href: 'mailto:yangali0007@gmail.com',
  },
  {
    id: 'github',
    label: 'GitHub',
    displayValue: 'Add GitHub URL',
    href: '',
    placeholderNote: 'GitHub profile URL not linked yet. Update socialLinks in src/data/portfolio.ts with your GitHub profile.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    displayValue: 'Add LinkedIn URL',
    href: '',
    placeholderNote: 'LinkedIn profile URL not linked yet. Update socialLinks in src/data/portfolio.ts with your LinkedIn profile.',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    displayValue: 'Add Instagram URL',
    href: '',
    placeholderNote: 'Instagram profile URL not linked yet. Update socialLinks in src/data/portfolio.ts with your Instagram handle.',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    summary: 'Core languages used for logic, scripting, and structured database queries.',
    skills: [
      { name: 'Python', level: 'proficient' },
      { name: 'SQL', level: 'proficient' },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    summary: 'Exploring datasets, quantitative reasoning, and Python numerical libraries.',
    skills: [
      { name: 'Data Analysis', level: 'proficient' },
      { name: 'NumPy', level: 'learning' },
      { name: 'Pandas', level: 'learning' },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    summary: 'Structuring responsive interfaces and expanding interactive frontend skills.',
    skills: [
      { name: 'HTML', level: 'proficient' },
      { name: 'CSS', level: 'proficient' },
      { name: 'JavaScript', level: 'learning' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    summary: 'Everyday developer environment for version control and clean authoring.',
    skills: [
      { name: 'Git', level: 'proficient' },
      { name: 'GitHub', level: 'proficient' },
      { name: 'VS Code', level: 'proficient' },
    ],
  },
  {
    id: 'other',
    title: 'Product & Mindset',
    summary: 'Combining modern AI workflows with practical business and problem-solving habits.',
    skills: [
      { name: 'AI Tools', level: 'proficient' },
      { name: 'Problem-Solving', level: 'proficient' },
      { name: 'Entrepreneurship', level: 'proficient' },
    ],
  },
];

export const educationList: EducationEntry[] = [
  {
    degree: 'BSc Data Science',
    institution: 'KES Shroff College',
    location: 'Mumbai, India',
    period: 'First Year · Present',
    status: 'Currently Enrolled',
    highlights: [
      'Core undergraduate foundation in Python programming, relational databases (SQL), and statistical thinking.',
      'Hands-on exploration of data analysis workflows using NumPy and Pandas alongside web development fundamentals.',
      'Active participation in academic project building and campus technology discussions.',
    ],
  },
];

/**
 * Certifications Data
 * Replace placeholder entries below with your completed certificates,
 * issuing organizations, dates, and optional verification URLs.
 */
export const certifications: CertificationEntry[] = [
  {
    id: 'cert-python-data',
    name: 'Python & Data Analysis Track',
    issuer: 'Issuing Organization (Placeholder — Update in portfolio.ts)',
    date: 'In Progress',
    credentialUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'cert-sql-foundations',
    name: 'SQL & Relational Databases',
    issuer: 'Issuing Organization (Placeholder — Update in portfolio.ts)',
    date: 'Upcoming / Add Date',
    credentialUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'cert-ai-entrepreneurship',
    name: 'Entrepreneurship & Applied AI Programme',
    issuer: 'Issuing Organization (Placeholder — Update in portfolio.ts)',
    date: 'Upcoming / Add Date',
    credentialUrl: '',
    isPlaceholder: true,
  },
];

export const activities: ActivityEntry[] = [
  {
    id: 'entrepreneurial-programmes',
    role: 'Student Entrepreneurial Programmes & Ideation',
    context: 'Campus & Self-Initiated Ventures · Mumbai',
    period: 'Ongoing',
    category: 'Entrepreneurship',
    description:
      'Participating in entrepreneurial learning initiatives and validating practical digital product ideas—exploring student finance, study workflows, travel planning, and small-business tooling.',
  },
  {
    id: 'college-projects',
    role: 'College Projects & Technical Coursework',
    context: 'KES Shroff College · BSc Data Science',
    period: 'First Year',
    category: 'Academic Projects',
    description:
      'Designing structured coursework exercises and independent prototypes using Python, SQL, HTML, and CSS to connect classroom data science theory with usable software interfaces.',
  },
  {
    id: 'ai-automation-exploration',
    role: 'AI Workflows & Independent Product Research',
    context: 'Personal Lab · Independent Learning',
    period: 'Ongoing',
    category: 'Technology & AI',
    description:
      'Experimenting with modern AI tools, automation patterns, and small-business digital workflows—documenting concepts like StudyPilot AI and PixoraAI for future engineering builds.',
  },
];
