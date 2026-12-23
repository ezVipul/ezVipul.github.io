/**
 * SINGLE SOURCE OF TRUTH FOR YOUR PORTFOLIO
 * -----------------------------------------
 * Every placeholder string, image path, link, and project lives here.
 * Search for "TODO" in this file to swap in your real details in minutes.
 */

export type ProjectCategory = 'All' | 'Full-Stack' | 'Systems' | 'Product / UI';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  /** Set to false once you replace href with your live repository or demo URL. */
  isPlaceholder?: boolean;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  duration: string;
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
  title: string;
  note: string;
  items: string[];
}

export interface ExperienceItem {
  period: string;
  kind: 'Undergraduate' | 'Higher Secondary' | 'Secondary' | 'Internship' | 'Club / Open Source';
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
  handle: string;
  href: string;
  /** Set to false once you enter your real profile URL. */
  isPlaceholder?: boolean;
}

export const portfolio = {
  // TODO: Verify city and photo framing before publishing
  profile: {
    name: 'Vipul Kumar',
    monogram: 'vk',
    roleLabel: 'B.Tech ECE 1st Year · GL Bajaj',
    availability: 'B.Tech ECE 1st Year · Open to Learning & Collaborations',
    location: 'Greater Noida, India', // TODO: Confirm current city / hometown (Dhanbad, Jharkhand)
    timezone: 'IST (UTC+5:30)',
    email: 'vipul2021a@gmail.com',
    resumeUrl: '/resume.html', // TODO: Replace with '/resume.pdf' when you add your exported PDF to /public
    portrait: '/images/hero-portrait.jpg',
    portraitAlt: 'Portrait of Vipul Kumar',
    portraitCaption: 'Vipul Kumar · GL Bajaj',
    headlineLead: 'Learning to build',
    headlineEmphasis: 'thoughtful software',
    headlineTail: 'step by step.',
    valueProp:
      'First-year B.Tech ECE student at GL Bajaj Institute of Technology and Management exploring programming, electronics fundamentals, and clean web interfaces.',
    degree: 'B.Tech ECE · 1st Year',
    focus: 'GL Bajaj Institute of Technology and Management',
    shippedCount: '4 sample case-study slots',
  },

  nav: [
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  // TODO: Replace with your own 3–6 strongest projects (real metrics beat generic adjectives)
  projects: [
    {
      id: 'fieldnotes',
      index: '01',
      title: 'Fieldnotes',
      category: 'Full-Stack',
      year: '2026',
      role: 'Product Design & Full-Stack Dev',
      duration: '10 weeks',
      summary:
        'An offline-first collaborative study notebook that converts highlighted lecture notes directly into spaced-repetition review cards.',
      outcomeHeadline: 'Key outcome',
      outcomeDetail:
        'Used by 410+ students across 6 courses; median exam-week flashcard recall improved from 64% to 86%.',
      stack: ['React', 'TypeScript', 'IndexedDB', 'Supabase'],
      image: '/images/project-fieldnotes.jpg',
      imageAlt: 'Laptop displaying the warm minimalist Fieldnotes study workspace beside a dotted notebook',
      caseStudy: {
        context:
          'Built during my junior year after watching study groups juggle scattered PDFs, chat threads, and manual Anki decks before midterms.',
        problem:
          'Campus Wi-Fi drops frequently in basement lecture halls, and students abandoned flashcard tools because copying definitions out of notes felt like doing the work twice.',
        approach: [
          'Designed an inline "Highlight → Card" interaction so a single keyboard shortcut turns any Markdown paragraph into a review prompt without leaving the page.',
          'Implemented local-first writes using IndexedDB with an optimistic sync queue so editing and reviewing stay instant even completely offline.',
          'Kept the interface calm and typographically legible—narrow line length, zero gamified streaks, and keyboard-first grading (keys 1–4).',
        ],
        architecture:
          'React + Vite frontend backed by a small Dexie/IndexedDB store and conflict-aware Supabase PostgreSQL sync. Row-level security scopes shared course notebooks to verified campus emails.',
        results: [
          { value: '410+', label: 'Active student readers across 6 courses' },
          { value: '64% → 86%', label: 'Median recall lift after 3 review cycles' },
          { value: '<120ms', label: 'Offline card creation & flip latency' },
        ],
        resultSummary:
          'Within one semester, three student-run study clubs adopted Fieldnotes as their shared revision base, trimming pre-exam deck setup time by more than half.',
        nextSteps:
          'Adding CRDT-based simultaneous cursors and accessible PDF citation jump-links for next semester.',
      },
      links: [
        { label: 'Live demo (TODO)', href: '#demo-fieldnotes', isPlaceholder: true },
        { label: 'Source code (TODO)', href: '#repo-fieldnotes', isPlaceholder: true },
      ],
    },
    {
      id: 'transitpulse',
      index: '02',
      title: 'TransitPulse',
      category: 'Product / UI',
      year: '2025',
      role: 'Frontend Lead & API Design',
      duration: '6 weeks',
      summary:
        'A lightweight mobile-first shuttle tracker replacing static PDF timetables with live campus stop ETAs and delay alerts.',
      outcomeHeadline: 'Key outcome',
      outcomeDetail:
        'Cut average stop wait-time uncertainty by 39% for 1,200+ weekly riders on slow 3G mobile connections.',
      stack: ['TypeScript', 'Node.js', 'WebSockets', 'PostgreSQL'],
      image: '/images/project-transitpulse.jpg',
      imageAlt: 'Smartphone showing the minimalist TransitPulse cream and terracotta campus shuttle route map',
      caseStudy: {
        context:
          'Our university runs six loop shuttles between hostels and lab buildings, yet arrival times lived in a pinned WhatsApp image updated once a year.',
        problem:
          'During monsoon evenings, students waited 15–20 minutes unsure whether a shuttle had just left or was stuck at the north gate.',
        approach: [
          'Ran quick hallway interviews with 18 daily commuters and learned they only wanted two things at a glance: next arrival countdown and whether the loop is delayed.',
          'Built a Swiss-map inspired route view with high-contrast stop nodes so the entire screen stays legible one-handed in bright daylight.',
          'Kept payload size under 85 KB gzipped with aggressive HTTP caching and automatic SSE/WebSocket reconnects on flaky campus cellular coverage.',
        ],
        architecture:
          'Lightweight driver check-in client sends GPS pings every 8 seconds to a Node.js ingestion service; smoothed rolling averages broadcast live ETAs via WebSockets while storing historical delay patterns in PostgreSQL.',
        results: [
          { value: '1,200+', label: 'Weekly student riders during peak term' },
          { value: '39%', label: 'Drop in perceived wait-time uncertainty' },
          { value: '82 KB', label: 'Initial gzipped page payload' },
        ],
        resultSummary:
          'Featured in the annual campus engineering showcase and now maintained by a pair of sophomore volunteers using the runbook I wrote.',
        nextSteps:
          'Integrating wheelchair-accessible shuttle flags and screen-reader-friendly live ETA announcements.',
      },
      links: [
        { label: 'Live demo (TODO)', href: '#demo-transitpulse', isPlaceholder: true },
        { label: 'Source code (TODO)', href: '#repo-transitpulse', isPlaceholder: true },
      ],
    },
    {
      id: 'shelfswap',
      index: '03',
      title: 'ShelfSwap',
      category: 'Full-Stack',
      year: '2025',
      role: 'Solo Builder',
      duration: '8 weeks',
      summary:
        'A verified peer-to-peer marketplace helping students buy, lend, and pass down expensive textbooks and electronics lab kits.',
      outcomeHeadline: 'Key outcome',
      outcomeDetail:
        'Facilitated 180+ semester-start handoffs, saving students an estimated ₹1.6L over new bookstore prices.',
      stack: ['React', 'Express', 'Prisma', 'PostgreSQL'],
      image: '/images/project-shelfswap.jpg',
      imageAlt: 'Minimalist linen hardcover textbooks stacked beside a kraft electronics lab kit box',
      caseStudy: {
        context:
          'Every semester, graduating seniors left Arduino kits and algorithm textbooks in hostel cupboards while incoming batches paid full retail price.',
        problem:
          'Generic classifieds attracted spam, lacked course-code filtering, and made arranging safe on-campus handoffs tedious.',
        approach: [
          'Scoped listings strictly by verified institute email and course code so buyers find exact syllabus editions in under 10 seconds.',
          'Replaced endless back-and-forth messaging with structured pickup slots at the library lobby.',
          'Built a minimal seller dashboard to mark items reserved, handed off, or relisted with one tap.',
        ],
        architecture:
          'TypeScript REST API built with Express and Prisma over PostgreSQL, featuring transactional reservation locks to prevent double-booking during the busy add/drop week.',
        results: [
          { value: '180+', label: 'Completed campus handoffs in launch term' },
          { value: '₹1.6L', label: 'Estimated savings vs. retail purchases' },
          { value: '0', label: 'Double-booked reservations via DB locks' },
        ],
        resultSummary:
          'Launched during orientation week with zero paid marketing—word spread through two hostel Discord servers and the robotics club.',
        nextSteps:
          'Adding condition photo checklists and optional semester-long deposit tracking for shared hardware kits.',
      },
      links: [
        { label: 'Case write-up (TODO)', href: '#demo-shelfswap', isPlaceholder: true },
        { label: 'Source code (TODO)', href: '#repo-shelfswap', isPlaceholder: true },
      ],
    },
    {
      id: 'echolog',
      index: '04',
      title: 'EchoLog',
      category: 'Systems',
      year: '2026',
      role: 'Systems Tooling & UI',
      duration: '5 weeks',
      summary:
        'A local-first trace viewer and CLI wrapper that turns noisy latency logs from distributed-systems labs into clean timeline bars.',
      outcomeHeadline: 'Key outcome',
      outcomeDetail:
        'Adopted by 24 lab teams in our OS & Networks course, cutting bottleneck triage time from ~30 min to under 6 min.',
      stack: ['Python', 'TypeScript', 'Canvas API', 'SQLite'],
      image: '/images/project-echolog.jpg',
      imageAlt: 'Laptop showing dark espresso EchoLog timeline bars and terracotta latency markers on a warm desk',
      caseStudy: {
        context:
          'While building a toy Raft key-value store for a systems assignment, grepping thousands of interleaved log lines made spotting lock contention painfully slow.',
        problem:
          'Production tracing stacks (Jaeger/Grafana) felt overly heavy to spin up on student laptops just to inspect a 90-second benchmark run.',
        approach: [
          'Wrote a zero-config CLI parser that reads standard JSONL or timestamped stdout logs into a single portable SQLite file.',
          'Rendered zoomable span timelines on HTML Canvas so 50,000+ events stay silky at 60 fps on modest laptops.',
          'Highlighted tail-latency outliers in a single muted terracotta marker color so bottlenecks stand out immediately.',
        ],
        architecture:
          'Python CLI ingests and indexes spans into SQLite; a tiny static React viewer queries time-window slices over a local HTTP endpoint with zero cloud dependencies.',
        results: [
          { value: '24 teams', label: 'Used EchoLog during course lab demos' },
          { value: '5× faster', label: 'Median triage time for lock contention' },
          { value: '60 fps', label: 'Pan/zoom across 50k timeline spans' },
        ],
        resultSummary:
          'Our course instructor linked EchoLog in the optional lab toolkit appendix for incoming students taking Distributed Systems.',
        nextSteps:
          'Publishing a single-binary CLI release and adding side-by-side diffing between two benchmark runs.',
      },
      links: [
        { label: 'Documentation (TODO)', href: '#docs-echolog', isPlaceholder: true },
        { label: 'Source code (TODO)', href: '#repo-echolog', isPlaceholder: true },
      ],
    },
  ] as Project[],

  // TODO: Rewrite this short bio in your own voice — keep it grounded and human
  about: {
    paragraphs: [
      'I’m Vipul Kumar, a first-year B.Tech student in Electronics and Communication Engineering (ECE) at GL Bajaj Institute of Technology and Management, building a strong foundation in programming, problem solving, and modern web development.',
      'Before college, I completed my Class 10th from Guru Gobind Singh Public School, Dhanbad (2023) and my Class 12th from DAV Public School, Koyla Nagar, Dhanbad (2025)—where my curiosity for engineering and technology took shape.',
      'Right now I’m focused on sharpening fundamentals, building small practical projects, and connecting with peers, mentors, and student communities to learn by shipping.', // TODO: Add your clubs or specific ECE/software goals
    ],
    facts: [
      { label: 'College', value: 'GL Bajaj (GLBITM)' },
      { label: 'Branch & Year', value: 'B.Tech ECE · 1st Year' },
      { label: 'Hometown', value: 'Dhanbad, Jharkhand' },
      { label: 'Currently learning', value: 'DSA & Web Dev (TODO)' },
    ],
    capabilities: [
      {
        title: 'Programming',
        note: 'Core languages (TODO: edit to match yours)',
        items: ['C / C++', 'Python', 'Java', 'JavaScript', 'Problem Solving'],
      },
      {
        title: 'Web Foundations',
        note: 'Building clean responsive pages',
        items: ['HTML5', 'CSS3', 'React', 'TypeScript', 'Responsive Design'],
      },
      {
        title: 'Tools & Workflow',
        note: 'Everyday student dev setup',
        items: ['Git & GitHub', 'VS Code', 'Linux Basics', 'Figma', 'Debugging'],
      },
    ] as CapabilityGroup[],
  },

  // Real education history provided by Vipul Kumar — TODO: fill in batch years, scores, and activities
  experience: [
    {
      period: '2026 — Present',
      kind: 'Undergraduate',
      role: 'B.Tech in Electronics & Communication Engineering (1st Year)',
      organization: 'GL Bajaj Institute of Technology and Management',
      location: 'Greater Noida, Uttar Pradesh',
      bullets: [
        'Currently pursuing first year of B.Tech in ECE (TODO: confirm batch years, e.g., 2026–2030).',
        'Building foundations in programming, electronics fundamentals, mathematics, and hands-on web projects.',
        'TODO: Add college coding/ECE clubs, hackathons, or semester coursework highlights.',
      ],
    },
    {
      period: '2025',
      kind: 'Higher Secondary',
      role: 'Senior Secondary Education (Class 12th)',
      organization: 'DAV Public School, Koyla Nagar, Dhanbad',
      location: 'Dhanbad, Jharkhand',
      bullets: [
        'Completed Class 12th in 2025 (TODO: add stream, board, and percentage if you wish).',
        'TODO: Add any academic achievements, science/tech competitions, or school leadership roles.',
      ],
    },
    {
      period: '2023',
      kind: 'Secondary',
      role: 'Secondary Education (Class 10th)',
      organization: 'Guru Gobind Singh Public School, Dhanbad',
      location: 'Dhanbad, Jharkhand',
      bullets: [
        'Completed Class 10th in 2023 (TODO: add board and percentage/grade if you wish).',
        'TODO: Add memorable school clubs, Olympiads, or awards.',
      ],
    },
  ] as ExperienceItem[],

  // TODO: Replace with a real quote from a faculty mentor, senior, or teammate (or remove this card)
  testimonial: {
    quote:
      'Replace this placeholder with a short note from a professor, club lead, or teammate once you collaborate on your first project or hackathon.',
    author: 'Reference Placeholder',
    role: 'Faculty Mentor / Teammate (TODO: Update in src/data/portfolio.ts)',
  },

  // TODO: Replace these placeholders with your real certificates, hackathons, coding profiles, or awards
  recognition: [
    {
      title: 'Hackathons & College Events (TODO)',
      year: '2026',
      detail: 'Add your participation or wins from GL Bajaj tech fests, workshops, or coding contests.',
    },
    {
      title: 'Online Courses & Certifications (TODO)',
      year: '2026',
      detail: 'List verified certificates you complete (e.g., CS50, NPTEL, freeCodeCamp, or Coursera).',
    },
    {
      title: 'Coding Milestones (TODO)',
      year: '2026',
      detail: 'Share your LeetCode, CodeChef, Codeforces, or GitHub streak milestones.',
    },
  ] as RecognitionItem[],

  socials: [
    { label: 'GitHub', handle: 'github.com/ezVipul', href: 'https://github.com/ezVipul', isPlaceholder: false },
    { label: 'LinkedIn', handle: 'in/vipul-kumar-8166862b0', href: 'https://www.linkedin.com/in/vipul-kumar-8166862b0', isPlaceholder: false },
    { label: 'Resume', handle: 'View printable sheet', href: '/resume.html', isPlaceholder: false },
    { label: 'Email', handle: 'vipul2021a@gmail.com', href: 'mailto:vipul2021a@gmail.com', isPlaceholder: false },
  ] as SocialLink[],
};
