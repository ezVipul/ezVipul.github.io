/**
 * SINGLE SOURCE OF TRUTH FOR VIPUL KUMAR'S PORTFOLIO
 * --------------------------------------------------
 * Search for "TODO" in this file to replace sample project templates,
 * scores, clubs, certificates, or quotes as you grow.
 */

export type ProjectCategory = 'All' | 'Web' | 'ECE / Systems' | 'Templates';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  isPlaceholder?: boolean;
}

export interface Project {
  id: string;
  index: string;
  code: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  duration: string;
  isSample?: boolean;
  summary: string;
  outcomeHeadline: string;
  outcomeDetail: string;
  stack: string[];
  image: string;
  imageAlt: string;
  caseStudy: {
    context: string;
    problem: string;
    approach: string[];
    architecture: string;
    results: ProjectMetric[];
    resultSummary: string;
    nextSteps: string;
  };
  links: ProjectLink[];
}

export interface CapabilityGroup {
  code: string;
  title: string;
  note: string;
  items: string[];
}

export interface EducationItem {
  period: string;
  code: string;
  kind: 'Undergraduate' | 'Higher Secondary' | 'Secondary';
  role: string;
  organization: string;
  location: string;
  bullets: string[];
}

export interface RecognitionItem {
  title: string;
  year: string;
  detail: string;
}

export interface SocialLink {
  label: string;
  bracket: string;
  handle: string;
  href: string;
  isPlaceholder?: boolean;
}

