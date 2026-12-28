export interface ProjectItem {
  id: string;
  tabTitle: string;
  domain: string;
  theme: 'burgundy' | 'violet' | 'mint' | 'blush' | 'retroBlue' | 'emerald' | 'midnight';
  eyebrow?: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaUrl: string;
  codeUrl?: string;
  metrics: { value: string; label: string }[];
  sectionTitle: string;
  sectionBody: string;
  tags: string[];
  accentColor: string;
}

export interface ToolCategory {
  title: string;
  items: string;
}

export interface NotificationLink {
  id: string;
  app: string;
  title: string;
  subtitle: string;
  time: string;
  url: string;
  bgColor: string;
  iconKey: 'github' | 'linkedin' | 'mail' | 'x' | 'threads' | 'instagram';
}

export const PORTFOLIO_DATA = {
  profile: {
    firstName: 'Muskan',
    fullName: 'Muskan Dhamuria',
    handle: '@muskandhamuria',
    orgTitle: 'Manthropic',
    orgSubtitle: 'SMU · Singapore',
    idNumber: 'MDM-2027',
    badgeSubtitle: 'CS & AI · Class of 2027',
    tagline: 'Building beyond the model.',
    roles: 'AI Engineer, Software Engineer',
    openTo: 'Internships and freelance',
    availability: 'Monday to Friday',
    statusTitle: 'Student',
    statusSubtitle: '3rd year',
    locationTag: 'SMU · SG',
    email: 'muskandhamuria3k@gmail.com',
    resumeUrl: '#',
    bio: `I study Computer Science at Singapore Management University, and I like the whole climb: raw data, a model that holds up, and a product people can actually use. On the research side, I take models apart to see why they work. I plan the projects as well as build them. And when I look up, I wonder what machine learning could do in space.`,
  },

  experience: {
    title: 'experience',
    entries: [
      {
        org: 'FlyRank AI',
        role: 'ML Engineering Intern',
        date: 'Jun – Aug 2026',
        description:
          'I trained a model to spot web pages losing views on Google, then tested it on clients it had never seen.',
      },
    ],
    hackathonsTitle: '5 hackathons',
    hackathonsSubtitle: 'Consistent competitor',
    hackathons: [
      'Chosen for AppCon 2026 AI Matsuri',
      'UNESCO Youth Hackathon 2026',
      'SMU .Hack Hackathon',
      'FinTech & GenAI Hackathon',
      'CodeKaze',
    ],
  },

  organizations: {
    title: 'organizations',
    entries: [
      {
        name: 'SMU AI Builders Circle',
        role: 'Off-Campus Director',
        date: 'Jul 2026 – now',
        description: 'I run our events outside campus: logistics, partners and planning.',
      },
      {
        name: 'Events Production Coordinator',
        role: 'Student Tech Collective',
        date: 'Jul 2025 – Jul 2026',
        description: 'I planned and ran our events for a year, then became director.',
      },
    ],
  },

  education: {
    title: 'school & certificates',
    degree: {
      school: 'BS Computer Science',
      track: 'Machine Learning · 3rd year',
      date: '2024 – now',
      bullets: [
        "Consistent Dean's Lister",
        'SMU Merit Scholar (Academic Excellence Benefit)',
      ],
    },
    certificates: {
      issuer: 'Anthropic',
      summary: '14 Claude course badges',
      date: 'Aug 2026',
      bullets: [
        'Building with the Claude API',
        'Claude Platform 101',
        'Claude Code in action',
        'AI Fluency for builders',
        'and 10 more',
      ],
    },
  },

  sayHello: {
    title: 'say hello!',
    body: 'Need an intern, a freelancer or a hackathon teammate? Message me.',
    cta: 'pick up my phone →',
  },

  tools: [
    { title: 'Languages', items: 'Python, Java, JavaScript, TypeScript, Rust' },
    { title: 'Web and apps', items: 'React, Next.js, Vite, Tailwind CSS, Tauri, HTML, CSS' },
    { title: 'Servers', items: 'Node.js, Express, Fastify, FastAPI, Flask' },
    { title: 'Databases', items: 'MySQL, Supabase, MongoDB, Neo4j, DuckDB, SQLite' },
    { title: 'AI and data', items: 'scikit-learn, pandas, NumPy, MediaPipe, Streamlit, Jupyter' },
    { title: 'Design', items: 'Figma, Adobe Creative Suite' },
    { title: 'Code and hosting', items: 'Git, GitHub, Vercel' },
  ] as ToolCategory[],

  links: [
    {
      id: 'github',
      app: 'GitHub',
      title: 'GitHub',
      subtitle: 'See the code behind my projects',
      time: 'now',
      url: 'https://github.com/MuskanDhamuria',
      bgColor: '#24292f',
      iconKey: 'github',
    },
    {
      id: 'linkedin',
      app: 'LinkedIn',
      title: 'LinkedIn',
      subtitle: 'See my experience and connect',
      time: '5m ago',
      url: 'https://linkedin.com',
      bgColor: '#0a66c2',
      iconKey: 'linkedin',
    },
    {
      id: 'mail',
      app: 'Email',
      title: 'Mail',
      subtitle: 'Need an intern? Email me',
      time: '23m ago',
      url: 'mailto:muskandhamuria3k@gmail.com',
      bgColor: '#2b7bf6',
      iconKey: 'mail',
    },
    {
      id: 'x',
      app: 'X',
      title: 'X',
      subtitle: 'Follow me on X',
      time: '50m ago',
      url: 'https://x.com',
      bgColor: '#111111',
      iconKey: 'x',
    },
    {
      id: 'threads',
      app: 'Threads',
      title: 'Threads',
      subtitle: 'Follow me on Threads',
      time: '1h ago',
      url: 'https://threads.net',
      bgColor: '#1c1c1e',
      iconKey: 'threads',
    },
    {
      id: 'instagram',
      app: 'Instagram',
      title: 'Instagram',
      subtitle: 'Say hi on Instagram',
      time: '1h ago',
      url: 'https://instagram.com',
      bgColor: 'linear-gradient(135deg, #f58529, #dd2a7b, #8134af)',
      iconKey: 'instagram',
    },
  ] as NotificationLink[],

  projects: [
    {
      id: 'blink-booth',
      tabTitle: 'Blink Booth',
      domain: 'https://blinkbooth.online',
      theme: 'burgundy',
      eyebrow: 'WEB PHOTOBOOTH',
      headline: 'A photo booth\nin your browser.',
      subheadline: 'Four poses, one strip. Step in from any phone with no app to install.',
      ctaLabel: 'Visit blinkbooth.online →',
      ctaUrl: 'https://github.com/MuskanDhamuria',
      codeUrl: 'https://github.com/MuskanDhamuria',
      metrics: [
        { value: '20,000', label: 'users in one week' },
        { value: 'Free', label: 'and no account needed' },
        { value: 'Private', label: 'photos are never uploaded' },
      ],
      sectionTitle: 'Four poses, one strip.',
      sectionBody:
        'Built with client-side Canvas rendering, countdown triggers, custom frames, and instant high-res export directly on your device.',
      tags: ['React', 'Canvas API', 'TypeScript', 'Tailwind CSS'],
      accentColor: '#d9483b',
    },
    {
      id: 'glassdesk',
      tabTitle: 'GlassDesk',
      domain: 'https://glassdesk.app',
      theme: 'violet',
      eyebrow: 'DESKTOP WIDGETS',
      headline: 'Widgets that live\nbehind your windows.',
      subheadline: 'Minimal frosted clocks, calendar cards, and daily progress widgets on your desktop.',
      ctaLabel: 'Ask me about it →',
      ctaUrl: 'https://github.com/MuskanDhamuria',
      codeUrl: 'https://github.com/MuskanDhamuria',
      metrics: [
        { value: '30', label: 'KB idle footprint' },
        { value: 'No code', label: 'drag-and-drop themes' },
        { value: 'Windows 11', label: 'native acrylic blur' },
      ],
      sectionTitle: 'Stay calm. Stay on schedule.',
      sectionBody:
        'Lightweight Tauri + Rust shell running behind your active windows so your wallpaper always stays useful without stealing focus.',
      tags: ['Tauri', 'Rust', 'React', 'Windows API'],
      accentColor: '#8b7dff',
    },
    {
      id: 'search-intel',
      tabTitle: 'Search Intelligence',
      domain: 'https://github.com/MuskanDhamuria/search-intel',
      theme: 'mint',
      eyebrow: 'APPLIED SEARCH INTELLIGENCE',
      headline: 'Spotting web pages\nbefore they fade.',
      subheadline: 'Predicting organic traffic decay across unseen domains before rankings drop.',
      ctaLabel: 'See the code on GitHub →',
      ctaUrl: 'https://github.com/MuskanDhamuria',
      codeUrl: 'https://github.com/MuskanDhamuria',
      metrics: [
        { value: '44 of 50', label: 'scoring tests right' },
        { value: '3,477', label: 'pages cross-checked' },
        { value: '5', label: 'client domains tested' },
      ],
      sectionTitle: 'Early warnings for SEO teams.',
      sectionBody:
        'Gradient boosting & temporal feature pipelines trained on historical Search Console signals to catch content decay weeks early.',
      tags: ['Python', 'scikit-learn', 'DuckDB', 'FastAPI'],
      accentColor: '#059669',
    },
    {
      id: 'featherweight',
      tabTitle: 'Featherweight',
      domain: 'https://featherweight.dev',
      theme: 'blush',
      eyebrow: 'WEB PERFORMANCE',
      headline: "Find what's slowing\nyour website down.",
      subheadline: 'Automated bundle, font, and render-blocking audits with actionable plain-English fixes.',
      ctaLabel: 'Ask me about it →',
      ctaUrl: 'https://github.com/MuskanDhamuria',
      codeUrl: 'https://github.com/MuskanDhamuria',
      metrics: [
        { value: '13 to 15.7', label: 'MB trimmed on average' },
        { value: '3.8 to 24.9', label: 's faster LCP achieved' },
        { value: '70 to 189', label: 'unused rules flagged' },
      ],
      sectionTitle: 'Lighter pages, happier visitors.',
      sectionBody:
        'Drops right into CI pipelines to catch bloated images, unoptimized scripts, and layout shifts before code reaches production.',
      tags: ['Node.js', 'Lighthouse', 'TypeScript', 'Next.js'],
      accentColor: '#db2777',
    },
    {
      id: '8tash',
      tabTitle: '8tash',
      domain: 'https://github.com/MuskanDhamuria/8tash',
      theme: 'retroBlue',
      eyebrow: 'NOSTALGIC COMMERCE',
      headline: 'A shop that looks\nlike an old computer.',
      subheadline: 'Draggable desktop windows, pixel icons, and a working retro checkout experience.',
      ctaLabel: 'See the code →',
      ctaUrl: 'https://github.com/MuskanDhamuria',
      codeUrl: 'https://github.com/MuskanDhamuria',
      metrics: [
        { value: '1998', label: 'OS-inspired interface' },
        { value: '100%', label: 'keyboard accessible' },
        { value: 'Instant', label: 'zero-reload cart state' },
      ],
      sectionTitle: 'Browse like it is 1998.',
      sectionBody:
        'Playful e-commerce storefront styled as a classic CRT operating system complete with sound cues, taskbar switching, and crisp pixel art.',
      tags: ['React', 'Vite', 'Zustand', 'CSS Pixel Art'],
      accentColor: '#2563eb',
    },
    {
      id: 'polymerge',
      tabTitle: 'PolyMerge',
      domain: 'https://github.com/MuskanDhamuria/polymerge',
      theme: 'emerald',
      eyebrow: 'BIOMEDICAL AI',
      headline: 'Fewer drugs,\nmore diseases covered.',
      subheadline: 'Graph neural network pipeline for multi-disease drug repurposing discovery.',
      ctaLabel: 'See the code →',
      ctaUrl: 'https://github.com/MuskanDhamuria',
      codeUrl: 'https://github.com/MuskanDhamuria',
      metrics: [
        { value: '12,400+', label: 'compound pairs scored' },
        { value: '0.91', label: 'ROC-AUC on validation' },
        { value: 'Open', label: 'reproducible notebook' },
      ],
      sectionTitle: 'Mapping shared molecular pathways.',
      sectionBody:
        'Combines Neo4j biomedical knowledge graphs with link prediction models to surface promising dual-use candidates quickly.',
      tags: ['Python', 'Neo4j', 'PyTorch', 'Streamlit'],
      accentColor: '#0f766e',
    },
    {
      id: 'nodeeye',
      tabTitle: 'NodeEye',
      domain: 'https://github.com/MuskanDhamuria/nodeeye',
      theme: 'midnight',
      eyebrow: 'SYSTEMS TELEMETRY',
      headline: 'See every pulse\nof your cluster.',
      subheadline: 'Real-time service dependency graphs and anomaly timelines in a calm dark UI.',
      ctaLabel: 'Explore NodeEye →',
      ctaUrl: 'https://github.com/MuskanDhamuria',
      codeUrl: 'https://github.com/MuskanDhamuria',
      metrics: [
        { value: '<120ms', label: 'live trace latency' },
        { value: '99.9%', label: 'stream uptime' },
        { value: 'Zero', label: 'config agent setup' },
      ],
      sectionTitle: 'Observability without noise.',
      sectionBody:
        'Built for student engineers and small teams who need clean latency waterfalls, error spikes, and live node health without bloated dashboards.',
      tags: ['FastAPI', 'WebSockets', 'React', 'SQLite'],
      accentColor: '#6366f1',
    },
  ] as ProjectItem[],
};
