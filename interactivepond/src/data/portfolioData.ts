export type FolderId =
  | 'projects'
  | 'experience'
  | 'certificates'
  | 'awards'
  | 'education'
  | 'about_pptx'
  | 'resume_pdf';

export interface DesktopItemMeta {
  id: FolderId;
  label: string;
  kind: 'folder' | 'pptx' | 'pdf';
  color: string;
  accent: string;
  subtitle: string;
}

export const DESKTOP_ITEMS: DesktopItemMeta[] = [
  {
    id: 'projects',
    label: 'Projects',
    kind: 'folder',
    color: '#60a5fa',
    accent: '#1d4ed8',
    subtitle: 'Featured builds & previews',
  },
  {
    id: 'resume_pdf',
    label: 'resume.pdf',
    kind: 'pdf',
    color: '#f87171',
    accent: '#b91c1c',
    subtitle: 'Curriculum Vitae',
  },
  {
    id: 'about_pptx',
    label: 'about_me.pptx',
    kind: 'pptx',
    color: '#fb923c',
    accent: '#c2410c',
    subtitle: 'Interactive slide deck',
  },
  {
    id: 'experience',
    label: 'Experience',
    kind: 'folder',
    color: '#60a5fa',
    accent: '#5b21b6',
    subtitle: 'Internships & leadership',
  },
  {
    id: 'certificates',
    label: 'Certificates',
    kind: 'folder',
    color: '#60a5fa',
    accent: '#0369a1',
    subtitle: 'Verified credentials',
  },
  {
    id: 'awards',
    label: 'Awards',
    kind: 'folder',
    color: '#60a5fa',
    accent: '#b45309',
    subtitle: 'Honors & hackathons',
  },
  {
    id: 'education',
    label: 'Education',
    kind: 'folder',
    color: '#60a5fa',
    accent: '#be185d',
    subtitle: 'Academic background',
  },
];

export const TECH_STACK_CATEGORIES = [
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Vite'],
  },
  {
    category: 'Programming',
    items: ['Python', 'TypeScript', 'Java', 'C++', 'SQL'],
  },
  {
    category: 'Styling',
    items: ['Tailwind CSS', 'CSS3', 'WebGL', 'Canvas 2D'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'FastAPI', 'Express', 'Supabase'],
  },
  {
    category: 'Security & AI',
    items: ['PyTorch', 'LLM Guardrails', 'AppSec', 'Burp Suite'],
  },
  {
    category: 'Database',
    items: ['PostgreSQL', 'MongoDB', 'MySQL'],
  },
  {
    category: 'Dev Tools',
    items: ['Git', 'GitHub', 'Docker', 'Postman', 'Figma', 'VS Code'],
  },
];

export const PHOTO_GALLERY = [
  {
    id: 'pond-night',
    title: 'Moonlit Enchanted Pond',
    album: 'Pond',
    date: 'Dec 2026',
    caption: 'WebGL water ripples and fireflies at night.',
    gradient: 'from-[#062033] via-[#0d3b4c] to-[#1b5f7a]',
    badge: 'WebGL',
  },
  {
    id: 'pond-day',
    title: 'Sunlit Koi & Lily Pads',
    album: 'Pond',
    date: 'Dec 2026',
    caption: 'Daylight pond mode with koi fish and floating blossoms.',
    gradient: 'from-[#38bdf8] via-[#7dd3fc] to-[#a7f3d0]',
    badge: 'Canvas 2D',
  },
  {
    id: 'hackathon',
    title: 'Security & AI Hackathon',
    album: 'Moments',
    date: 'Nov 2026',
    caption: '1st place build — autonomous threat-detection assistant.',
    gradient: 'from-[#4c1d95] via-[#7c3aed] to-[#f472b6]',
    badge: '1st Place',
  },
  {
    id: 'smu-campus',
    title: 'SMU Campus Days',
    album: 'Moments',
    date: 'Oct 2026',
    caption: 'Building systems & late-night matcha sessions in Singapore.',
    gradient: 'from-[#0f766e] via-[#14b8a6] to-[#fde68a]',
    badge: 'Singapore',
  },
];

