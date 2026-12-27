/**
 * Single source of truth for Vipul Kumar's portfolio content.
 * Only confirmed facts and tools actually used in this live site are listed.
 */

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  index: string;
  badge: string;
  title: string;
  category: string;
  year: string;
  role: string;
  status: string;
  summary: string;
  highlightLabel: string;
  highlightText: string;
  stack: string[];
  image: string;
  imageAlt: string;
  details: {
    overview: string;
    goal: string;
    built: string[];
    howItWorks: string;
    highlights: ProjectMetric[];
    outcome: string;
  };
  links: ProjectLink[];
}

export interface SkillGroup {
  title: string;
  note: string;
  items: string[];
}

export interface EducationItem {
  period: string;
  level: string;
  role: string;
  organization: string;
  location: string;
  notes: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  category: 'Hackathon' | 'Course' | 'Workshop';
  date?: string;
  credentialId?: string;
  team?: string;
  fileUrl: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export interface MapNode {
  id: string;
  label: string;
  sublabel: string;
  group: 'Profile' | 'Education' | 'Project' | 'Skills' | 'Link';
  /** Coordinates in SVG viewBox 0..1000 x 0..560 */
  x: number;
  y: number;
  status: string;
  summary: string;
  details: string[];
  connectedTo: string[];
  action?: {
    label: string;
    type: 'section' | 'project' | 'external' | 'view';
    target: string;
  };
}

export const portfolio = {
  profile: {
    name: 'Vipul Kumar',
    monogram: 'VK',
    roleLabel: 'B.Tech ECE · 1st Year',
    badge: 'B.Tech ECE · 1st Year',
    location: 'Greater Noida, UP · From Dhanbad',
    timezone: 'IST (UTC+5:30)',
    email: 'vipul2021a@gmail.com',
    resumeUrl: '/resume.html',
    repoUrl: 'https://github.com/ezVipul/ezVipul.github.io',
    portrait: '/images/hero-portrait.jpg',
    portraitAlt: 'Portrait of Vipul Kumar',
    portraitTag: 'GL Bajaj · ECE',
    portraitStatus: '1st Year',
    headlineLead: 'Engineering',
    headlineEmphasis: 'clean systems',
    headlineTail: '& web craft.',
    valueProp:
      'First-year B.Tech student in Electronics and Communication Engineering at GL Bajaj Institute of Technology and Management. Learning and building across electronics and modern web development.',
    degree: 'B.Tech ECE · 1st Year',
    college: 'GL Bajaj Institute of Technology and Management',
  },

  nav: [
    { id: 'work', label: 'Projects' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  projects: [
    {
      id: 'esp32-spotify-keychain',
      index: '01',
      badge: 'Mini Project',
      title: 'ESP32 Spotify Music Display Keychain',
      category: 'ECE / Hardware',
      year: 'Dec 2026',
      role: 'Team Member (Group of 10 · Roll G2P 66)',
      status: 'Working Prototype',
      summary:
        'A compact ESP32-based keychain mini-project that receives Spotify playback metadata and displays the currently playing track information on a small SPI TFT screen.',
      highlightLabel: 'Academic guide',
      highlightText:
        'Department of ECE, GL Bajaj Institute of Technology & Management — submitted to Dr. Harendra Singh (December 2026–27).',
      stack: ['ESP32', 'TFT Display', 'SPI', 'Wireless', 'Spotify Metadata'],
      image: '/images/project-esp32.jpg',
      imageAlt: 'ESP32 microcontroller wired to a compact TFT music display module on a warm cream desk',
      details: {
        overview:
          'First-year Department of Electronics & Communication Engineering mini-project at GL Bajaj Institute of Technology & Management exploring embedded systems, wireless communication, and compact display interfacing.',
        goal:
          'Give listeners a glanceable secondary screen to see the currently playing song title and artist without unlocking or checking a smartphone.',
        built: [
          'Interfaced a compact TFT LCD display module with an ESP32 development board over SPI (clock, MOSI, CS, DC, reset, and backlight lines).',
          'Implemented the core software flow: initialize ESP32 and TFT display, start wireless communication, validate incoming track metadata, format the track title and artist, and refresh on track changes.',
          'Tested the working prototype displaying live song playback details and album information, with fallback status messaging when playback data is unavailable.',
        ],
        howItWorks:
          'Smartphone / Spotify playback → wireless or software metadata interface → ESP32 microcontroller parses track details → SPI display interface → TFT display refresh.',
        highlights: [
          { value: 'ESP32', label: 'Main microcontroller & wireless unit' },
          { value: 'SPI TFT', label: 'Compact colour display interface' },
          { value: 'Team of 10', label: 'ECE mini-project (Roll No. G2P 66)' },
        ],
        outcome:
          'Demonstrated a working prototype showing real-time music playback details on the TFT screen. Future extensions noted in the report include improved power management, battery-level indication, playback controls, and compact keychain packaging.',
      },
      links: [
        { label: 'View Resume Entry', href: '/resume.html' },
      ],
    },
    {
      id: 'portfolio-site',
      index: '02',
      badge: 'Live',
      title: 'Personal Portfolio & Resume',
      category: 'Web',
      year: '2026',
      role: 'Built solo',
      status: 'Live',
      summary:
        'My personal website with two views (Overview and Career Trajectory), quick keyboard search (Ctrl+K), and a one-page printable resume hosted on GitHub Pages.',
      highlightLabel: 'Live link',
      highlightText:
        'Built with React, TypeScript, and Vite, and published automatically to ezvipul.github.io using GitHub Actions.',
      stack: ['React', 'TypeScript', 'Vite', 'GitHub Actions'],
      image: '/images/project-portfolio.jpg',
      imageAlt: 'Dark charcoal laptop displaying connected gold layout nodes for Vipul Kumar’s portfolio',
      details: {
        overview:
          'Created as my home on the web to keep my education, projects, resume, and profile links in one fast place.',
        goal:
          'Make a clean, mobile-friendly site that loads quickly and is easy to update as I build more projects during college.',
        built: [
          'Kept all text, links, education, and map items in one file (src/data/portfolio.ts) so updates stay simple.',
          'Added two ways to browse: a normal scrolling Overview page and a Career Trajectory view showing how everything connects.',
          'Created a standalone one-page A4 resume (/resume.html) designed for clean Print to PDF saving.',
        ],
        howItWorks:
          'Built with React 18, TypeScript, and Vite using plain CSS variables (no heavy UI library). Every push to the main branch runs GitHub Actions to build and publish the site to GitHub Pages.',
        highlights: [
          { value: 'Live', label: 'Hosted on ezvipul.github.io' },
          { value: '2 views', label: 'Overview and Career Trajectory' },
          { value: 'A4 PDF', label: 'One-page printable resume' },
        ],
        outcome:
          'Deployed and live with automated updates on every push, mobile-ready layout, and quick keyboard search.',
      },
      links: [
        { label: 'Visit Live Site', href: 'https://ezvipul.github.io/' },
        { label: 'View Code on GitHub', href: 'https://github.com/ezVipul/ezVipul.github.io' },
      ],
    },
  ] as Project[],

  certificates: [
    {
      id: 'hackverse-36',
      title: 'Bharat Udyam HackVerse 36',
      issuer: 'GL Bajaj Institute of Technology and Management (Unstop)',
      category: 'Hackathon',
      team: 'Team Innovexa',
      fileUrl: '/certificates/bharat-udyam-hackverse-36.pdf',
    },
    {
      id: 'wie-hackearth-2',
      title: 'WIE HackEarth 2.0',
      issuer: 'Galgotias University, Greater Noida (Unstop)',
      category: 'Hackathon',
      team: 'Team Code caffeine',
      fileUrl: '/certificates/wie-hackearth-2.jpg',
    },
    {
      id: 'be10x-ai-tools',
      title: 'AI Tools and ChatGPT Workshop',
      issuer: 'be10X',
      category: 'Workshop',
      date: '4 Oct 2026',
      fileUrl: '/certificates/be10x-ai-tools-workshop.pdf',
    },
    {
      id: 'pw-ms-copilot',
      title: 'Gen AI with Microsoft 365 and Co-pilot',
      issuer: 'Physics Wallah | Microsoft',
      category: 'Course',
      date: '23 Jul 2026',
      credentialId: '7cd9ba8d-bda1-4bf3-b289-86e9e52b37a2',
      fileUrl: '/certificates/pw-microsoft-genai-copilot.pdf',
    },
    {
      id: 'pw-ms-genai-all',
      title: 'Generative AI for All',
      issuer: 'Physics Wallah | Microsoft',
      category: 'Course',
      date: '17 Jul 2026',
      credentialId: '40a3e93e-d7d2-40a2-902a-594765506369',
      fileUrl: '/certificates/pw-microsoft-genai-for-all.pdf',
    },
    {
      id: 'pw-genai-devs',
      title: 'Generative AI for Developers',
      issuer: 'Physics Wallah',
      category: 'Course',
      date: '6 Jun 2026',
      credentialId: 'ff084479-1ecb-4f03-89d4-13b15b2acdca',
      fileUrl: '/certificates/pw-genai-for-developers.pdf',
    },
    {
      id: 'gyaane-python',
      title: 'Python: Beginner Projects Course',
      issuer: 'Gyaan-E (powered by Physics Wallah)',
      category: 'Course',
      credentialId: 'GYN0000007370',
      fileUrl: '/certificates/gyaane-python-beginner-projects.jpg',
    },
    {
      id: 'gyaane-prompt-eng',
      title: "Prompt Engineering: Beginner's Course",
      issuer: 'Gyaan-E (powered by Physics Wallah)',
      category: 'Course',
      credentialId: 'GYN0000006053',
      fileUrl: '/certificates/gyaane-prompt-engineering.jpg',
    },
    {
      id: 'outskill-genai',
      title: 'Generative AI Mastermind',
      issuer: 'Outskill (GrowthSchool)',
      category: 'Workshop',
      fileUrl: '/certificates/outskill-genai-mastermind.pdf',
    },
  ] as Certificate[],

  about: {
    paragraphs: [
      'I’m Vipul Kumar, a first-year B.Tech student in Electronics and Communication Engineering (ECE) at GL Bajaj Institute of Technology and Management.',
      'Before college, I completed my Class 10th from Guru Gobind Singh Public School, Dhanbad (CBSE, 2023) and my Class 12th from DAV Public School, Koyla Nagar, Dhanbad (CBSE, 2025).',
      'I’m currently focused on my first-year engineering studies and learning by building projects on the web.',
    ],
    facts: [
      { label: 'College', value: 'GL Bajaj (GLBITM)' },
      { label: 'Branch & Year', value: 'B.Tech ECE · 1st Year' },
      { label: 'Hometown', value: 'Dhanbad, Jharkhand' },
      { label: 'Email', value: 'vipul2021a@gmail.com' },
    ],
    skills: [
      {
        title: 'Embedded & Mini-Project',
        note: 'From my GL Bajaj ECE mini-project',
        items: ['ESP32', 'TFT Display', 'SPI', 'Embedded Systems'],
      },
      {
        title: 'Used in This Site',
        note: 'Frontend stack powering ezvipul.github.io',
        items: ['React', 'TypeScript', 'Vite', 'HTML', 'CSS'],
      },
      {
        title: 'Version Control & Hosting',
        note: 'Publishing & automated builds',
        items: ['Git', 'GitHub', 'GitHub Pages', 'GitHub Actions'],
      },
      {
        title: 'Soft Skills',
        note: 'Collaboration & working style',
        items: [
          'Teamwork & Collaboration',
          'Communication',
          'Problem Solving',
          'Time Management',
          'Adaptability / Quick Learner',
          'Leadership',
          'Critical Thinking',
          'Presentation Skills',
        ],
      },
    ] as SkillGroup[],
  },

  education: [
    {
      period: 'Currently Pursuing',
      level: 'College',
      role: 'B.Tech in Electronics & Communication Engineering',
      organization: 'GL Bajaj Institute of Technology and Management',
      location: 'Greater Noida, Uttar Pradesh',
      notes: ['1st Year undergraduate student in Electronics and Communication Engineering.'],
    },
    {
      period: '2025',
      level: 'Class 12 · CBSE',
      role: 'Class XII — Senior Secondary (CBSE)',
      organization: 'DAV Public School, Koyla Nagar, Dhanbad',
      location: 'Dhanbad, Jharkhand',
      notes: ['Completed senior secondary schooling under CBSE in 2025.'],
    },
    {
      period: '2023',
      level: 'Class 10 · CBSE',
      role: 'Class X — Secondary (CBSE)',
      organization: 'Guru Gobind Singh Public School, Dhanbad',
      location: 'Dhanbad, Jharkhand',
      notes: ['Completed secondary schooling under CBSE in 2023.'],
    },
  ] as EducationItem[],

  socials: [
    {
      label: 'GitHub',
      handle: 'github.com/ezVipul',
      href: 'https://github.com/ezVipul',
    },
    {
      label: 'LinkedIn',
      handle: 'in/vipul-kumar-8166862b0',
      href: 'https://www.linkedin.com/in/vipul-kumar-8166862b0',
    },
    {
      label: 'Resume',
      handle: 'Printable A4 page',
      href: '/resume.html',
    },
    {
      label: 'Email',
      handle: 'vipul2021a@gmail.com',
      href: 'mailto:vipul2021a@gmail.com',
    },
  ] as SocialLink[],

  /**
   * Career Trajectory nodes connecting only Vipul Kumar's confirmed details.
   */
  mapNodes: [
    {
      id: 'vipul',
      label: 'Vipul Kumar',
      sublabel: 'B.Tech ECE · 1st Year',
      group: 'Profile',
      x: 500,
      y: 280,
      status: 'Student',
      summary:
        'Vipul Kumar — first-year Electronics and Communication Engineering student at GL Bajaj Institute of Technology and Management.',
      details: [
        'Hometown: Dhanbad, Jharkhand',
        'College location: Greater Noida, UP',
        'Email: vipul2021a@gmail.com',
      ],
      connectedTo: ['gl-bajaj', 'esp32-keychain', 'portfolio', 'certificates', 'web-skills', 'hosting', 'github', 'linkedin', 'resume'],
      action: { label: 'Open Overview', type: 'view', target: 'standard' },
    },
    {
      id: 'esp32-keychain',
      label: 'ESP32 Keychain',
      sublabel: 'ECE Mini Project',
      group: 'Project',
      x: 390,
      y: 120,
      status: 'Prototype',
      summary:
        'ESP32-Based Spotify Music Display Keychain using a compact SPI TFT display. Department of ECE mini-project at GL Bajaj guided by Dr. Harendra Singh (team of 10, Dec 2026).',
      details: [
        'ESP32 microcontroller + SPI TFT display',
        'Displays live track title & artist metadata',
        'Group mini-project (Roll No. G2P 66)',
      ],
      connectedTo: ['vipul', 'gl-bajaj'],
      action: { label: 'View Project Details', type: 'project', target: 'esp32-spotify-keychain' },
    },
    {
      id: 'certificates',
      label: 'Certificates',
      sublabel: '9 verified files',
      group: 'Project',
      x: 315,
      y: 295,
      status: 'Verified',
      summary:
        '2 hackathon participation certificates (Bharat Udyam HackVerse 36, WIE HackEarth 2.0) and 7 course/workshop certificates from Physics Wallah, Microsoft, Gyaan-E, be10X, and Outskill.',
      details: [
        '2 hackathons (Unstop)',
        '5 courses (PW, Microsoft, Gyaan-E)',
        '2 workshops (be10X, Outskill)',
      ],
      connectedTo: ['vipul', 'gl-bajaj', 'resume'],
      action: { label: 'View Certificates', type: 'section', target: 'certificates' },
    },
    {
      id: 'gl-bajaj',
      label: 'GL Bajaj',
      sublabel: 'B.Tech ECE',
      group: 'Education',
      x: 245,
      y: 145,
      status: 'Pursuing',
      summary:
        'GL Bajaj Institute of Technology and Management, Greater Noida — Bachelor of Technology in Electronics and Communication Engineering (1st Year).',
      details: ['Branch: ECE', 'Year: 1st Year'],
      connectedTo: ['vipul', 'dav-12'],
      action: { label: 'View Education', type: 'section', target: 'education' },
    },
    {
      id: 'dav-12',
      label: 'DAV Koyla Nagar',
      sublabel: 'Class 12 · CBSE · 2025',
      group: 'Education',
      x: 130,
      y: 285,
      status: 'Completed',
      summary: 'DAV Public School, Koyla Nagar, Dhanbad — Class XII (CBSE) completed in 2025.',
      details: ['Board: CBSE', 'Location: Dhanbad, Jharkhand', 'Passing year: 2025'],
      connectedTo: ['gl-bajaj', 'ggps-10'],
      action: { label: 'View Education', type: 'section', target: 'education' },
    },
    {
      id: 'ggps-10',
      label: 'GGPS Dhanbad',
      sublabel: 'Class 10 · CBSE · 2023',
      group: 'Education',
      x: 195,
      y: 435,
      status: 'Completed',
      summary: 'Guru Gobind Singh Public School, Dhanbad — Class X (CBSE) completed in 2023.',
      details: ['Board: CBSE', 'Location: Dhanbad, Jharkhand', 'Passing year: 2023'],
      connectedTo: ['dav-12'],
      action: { label: 'View Education', type: 'section', target: 'education' },
    },
    {
      id: 'portfolio',
      label: 'Portfolio Site',
      sublabel: 'ezvipul.github.io',
      group: 'Project',
      x: 595,
      y: 110,
      status: 'Live',
      summary:
        'Personal website and printable A4 resume built with React, TypeScript, and Vite, deployed automatically to GitHub Pages.',
      details: ['Overview + Career Trajectory views', 'Quick search (Ctrl+K)', 'Mobile-ready layout'],
      connectedTo: ['vipul', 'web-skills', 'hosting', 'resume'],
      action: { label: 'View Project Details', type: 'project', target: 'portfolio-site' },
    },
    {
      id: 'web-skills',
      label: 'Web Tools',
      sublabel: 'React & TypeScript',
      group: 'Skills',
      x: 375,
      y: 460,
      status: 'Used Here',
      summary: 'Frontend tools powering this live portfolio website.',
      details: ['React · TypeScript · Vite', 'HTML · CSS'],
      connectedTo: ['vipul', 'portfolio', 'hosting'],
      action: { label: 'View About', type: 'section', target: 'about' },
    },
    {
      id: 'hosting',
      label: 'Git & Pages',
      sublabel: 'Auto Deploy',
      group: 'Skills',
      x: 625,
      y: 460,
      status: 'Used Here',
      summary: 'Source control and automated deployment pipeline for ezvipul.github.io.',
      details: ['Git · GitHub', 'GitHub Pages · GitHub Actions'],
      connectedTo: ['vipul', 'portfolio', 'web-skills'],
      action: { label: 'View About', type: 'section', target: 'about' },
    },
    {
      id: 'github',
      label: 'GitHub',
      sublabel: 'ezVipul',
      group: 'Link',
      x: 755,
      y: 160,
      status: 'Active',
      summary: 'My GitHub profile hosting this portfolio repository and code.',
      details: ['github.com/ezVipul'],
      connectedTo: ['vipul', 'portfolio'],
      action: { label: 'Open GitHub', type: 'external', target: 'https://github.com/ezVipul' },
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      sublabel: 'Profile',
      group: 'Link',
      x: 845,
      y: 295,
      status: 'Active',
      summary: 'Connect with me on LinkedIn.',
      details: ['linkedin.com/in/vipul-kumar-8166862b0'],
      connectedTo: ['vipul', 'resume'],
      action: {
        label: 'Open LinkedIn',
        type: 'external',
        target: 'https://www.linkedin.com/in/vipul-kumar-8166862b0',
      },
    },
    {
      id: 'resume',
      label: 'Resume',
      sublabel: 'Printable A4',
      group: 'Link',
      x: 760,
      y: 415,
      status: 'Ready',
      summary: 'Clean one-page A4 resume ready to view, print, or save as PDF.',
      details: ['Open at /resume.html', 'Single-page print formatting'],
      connectedTo: ['vipul', 'portfolio', 'linkedin'],
      action: { label: 'Open Resume', type: 'external', target: '/resume.html' },
    },
  ] as MapNode[],
};