export interface NeuralNode {
  id: string;
  label: string;
  sublabel: string;
  group: 'CORE' | 'EDU' | 'BUILD' | 'SKILL' | 'LINK';
  /** Coordinates in SVG viewBox 0..1000 x 0..600 */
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
    systemId: 'VK_ECE_2026',
    monogram: 'VK',
    roleLabel: 'B.Tech ECE 1st Year · GL Bajaj',
    availability: 'STATUS: ACTIVE // B.TECH_ECE_1ST_YR',
    location: 'Greater Noida, UP · From Dhanbad',
    timezone: 'IST (UTC+5:30)',
    email: 'vipul2021a@gmail.com',
    resumeUrl: '/resume.html',
    repoUrl: 'https://github.com/ezVipul/ezVipul.github.io',
    portrait: '/images/hero-portrait.jpg',
    portraitAlt: 'Portrait of Vipul Kumar',
    portraitTag: '[ ID: VK_01 ] // GL_BAJAJ_ECE',
    headlineLead: 'Engineering',
    headlineEmphasis: 'clean systems',
    headlineTail: '& web craft.',
    valueProp:
      'First-year B.Tech student in Electronics and Communication Engineering at GL Bajaj Institute of Technology and Management. Building foundations in programming, electronics, and modern web engineering—one shipped build at a time.',
    degree: 'B.Tech ECE · 1st Year',
    focus: 'GL Bajaj Institute of Technology and Management',
  },

  nav: [
    { id: 'work', label: 'WORK', code: '01' },
    { id: 'about', label: 'SYSTEM', code: '02' },
    { id: 'education', label: 'EDUCATION', code: '03' },
    { id: 'contact', label: 'CONTACT', code: '04' },
  ],

  /**
   * Projects: Item 01 is Vipul's real live shipped site; items 02–04 are clearly
   * marked sample blueprint slots you can swap as you ship new builds.
   */
  projects: [
    {
      id: 'portfolio-system',
      index: '01',
      code: 'LIVE_BUILD',
      title: 'Personal Portfolio & Resume System',
      category: 'Web',
      year: '2026',
      role: 'Solo Builder',
      duration: 'Shipped',
      isSample: false,
      summary:
        'A dual-mode dark-obsidian portfolio featuring an interactive Neural Node Map, keyboard command search (Ctrl+K), and a print-ready ModernCV A4 resume deployed via CI/CD.',
      outcomeHeadline: 'LIVE DEPLOY',
      outcomeDetail:
        'Built with React, TypeScript & Vite; auto-deployed to ezvipul.github.io via GitHub Actions on every push to main.',
      stack: ['React', 'TypeScript', 'Vite', 'GitHub Actions'],
      image: '/images/project-fieldnotes.jpg',
      imageAlt: 'Dark minimal workstation screen representing Vipul Kumar portfolio architecture',
      caseStudy: {
        context:
          'Built as my first-year engineering home on the web to showcase education, skills, links, and future ECE/software projects in one fast place.',
        problem:
          'Static link trees feel forgettable and PDF resumes go stale quickly when updating coursework or new builds.',
        approach: [
          'Architected a single editable TypeScript config (src/data/portfolio.ts) so every section, search command, and Neural Map node stays synchronized.',
          'Implemented two synchronized viewing modes: an interactive SVG Neural Map (NEURAL_MAP) and a scannable editorial layout (STANDARD_VIEW).',
          'Crafted a standalone single-page A4 ModernCV resume sheet (/resume.html) tuned for crisp browser Print-to-PDF export.',
        ],
        architecture:
          'React 18 + Vite 6 static bundle using CSS custom properties (zero UI framework bloat). GitHub Actions compiles TypeScript, builds dist/, and publishes to GitHub Pages in workflow deployment mode.',
        results: [
          { value: 'HTTP 200', label: 'Live globally on ezvipul.github.io' },
          { value: '< 60 KB', label: 'Gzipped JS application bundle' },
          { value: '2 modes', label: 'Neural Map + Standard View + Ctrl+K' },
        ],
        resultSummary:
          'Serves as both my living web portfolio and a single-click printable resume that updates automatically with each git push.',
        nextSteps:
          'Swap the sample project slots below with my upcoming C/Python, ECE hardware, and web builds over the coming semesters.',
      },
      links: [
        { label: 'LIVE_SITE', href: 'https://ezvipul.github.io/', isPlaceholder: false },
        { label: 'SOURCE_REPO', href: 'https://github.com/ezVipul/ezVipul.github.io', isPlaceholder: false },
      ],
    },
    {
      id: 'transit-slot',
      index: '02',
      code: 'SAMPLE_SLOT',
      title: 'Campus Route Telemetry',
      category: 'Templates',
      year: '2026',
      role: 'Slot Template · Replace',
      duration: 'TBD',
      isSample: true,
      summary:
        'Sample case-study slot structured for a mobile-first web or real-time API project (e.g., live campus shuttle ETA tracker, weather dashboard, or attendance helper).',
      outcomeHeadline: 'SLOT GUIDE',
      outcomeDetail:
        'Replace this entry in src/data/portfolio.ts with your project’s real problem, stack, and measurable result.',
      stack: ['TypeScript', 'Node.js', 'REST / WS', 'TODO'],
      image: '/images/project-transitpulse.jpg',
      imageAlt: 'Dark smartphone displaying a minimalist cyan vector route telemetry blueprint',
      caseStudy: {
        context:
          'Template slot demonstrating how to tell a clear engineering story once you ship a live web or mobile-friendly app.',
        problem:
          'Describe the concrete everyday friction you noticed (campus commute, scheduling, notes, or automation).',
        approach: [
          'Document the user flow or interface trade-off you chose and why.',
          'Explain how you handled edge cases like slow networks, invalid input, or mobile screens.',
          'Highlight one technical concept you mastered while building it.',
        ],
        architecture:
          'Briefly summarize frontend, API/data storage, and hosting choices in 2 sentences.',
        results: [
          { value: 'METRIC_1', label: 'Users, downloads, or test cases' },
          { value: 'METRIC_2', label: 'Speed, size, or accuracy score' },
          { value: 'METRIC_3', label: 'Key takeaway or milestone' },
        ],
        resultSummary:
          'Replace this summary with feedback from peers, demo results, or hackathon judges.',
        nextSteps:
          'List 1 feature you would ship next if you had another weekend.',
      },
      links: [
        { label: 'DEMO_LINK (TODO)', href: '#demo-slot-02', isPlaceholder: true },
        { label: 'GITHUB_REPO (TODO)', href: '#repo-slot-02', isPlaceholder: true },
      ],
    },
    {
      id: 'ece-hardware-slot',
      index: '03',
      code: 'SAMPLE_SLOT',
      title: 'ECE Hardware / Lab Build',
      category: 'ECE / Systems',
      year: '2026',
      role: 'Slot Template · Replace',
      duration: 'TBD',
      isSample: true,
      summary:
        'Dedicated showcase slot for your first Electronics & Communication build—Arduino/ESP32 sensor node, digital logic circuit, IoT monitor, or hardware simulation.',
      outcomeHeadline: 'SLOT GUIDE',
      outcomeDetail:
        'Document schematic decisions, microcontroller firmware, debugging notes, and demo photos right here.',
      stack: ['C / C++', 'Arduino / ESP32', 'Circuits', 'TODO'],
      image: '/images/project-shelfswap.jpg',
      imageAlt: 'Dark studio still life of a black PCB microcontroller board with cyan trace highlights',
      caseStudy: {
        context:
          'ECE projects stand out immediately on 1st-year engineering portfolios—use this slot for lab builds, robotics club prototypes, or home electronics.',
        problem:
          'State what signal, measurement, or physical task your circuit or embedded code solves.',
        approach: [
          'Record key component selections (sensors, resistors, MCU, power budget).',
          'Note calibration or debugging steps you ran with multimeter / serial monitor.',
          'Link your firmware code and wiring diagram on GitHub.',
        ],
        architecture:
          'Input sensor → microcontroller processing (C/C++) → output display, actuator, or serial/Wi-Fi telemetry.',
        results: [
          { value: 'SIGNAL', label: 'Measured accuracy or range' },
          { value: 'POWER', label: 'Supply voltage / current draw' },
          { value: 'STATUS', label: 'Breadboard / PCB / Demo ready' },
        ],
        resultSummary:
          'Swap in what worked, what broke on the first try, and how you fixed it.',
        nextSteps:
          'Optional enclosure, PCB layout (KiCad), or wireless telemetry upgrade.',
      },
      links: [
        { label: 'WRITEUP (TODO)', href: '#demo-slot-03', isPlaceholder: true },
        { label: 'FIRMWARE (TODO)', href: '#repo-slot-03', isPlaceholder: true },
      ],
    },
    {
      id: 'systems-slot',
      index: '04',
      code: 'SAMPLE_SLOT',
      title: 'Systems / CLI / Visualizer',
      category: 'Templates',
      year: '2026',
      role: 'Slot Template · Replace',
      duration: 'TBD',
      isSample: true,
      summary:
        'Sample slot for a C/C++, Python, or systems project—like a sorting/pathfinding visualizer, CLI utility, or game engine experiment (such as Ping-Pong).',
      outcomeHeadline: 'SLOT GUIDE',
      outcomeDetail:
        'Ideal for showcasing data structures, performance profiling, or algorithmic thinking alongside clean UI.',
      stack: ['C / C++', 'Python', 'Algorithms', 'TODO'],
      image: '/images/project-echolog.jpg',
      imageAlt: 'Dark telemetry waterfall chart with cyan timing markers on a matte laptop screen',
      caseStudy: {
        context:
          'Strong CS/ECE fundamentals shine when paired with a clear visual demo or concise benchmark.',
        problem:
          'Explain the computational task, game loop, or developer workflow you tackled.',
        approach: [
          'Call out the core data structure or algorithm (and time/space complexity).',
          'Describe how you verified correctness across edge cases.',
          'Add screenshots or a short GIF to your repo README.',
        ],
        architecture:
          'Core logic module cleanly decoupled from I/O, CLI flags, or rendering loop.',
        results: [
          { value: 'O(n log n)', label: 'Example complexity note' },
          { value: 'BENCH', label: 'Add runtime or FPS measurement' },
          { value: 'TESTS', label: 'Unit tests or sample inputs' },
        ],
        resultSummary:
          'Replace with your GitHub repository details once published.',
        nextSteps:
          'Add WebAssembly demo, keyboard shortcuts, or benchmark charts.',
      },
      links: [
        { label: 'DOCS (TODO)', href: '#docs-slot-04', isPlaceholder: true },
        { label: 'SOURCE (TODO)', href: '#repo-slot-04', isPlaceholder: true },
      ],
    },
  ] as Project[],

  about: {
    paragraphs: [
      'I’m Vipul Kumar, a first-year B.Tech student in Electronics and Communication Engineering (ECE) at GL Bajaj Institute of Technology and Management, building strong roots across code, circuits, and web engineering.',
      'Before college, I completed my Class 10th from Guru Gobind Singh Public School, Dhanbad (2023) and Class 12th from DAV Public School, Koyla Nagar, Dhanbad (2025)—where my curiosity for problem solving and technology started.',
      'Right now I’m focused on sharpening core fundamentals, shipping small real projects, and collaborating with peers across hackathons, clubs, and open-source repos.',
    ],
    facts: [
      { label: 'INSTITUTE', value: 'GL Bajaj (GLBITM)' },
      { label: 'PROGRAM', value: 'B.Tech ECE · 1st Year' },
      { label: 'ORIGIN', value: 'Dhanbad, Jharkhand' },
      { label: 'ACTIVE_FOCUS', value: 'DSA · ECE · Web Dev' },
    ],
    capabilities: [
      {
        code: 'MOD_01',
        title: 'Languages',
        note: 'Edit to match your active stack',
        items: ['C / C++', 'Python', 'Java', 'JavaScript', 'TypeScript'],
      },
      {
        code: 'MOD_02',
        title: 'Web & Interface',
        note: 'Frontend & deployment pipeline',
        items: ['HTML5', 'CSS3', 'React', 'Vite', 'GitHub Actions'],
      },
      {
        code: 'MOD_03',
        title: 'ECE & Workflow',
        note: 'Foundations & everyday tools',
        items: ['Basic Electronics', 'Digital Logic', 'Git & GitHub', 'VS Code', 'Figma'],
      },
    ] as CapabilityGroup[],
  },

  education: [
    {
      period: '2026 — PRESENT',
      code: 'EDU_01',
      kind: 'Undergraduate',
      role: 'B.Tech in Electronics & Communication Engineering',
      organization: 'GL Bajaj Institute of Technology and Management',
      location: 'Greater Noida, Uttar Pradesh',
      bullets: [
        '1st Year undergraduate pursuing ECE (TODO: confirm expected graduation year, e.g., 2026–2030).',
        'Building fundamentals in programming, engineering mathematics, basic electronics, and web development.',
        'TODO: Add college coding/ECE societies, hackathons, or semester coursework highlights.',
      ],
    },
    {
      period: '2025',
      code: 'EDU_02',
      kind: 'Higher Secondary',
      role: 'Class XII — Senior Secondary Education',
      organization: 'DAV Public School, Koyla Nagar, Dhanbad',
      location: 'Dhanbad, Jharkhand',
      bullets: [
        'Completed Class 12th in 2025 (TODO: add stream, board, and percentage if you wish).',
        'TODO: Add school competitions, tech events, or academic milestones.',
      ],
    },
    {
      period: '2023',
      code: 'EDU_03',
      kind: 'Secondary',
      role: 'Class X — Secondary Education',
      organization: 'Guru Gobind Singh Public School, Dhanbad',
      location: 'Dhanbad, Jharkhand',
      bullets: [
        'Completed Class 10th in 2023 (TODO: add board and percentage/grade if you wish).',
        'TODO: Add Olympiads, clubs, or honors.',
      ],
    },
  ] as EducationItem[],

  recognition: [
    {
      title: 'Live Portfolio Deployment',
      year: '2026',
      detail: 'Designed, built, and shipped ezvipul.github.io with automated GitHub Actions Pages CI/CD.',
    },
    {
      title: 'Hackathons & Clubs (TODO)',
      year: '2026',
      detail: 'Add participation or wins from GL Bajaj tech fests, workshops, or ECE club builds.',
    },
    {
      title: 'Certifications & DSA (TODO)',
      year: '2026',
      detail: 'List verified courses (CS50, NPTEL, freeCodeCamp) or coding platform milestones.',
    },
  ] as RecognitionItem[],

  socials: [
    {
      label: 'GitHub',
      bracket: '[ REPO ]',
      handle: 'github.com/ezVipul',
      href: 'https://github.com/ezVipul',
      isPlaceholder: false,
    },
    {
      label: 'LinkedIn',
      bracket: '[ LINKEDIN ]',
      handle: 'in/vipul-kumar-8166862b0',
      href: 'https://www.linkedin.com/in/vipul-kumar-8166862b0',
      isPlaceholder: false,
    },
    {
      label: 'Resume (A4)',
      bracket: '[ RESUME_PDF ]',
      handle: 'ModernCV printable sheet',
      href: '/resume.html',
      isPlaceholder: false,
    },
    {
      label: 'Email',
      bracket: '[ EMAIL ]',
      handle: 'vipul2021a@gmail.com',
      href: 'mailto:vipul2021a@gmail.com',
      isPlaceholder: false,
    },
  ] as SocialLink[],

  /**
   * Interactive NEURAL_MAP graph nodes (purely Vipul Kumar's real profile & slots).
   */
  neuralNodes: [
    {
      id: 'vipul_core',
      label: 'VIPUL_CORE',
      sublabel: 'B.Tech ECE · 1st Year',
      group: 'CORE',
      x: 500,
      y: 295,
      status: 'ACTIVE',
      summary:
        'Central identity node — Vipul Kumar, first-year Electronics & Communication Engineering student at GL Bajaj Institute of Technology and Management.',
      details: [
        'Origin: Dhanbad, Jharkhand',
        'Current: Greater Noida, UP (IST)',
        'Focus: Code fundamentals, ECE basics & clean web UI',
      ],
      connectedTo: ['gl_bajaj', 'portfolio_live', 'ece_core', 'code_stack', 'web_dev', 'github_node', 'linkedin_node', 'resume_node'],
      action: { label: 'OPEN_STANDARD_VIEW', type: 'view', target: 'standard' },
    },
    {
      id: 'gl_bajaj',
      label: 'GL_BAJAJ_ECE',
      sublabel: 'Undergraduate · 2026–',
      group: 'EDU',
      x: 245,
      y: 145,
      status: 'PURSUING',
      summary:
        'GL Bajaj Institute of Technology and Management, Greater Noida — Bachelor of Technology in Electronics and Communication Engineering (1st Year).',
      details: [
        'Building core math, physics, electronics & C/Python foundations',
        'Open to hackathons, clubs & peer build sprints',
      ],
      connectedTo: ['vipul_core', 'dav_xii', 'ece_core'],
      action: { label: 'VIEW_EDUCATION', type: 'section', target: 'education' },
    },
    {
      id: 'dav_xii',
      label: 'DAV_KOYLA_NAGAR',
      sublabel: 'Class XII · 2025',
      group: 'EDU',
      x: 115,
      y: 280,
      status: 'COMPLETED',
      summary: 'DAV Public School, Koyla Nagar, Dhanbad — Senior Secondary Education (Class 12th, passed 2025).',
      details: ['Location: Dhanbad, Jharkhand', 'Year: 2025'],
      connectedTo: ['gl_bajaj', 'ggps_x'],
      action: { label: 'VIEW_EDUCATION', type: 'section', target: 'education' },
    },
    {
      id: 'ggps_x',
      label: 'GGPS_DHANBAD',
      sublabel: 'Class X · 2023',
      group: 'EDU',
      x: 165,
      y: 445,
      status: 'COMPLETED',
      summary: 'Guru Gobind Singh Public School, Dhanbad — Secondary Education (Class 10th, passed 2023).',
      details: ['Location: Dhanbad, Jharkhand', 'Year: 2023'],
      connectedTo: ['dav_xii'],
      action: { label: 'VIEW_EDUCATION', type: 'section', target: 'education' },
    },
    {
      id: 'portfolio_live',
      label: 'EZVIPUL_SITE',
      sublabel: 'Live Build · v2.0',
      group: 'BUILD',
      x: 500,
      y: 105,
      status: 'ONLINE',
      summary:
        'This dual-mode dark-cyan portfolio and ModernCV printable resume, built with React, Vite, and TypeScript and auto-deployed via GitHub Actions.',
      details: ['Host: GitHub Pages', 'CI/CD: Actions workflow', 'Modes: NEURAL_MAP + STANDARD_VIEW'],
      connectedTo: ['vipul_core', 'web_dev', 'resume_node'],
      action: { label: 'INSPECT_CASE_STUDY', type: 'project', target: 'portfolio-system' },
    },
    {
      id: 'code_stack',
      label: 'CODE_STACK',
      sublabel: 'Core Languages',
      group: 'SKILL',
      x: 350,
      y: 470,
      status: 'LEARNING',
      summary: 'Core programming languages and problem-solving foundations currently in rotation.',
      details: ['C / C++ · Python · Java · JavaScript · TypeScript', 'Data Structures & Algorithms (In Progress)'],
      connectedTo: ['vipul_core', 'web_dev'],
      action: { label: 'VIEW_CAPABILITIES', type: 'section', target: 'about' },
    },
    {
      id: 'web_dev',
      label: 'WEB_SYSTEMS',
      sublabel: 'Frontend & CI/CD',
      group: 'SKILL',
      x: 645,
      y: 470,
      status: 'ACTIVE',
      summary: 'Modern responsive web engineering with semantic HTML, modular CSS custom properties, React, and Vite.',
      details: ['React · TypeScript · Vite · HTML5 · CSS3', 'Git · GitHub · GitHub Actions Pages CI/CD'],
      connectedTo: ['vipul_core', 'portfolio_live', 'code_stack'],
      action: { label: 'VIEW_CAPABILITIES', type: 'section', target: 'about' },
    },
    {
      id: 'ece_core',
      label: 'ECE_FOUNDATIONS',
      sublabel: 'Hardware Track',
      group: 'SKILL',
      x: 305,
      y: 295,
      status: 'ACTIVE',
      summary: 'First-year Electronics & Communication Engineering track covering circuits, signals, and digital logic basics.',
      details: ['Basic Electronics · Digital Logic Fundamentals', 'Ready for Arduino / ESP32 lab builds'],
      connectedTo: ['vipul_core', 'gl_bajaj'],
      action: { label: 'VIEW_ECE_SLOT', type: 'project', target: 'ece-hardware-slot' },
    },
    {
      id: 'github_node',
      label: 'GITHUB_EZVIPUL',
      sublabel: 'Public Repos',
      group: 'LINK',
      x: 755,
      y: 165,
      status: 'VERIFIED',
      summary: 'Public GitHub profile hosting portfolio source code, CI/CD workflow, and coding repositories like Ping-Pong.',
      details: ['github.com/ezVipul', 'Includes ezVipul.github.io & Ping-Pong'],
      connectedTo: ['vipul_core', 'portfolio_live'],
      action: { label: 'OPEN_GITHUB', type: 'external', target: 'https://github.com/ezVipul' },
    },
    {
      id: 'linkedin_node',
      label: 'LINKEDIN_ID',
      sublabel: 'Professional Profile',
      group: 'LINK',
      x: 840,
      y: 305,
      status: 'VERIFIED',
      summary: 'Connect with Vipul Kumar on LinkedIn for collaborations, student engineering events, and updates.',
      details: ['linkedin.com/in/vipul-kumar-8166862b0'],
      connectedTo: ['vipul_core', 'resume_node'],
      action: {
        label: 'OPEN_LINKEDIN',
        type: 'external',
        target: 'https://www.linkedin.com/in/vipul-kumar-8166862b0',
      },
    },
    {
      id: 'resume_node',
      label: 'RESUME_A4_PDF',
      sublabel: 'ModernCV Sheet',
      group: 'LINK',
      x: 760,
      y: 410,
      status: 'READY',
      summary: 'Standalone one-page A4 resume styled in crisp ModernCV format—ready to print or save as PDF straight from the browser.',
      details: ['Path: /resume.html', 'Single-page A4 print stylesheet'],
      connectedTo: ['vipul_core', 'portfolio_live', 'linkedin_node'],
      action: { label: 'OPEN_RESUME', type: 'external', target: '/resume.html' },
    },
  ] as NeuralNode[],
};