export const portfolioContent = {
  about: {
    headline: 'Hi, I’m Muskan',
    role: 'Builder · Secure & Intelligent Systems',
    location: 'Singapore',
    slides: [
      {
        title: '01 · Who I Am',
        subtitle: 'Muskan · Singapore Management University',
        points: [
          'Passionate about building secure, intelligent, and delightfully interactive systems.',
          'Combining low-level security engineering with playful, human-centered interfaces.',
        ],
      },
      {
        title: '02 · What I Build',
        subtitle: 'Security · AI · Interactive Web',
        points: [
          'LLM guardrails, automated vulnerability triage, and network flow visualizers.',
          'Real-time WebGL shaders and retro-computing experiences like MuskanOS.',
        ],
      },
      {
        title: '03 · Beyond Code',
        subtitle: 'Hackathons · Design · Curiosity',
        points: [
          'Love blending cozy aesthetics, pixel art, and thoughtful software craftsmanship.',
          'Always open to internships, research collaborations, and ambitious builds.',
        ],
      },
    ],
  },
  projects: [
    {
      title: 'Interactive Pond & MuskanOS',
      year: '2026',
      previewTheme: 'pond' as const,
      highlight: 'WebGL Shaders · Retro OS',
      tags: ['React', 'WebGL', 'Canvas 2D', 'TypeScript'],
      description:
        'A living digital pond built with custom water ripple shaders, koi fish, floating flora, fireflies, and day/night lighting—transitioning into this cozy retro-pixel operating system.',
      link: 'https://github.com/MuskanDhamuria/interactivepond',
    },
    {
      title: 'Sentinel AI Guard',
      year: '2026',
      previewTheme: 'sentinel' as const,
      highlight: 'LLM Security · Real-Time',
      tags: ['Python', 'LLM Security', 'FastAPI'],
      description:
        'Prompt-injection & anomalous payload detector for enterprise AI workflows with real-time telemetry, policy enforcement, and audit trails.',
      link: 'https://github.com/MuskanDhamuria',
    },
    {
      title: 'PacketLens Visualizer',
      year: '2025',
      previewTheme: 'packet' as const,
      highlight: 'Network Forensics · Graph UI',
      tags: ['TypeScript', 'Network Security', 'D3'],
      description:
        'Interactive browser-based network flow inspector for spotting lateral movement, unusual DNS tunneling patterns, and anomalous traffic spikes.',
      link: 'https://github.com/MuskanDhamuria',
    },
  ],
  experience: [
    {
      role: 'Security & AI Engineering Intern',
      org: 'Tech / Security Team',
      period: '2026 – Present',
      highlights: [
        'Built automated vulnerability triage scripts and threat-modeling dashboards.',
        'Developed LLM-assisted code review checks integrated into CI/CD pipelines.',
      ],
    },
    {
      role: 'Software Engineering Intern',
      org: 'Product Engineering',
      period: '2025',
      highlights: [
        'Shipped responsive React + TypeScript features with strict accessibility and performance budgets.',
        'Collaborated across design and backend teams to reduce API latency by 30%.',
      ],
    },
  ],
  certificates: [
    {
      name: 'AWS Certified Cloud Practitioner / Security Specialty',
      issuer: 'Amazon Web Services',
      year: '2026',
      credentialId: 'Verified Credential',
    },
    {
      name: 'Certified Ethical Hacker / Practical AppSec',
      issuer: 'Security Training',
      year: '2025',
      credentialId: 'Verified Credential',
    },
    {
      name: 'Deep Learning Specialization',
      issuer: 'DeepLearning.AI',
      year: '2025',
      credentialId: 'Verified Credential',
    },
  ],
  awards: [
    {
      title: 'Hackathon Winner — Best Security & AI Solution',
      org: 'University / Industry Hackathon',
      year: '2026',
      detail: 'Awarded 1st place for building an autonomous threat-detection assistant in 24 hours.',
    },
    {
      title: 'Dean’s List / Academic Excellence',
      org: 'Singapore Management University',
      year: '2025',
      detail: 'Recognized for top academic standing in Computing & Information Systems.',
    },
  ],
  education: [
    {
      school: 'Singapore Management University (SMU)',
      degree: 'B.Sc. in Computer Science / Information Systems',
      period: '2023 – 2027',
      focus: 'Focus on Cybersecurity, Artificial Intelligence & Software Engineering.',
    },
  ],
  contact: {
    name: 'Muskan',
    title: 'Builder · Secure & Intelligent Systems',
    email: 'muskan@example.com',
    linkedin: 'https://www.linkedin.com/in/muskan',
    github: 'https://github.com/MuskanDhamuria',
    location: 'Singapore',
    university: 'Singapore Management University',
    note: 'Open to internships, research collaborations, and interesting engineering problems!',
  },
};
