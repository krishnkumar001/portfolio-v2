import type {
  CertificationItem,
  CoverLetterData,
  EducationItem,
  ExperienceItem,
  LearningTrackItem,
  ProfileData,
  ProjectItem,
  SkillGroup,
  StatItem,
} from '../types/portfolio';

export const PROFILE: ProfileData = {
  name: 'Krishna Kumar S',
  initials: 'KK',
  role: 'React Native Developer',
  roles: [
    'React Native Developer',
    'Immediate Joiner · iOS & Android',
    'TypeScript & React.js Builder',
    'Node.js & Python Backend Exposure',
  ],
  tagline:
    'Building and shipping production Android & iOS applications with custom map SDKs, real-time messaging, and clean cross-platform architecture.',
  bio: 'React Native Developer with 2 years 6 months of professional experience (May 2024 – Nov 2026), plus a 5-month front-end internship, building and shipping production Android and iOS apps, with backend exposure in Node.js, MongoDB, PostgreSQL and Python. Delivered Namma Ooru Taxi (10K+ users), Hospitality Pulse and Parent Application (myGooRoo) on Google Play and the Apple App Store, with hands-on work in custom map SDK integration, iOS in-app purchases, Git/GitHub release workflows, and CI/CD pipelines. Uses AI tools (Claude agents, Google Antigravity agent, ChatGPT) for faster development, debugging and documentation.',
  location: 'Tamil Nadu, India',
  email: 'krishnakumar4959@gmail.com',
  phone: '+91 6382124766',
  availability: 'React Native Developer · Immediate Joiner',
  resumeUrl: `${import.meta.env.BASE_URL}Krishna-Kumar-S-Resume.pdf`,
  resumeFileName: 'Krishna-Kumar-S-Resume.pdf',
  coverLetterUrl: `${import.meta.env.BASE_URL}Krishna-Kumar-S-Cover-Letter.pdf`,
  coverLetterFileName: 'Krishna-Kumar-S-Cover-Letter.pdf',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/krishnkumar001',
      handle: 'github.com/krishnkumar001',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/krishnakumar4959',
      handle: 'in/krishnakumar4959',
    },
    {
      label: 'Email',
      href: 'mailto:krishnakumar4959@gmail.com',
      handle: 'krishnakumar4959@gmail.com',
    },
    {
      label: 'Phone',
      href: 'tel:+916382124766',
      handle: '+91 6382124766',
    },
  ],
  languages: [
    'Tamil (Native)',
    'English (Professional Working Proficiency)',
    'Malayalam (Speaking - Intermediate)',
  ],
};

export const STATS: StatItem[] = [
  {
    label: 'Experience',
    value: '2.5+ Yrs',
    detail: 'May 2024 – Nov 2026 + 5-month front-end internship',
  },
  {
    label: 'App Users',
    value: '10K+',
    detail: 'Namma Ooru Taxi live on Google Play & Apple App Store',
  },
  {
    label: 'Push Reach',
    value: '20,000',
    detail: 'Real-time Firebase alerts in Parent App (myGooRoo)',
  },
  {
    label: 'Availability',
    value: 'Immediate',
    detail: 'Ready to join & ship production Android / iOS releases',
  },
];

const CORE_MOBILE_SKILLS = [
  { name: 'React Native & CLI', level: 'Expert' },
  { name: 'TypeScript', level: 'Expert' },
  { name: 'JavaScript (ES6+)', level: 'Expert' },
  { name: 'React.js', level: 'Expert' },
  { name: 'Redux & Redux Toolkit', level: 'Expert' },
  { name: 'Context API & React Navigation', level: 'Expert' },
  { name: 'Native Modules (RN New Arch)', level: 'Advanced' },
  { name: 'Android (Java / Kotlin)', level: 'Advanced' },
  { name: 'iOS (Swift)', level: 'Advanced' },
  { name: 'iOS In-App Purchases & Meta Ads', level: 'Advanced' },
];

const BACKEND_MAPS_SKILLS = [
  { name: 'REST APIs (Axios / Fetch)', level: 'Expert' },
  { name: 'Node.js', level: 'Advanced' },
  { name: 'MongoDB & PostgreSQL', level: 'Advanced' },
  { name: 'Python', level: 'Intermediate' },
  { name: 'PHP & MySQL', level: 'Intermediate' },
  { name: 'Socket.IO & WebSockets', level: 'Advanced' },
  { name: 'Firebase (FCM) & Push Alerts', level: 'Expert' },
  { name: 'Custom Map SDK (iOS & Android)', level: 'Advanced' },
  { name: 'Geolocation, GPS & Camera', level: 'Expert' },
  { name: 'Permissions & Deep Linking', level: 'Expert' },
];

const RELEASE_GIT_CICD_SKILLS = [
  { name: 'Git & GitHub (Branching & Tags)', level: 'Expert' },
  { name: 'CI/CD Pipelines (GitHub Actions)', level: 'Advanced' },
  { name: 'Google Play Console', level: 'Expert' },
  { name: 'App Store Connect & TestFlight', level: 'Expert' },
  { name: 'Signed APK / IPA Releases', level: 'Expert' },
  { name: 'Xcode, Android Studio & Gradle', level: 'Advanced' },
  { name: 'CocoaPods & ESLint', level: 'Advanced' },
  { name: 'Postman, Jira, VS Code & Flipper', level: 'Advanced' },
  { name: 'Claude Agents & Google Antigravity', level: 'Expert' },
  { name: 'ChatGPT AI-Assisted Workflows', level: 'Expert' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Core & Mobile',
    description:
      'Cross-platform Android & iOS engineering with React Native, TypeScript, and native modules',
    items: CORE_MOBILE_SKILLS,
  },
  {
    category: 'Backend, APIs & Maps',
    description:
      'Real-time services, database integration, custom map SDKs, and device hardware features',
    items: BACKEND_MAPS_SKILLS,
  },
  {
    category: 'Release, Git & CI/CD',
    description:
      'Git/GitHub release branching, CI/CD pipelines, store deployments, and AI-accelerated workflows',
    items: RELEASE_GIT_CICD_SKILLS,
  },
  {
    category: 'All Skills',
    description:
      'Complete technical stack spanning React Native, native iOS/Android, backend APIs, Git/GitHub, CI/CD, and AI tooling',
    items: [...CORE_MOBILE_SKILLS, ...BACKEND_MAPS_SKILLS, ...RELEASE_GIT_CICD_SKILLS],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Data Analytics with Python', issuer: 'NPTEL' },
  { title: 'Python Programming', issuer: 'GUVI' },
  { title: 'AI Master Class using Python', issuer: '30 Days DO-A-THON' },
  { title: 'Postman Master Class Series', issuer: 'Postman' },
  { title: 'Fundamentals of Python and Machine Learning', issuer: 'Master Class' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'namma-ooru-taxi',
    title: 'Namma Ooru Taxi',
    category: 'Full-Stack',
    summary:
      'Production ride-hailing app with 10K+ users, live on Google Play and the Apple App Store.',
    description:
      'Built the Acting Trip flow letting customers book a driver for their own vehicle, integrated a custom native map SDK in place of Google Maps, implemented iOS In-App Purchases, and contributed to Node.js/MongoDB/PostgreSQL services with a Python ride match engine.',
    highlights: [
      'Built the Acting Trip flow processing 100 monthly bookings in supported locations',
      'Integrated a custom map SDK in React Native for iOS (Swift) and Android in place of Google Maps',
      'Implemented iOS in-app purchases and guided builds through App Store Connect review',
      'Developed backend services with Node.js, MongoDB, PostgreSQL and a Python ride match engine',
    ],
    metrics: [
      { label: 'Active Users', value: '10K+' },
      { label: 'Monthly Acting Trips', value: '100' },
      { label: 'Platforms', value: 'iOS & Android' },
    ],
    tech: ['React Native', 'Swift', 'Android', 'Node.js', 'MongoDB', 'PostgreSQL', 'Python'],
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.virtualmaze.prcustomer',
    appStoreUrl: 'https://apps.apple.com/in/app/namma-ooru-taxi-auto-cabs/id6751714422',
    year: '2026',
    featured: true,
    accent: '#6366f1',
  },
  {
    id: 'hospitality-pulse',
    title: 'Hospitality Pulse - CAP Digisoft',
    category: 'Enterprise',
    summary:
      'Role-based hotel and staff management app live on Google Play and the Apple App Store.',
    description:
      'Engineered cross-platform React Native + TypeScript workflows across 5 management tiers (Admin, Regional Manager, Area Manager, General Manager, and Staff) with real-time Firebase Cloud Messaging alerts.',
    highlights: [
      'Built role-based hotel and staff workflows supporting 40 daily users across 5 hierarchy levels',
      'Integrated REST APIs and Firebase push notifications for operational alerts reaching 299 users',
      'Migrated React Native codebase from v0.73 to v0.77 including New Architecture adoption',
    ],
    metrics: [
      { label: 'Daily Users', value: '40' },
      { label: 'Alert Reach', value: '299' },
      { label: 'RN Upgrade', value: '0.73 → 0.77' },
    ],
    tech: ['React Native', 'TypeScript', 'REST APIs', 'Firebase FCM', 'ESLint'],
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jnphotel',
    appStoreUrl: 'https://apps.apple.com/in/app/hospitality-pulse/id6739565119',
    year: '2025',
    featured: true,
    accent: '#0ea5e9',
  },
  {
    id: 'parent-application',
    title: 'Parent Application (myGooRoo) - CAP Digisoft',
    category: 'Mobile App',
    summary:
      'Student activity tracking app live on Google Play and the Apple App Store with Firebase alerts to 20,000 users.',
    description:
      'Delivered the Parent App (myGooRoo) companion experience featuring real-time Firebase push alerts for 20,000 users, class scheduling, attended vs. missed session history, and subject-wise progress dashboards.',
    highlights: [
      'Built class scheduling, session history (attended vs. missed), and subject-wise progress views',
      'Integrated Firebase Cloud Messaging for real-time alerts to 20,000 users',
      'Optimized data handling and caching for a responsive iOS & Android experience',
    ],
    metrics: [
      { label: 'Push Users', value: '20,000' },
      { label: 'Notifications', value: 'Real-Time' },
      { label: 'Platforms', value: 'iOS & Android' },
    ],
    tech: ['React Native', 'Firebase FCM', 'REST APIs', 'State Management'],
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.parentappmgr',
    appStoreUrl: 'https://apps.apple.com/us/app/parent-app-mygooroo/id6503639466',
    year: '2025',
    featured: true,
    accent: '#8b5cf6',
  },
  {
    id: 'reeler-meeting-tickets',
    title: 'Reeler - Meeting Ticket Management',
    category: 'Mobile App',
    summary:
      'Location-aware meeting and ticket coordination app with sender/receiver workflows and navigation.',
    description:
      'Implemented synchronized sender/receiver ticket lifecycles, live status updates, GPS location tracking, and integrated meeting navigation.',
    highlights: [
      'Implemented sender and receiver ticket workflows with real-time status synchronization',
      'Integrated GPS location features and turn-by-turn meeting navigation',
    ],
    metrics: [
      { label: 'Workflow', value: '2-Way Sync' },
      { label: 'Location', value: 'Live GPS' },
      { label: 'Distribution', value: 'Client Build' },
    ],
    tech: ['React Native', 'GPS / Geolocation', 'REST APIs', 'Navigation'],
    availabilityNote: 'Client / Private Build (not listed on public stores)',
    year: '2025',
    accent: '#10b981',
  },
  {
    id: 'iledger-truck-management',
    title: 'iLedger / Truck Management Apps',
    category: 'Enterprise',
    summary:
      'Logistics & fleet operations suite with QR-based truck identification, PDF reports, and automated emails.',
    description:
      'Built role-based workflows tailored for vendors, drivers, and mechanics, featuring instant QR truck scanning, downloadable PDF reporting, and automated email delivery.',
    highlights: [
      'Built role-based vendor, driver, and mechanic workflows across fleet operations',
      'Implemented QR-based truck identification, PDF report generation, and automated email delivery',
    ],
    metrics: [
      { label: 'Roles', value: '3 Portals' },
      { label: 'Scanning', value: 'QR Code' },
      { label: 'Distribution', value: 'Enterprise' },
    ],
    tech: ['React Native', 'QR Scanner', 'PDF Generation', 'REST APIs'],
    availabilityNote: 'Enterprise / Private Distribution',
    year: '2024',
    accent: '#f59e0b',
  },
  {
    id: 'pace-employee-app',
    title: 'Pace - Employee Management App',
    category: 'Mobile App',
    summary:
      'Internal workforce mobile suite covering payslips, calendar, attendance, check-in/check-out, and shifts.',
    description:
      'Constructed core React Native modules at Raylong Solutions for employee self-service, attendance tracking, and shift management (currently pre-release).',
    highlights: [
      'Built payslip generation, interactive calendar, and attendance tracking modules',
      'Implemented check-in/check-out flows and shift-management screens',
    ],
    metrics: [
      { label: 'Core Modules', value: '5+' },
      { label: 'Stage', value: 'Pre-Release' },
      { label: 'Platform', value: 'iOS & Android' },
    ],
    tech: ['React Native', 'TypeScript', 'Redux Toolkit', 'Git / GitHub'],
    availabilityNote: 'Pre-Release (not yet publicly released)',
    year: '2026',
    accent: '#ec4899',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-raylong',
    role: 'React Native Developer',
    organization: 'Raylong Solutions',
    period: 'Aug 2026 - Nov 2026',
    location: 'Coimbatore, India',
    employmentType: 'Contract',
    summary:
      'Delivered key production features, native map SDK integration, iOS in-app purchases, and backend/AI-assisted workflows for Namma Ooru Taxi and Pace.',
    achievements: [
      'Built the Acting Trip flow for Namma Ooru Taxi (live on Google Play & Apple App Store with 10K+ users).',
      'Integrated a custom map SDK in React Native for iOS (Swift) and Android in place of Google Maps.',
      'Implemented iOS in-app purchases and managed App Store Connect review submission.',
      'Developed backend services with Node.js, MongoDB, PostgreSQL and used Python for the ride match engine.',
      'Managed release branching and version tagging in Git/GitHub, and built core HR modules for Pace.',
    ],
    tech: ['React Native', 'Swift', 'Android', 'Node.js', 'MongoDB', 'PostgreSQL', 'Python', 'Git / GitHub'],
  },
  {
    id: 'exp-cap-junior',
    role: 'Junior Software Engineer',
    organization: 'CAP Digisoft Solutions Pvt. Ltd',
    period: 'May 2024 - Aug 2026',
    location: 'Coimbatore, India',
    employmentType: 'Full-Time',
    summary:
      'Built and maintained multiple production React Native + TypeScript mobile apps across hospitality, education, ticketing, and logistics.',
    achievements: [
      'Developed Hospitality Pulse with role-based workflows for Admin, Regional/Area/General Managers, and Staff.',
      'Integrated REST APIs and Firebase Cloud Messaging for shift scheduling, housekeeping, and maintenance alerts.',
      'Produced signed Android/iOS builds, enforced code quality with ESLint, and resolved cross-platform bugs.',
      'Migrated React Native applications from v0.73 to v0.77, including New Architecture adoption.',
    ],
    tech: ['React Native', 'TypeScript', 'Firebase FCM', 'REST APIs', 'ESLint'],
  },
  {
    id: 'exp-cap-intern',
    role: 'Front End Intern',
    organization: 'CAP Digisoft Solutions Pvt. Ltd',
    period: 'Dec 2023 - Apr 2024',
    location: 'Coimbatore, India',
    employmentType: 'Internship',
    summary:
      '5-month front-end internship building responsive web UI components and integrating RESTful services.',
    achievements: [
      'Built reusable responsive UI components with React.js, HTML5, and CSS3.',
      'Integrated REST APIs and contributed to state management, code reviews, unit testing, and documentation.',
    ],
    tech: ['React.js', 'HTML5', 'CSS3', 'REST APIs', 'Unit Testing'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-msc',
    level: 'Postgraduate',
    degree: 'M.Sc., Computer Science',
    institution: 'Bharathiar University',
    location: 'Coimbatore, India',
    period: 'Jun 2022 - Apr 2024',
    score: '76%',
    highlights: [
      'Advanced study in algorithms, Python, data analytics, and software systems.',
      'Completed industry front-end internship alongside postgraduate coursework.',
    ],
  },
  {
    id: 'edu-bsc',
    level: 'Undergraduate',
    degree: 'B.Sc., Computer Science',
    institution: 'Government Arts and Science College',
    location: 'Gudalur, India',
    period: 'Jun 2019 - Apr 2022',
    score: '71%',
    highlights: [
      'Core foundations in programming, databases, operating systems, and web technologies.',
    ],
  },
  {
    id: 'edu-12th',
    level: 'Higher Secondary (12th)',
    degree: 'HSC - Higher Secondary Certificate',
    institution: 'Government Higher Secondary School',
    location: 'Bitherkad',
    score: '60%',
    highlights: ['Completed higher secondary schooling at Government Higher Secondary School, Bitherkad.'],
  },
  {
    id: 'edu-10th',
    level: 'Secondary (10th)',
    degree: 'SSLC - Secondary School Leaving Certificate',
    institution: 'Government Higher Secondary School',
    location: 'Bitherkad',
    score: '82%',
    highlights: [
      'Achieved 82% aggregate in 10th board examinations at Government Higher Secondary School, Bitherkad.',
    ],
  },
];

export const COVER_LETTER: CoverLetterData = {
  badge: 'React Native Developer | Immediate Joiner',
  greeting: 'Dear Hiring Team,',
  introParagraphs: [
    "I'm Krishna Kumar S, a React Native Developer with 2 years and 6 months of professional experience, along with 5 months of front-end internship experience, in developing and maintaining cross-platform mobile applications for Android and iOS.",
    'My experience extends beyond UI development, including native integrations, performance improvements, production releases, and working on real-world applications used by customers.',
  ],
  highlights: [
    'Developed and maintained production mobile applications published on Google Play Store and Apple App Store.',
    'Migrated React Native applications from v0.73 to v0.77, including New Architecture adoption.',
    'Implemented native Android (Java/Kotlin) and iOS (Swift) functionalities.',
    'Integrated custom Map SDKs, In-App Purchases, REST APIs, Socket.IO, Firebase, and FCM.',
    'Managed app releases, signed builds, TestFlight distribution, and Git/GitHub workflows.',
    'Contributed to applications such as Namma Ooru Taxi (10K+ users), Hospitality Pulse, and Pace.',
  ],
  closingParagraphs: [
    'I am passionate about building scalable mobile applications, solving technical challenges, and continuously improving my development skills. I am currently available to join immediately and looking for an opportunity where I can contribute my experience and grow with a strong development team.',
    'I have attached my resume for your review. I would appreciate the opportunity to discuss how my skills and experience align with your requirements.',
    'Thank you for your time and consideration.',
  ],
  signOff: 'Best regards,',
  signatureName: 'Krishna Kumar S',
  signatureRole: 'React Native Developer',
};

export const CURRENT_LEARNING: LearningTrackItem[] = [
  {
    id: 'ai-ml',
    badge: 'Track 01 · Foundations',
    title: 'AI & Machine Learning',
    subtitle: 'Python ML Pipelines, Embeddings & Data Intelligence',
    status: 'Active Study',
    accent: '#818cf8',
    summary:
      'Deepening hands-on knowledge in Machine Learning workflows with Python, feature engineering, vector embeddings, and evaluating real-world prediction models.',
    pillars: [
      'Supervised & unsupervised ML workflows, model evaluation metrics, and data preprocessing in Python',
      'Vector embeddings, semantic similarity search, and Retrieval-Augmented Generation (RAG) fundamentals',
      'Connecting Python data & ML services cleanly with Node.js / PostgreSQL / MongoDB app backends',
      'Applying data analytics foundations (NPTEL & Python ML training) to production product telemetry',
    ],
    buildingNow:
      'Building Python-backed semantic matching & data-scoring utilities that pair naturally with mobile & backend APIs.',
    stack: ['Python', 'Machine Learning', 'Embeddings', 'RAG Concepts', 'Data Analytics'],
  },
  {
    id: 'mobile-ai',
    badge: 'Track 02 · Mobile Architecture',
    title: 'AI Integration in Mobile Apps',
    subtitle: 'React Native LLM Streaming, Smart Assistants & Native UX',
    status: 'Hands-On Building',
    accent: '#38bdf8',
    summary:
      'Bringing intelligent, low-latency AI experiences directly into React Native iOS & Android apps with streaming UI, smart contextual actions, and reliable fallback states.',
    pillars: [
      'Streaming LLM responses (SSE / WebSockets) into smooth, 60fps React Native chat & assistant interfaces',
      'Context-aware mobile workflows combining GPS/location, camera inputs, and structured AI actions',
      'API orchestration, token-cost awareness, response caching, and graceful offline/retry handling on mobile',
      'Bridging native iOS (Swift) & Android capabilities with AI-powered booking, search, and support flows',
    ],
    buildingNow:
      'Prototyping streaming AI assistant flows inside React Native with structured JSON UI cards and native device triggers.',
    stack: ['React Native', 'LLM APIs', 'SSE Streaming', 'WebSockets', 'Swift / Kotlin Bridges'],
  },
  {
    id: 'prompt-agentic',
    badge: 'Track 03 · Next-Gen Workflows',
    title: 'Prompt Engineering & Agentic AI',
    subtitle: 'Tool Calling, Multi-Step Agents & AI-Native Engineering',
    status: 'Daily Practice',
    accent: '#34d399',
    summary:
      'Designing deterministic system prompts, tool-calling schemas, and multi-step agentic pipelines to automate complex engineering, debugging, and app workflows.',
    pillars: [
      'Structured system prompting, few-shot patterns, and strict JSON schema outputs for reliable automation',
      'Agentic AI patterns: planning, tool calling, context retrieval, self-verification, and safe guardrails',
      'Multi-agent coding, automated debugging, and architecture review using Claude Agents & Google Antigravity',
      'Designing prompt evaluation loops to improve consistency, accuracy, and latency across iterations',
    ],
    buildingNow:
      'Crafting reusable agentic prompt workflows and tool-calling blueprints for rapid full-stack mobile feature delivery.',
    stack: ['Prompt Engineering', 'Agentic AI', 'Tool Calling', 'Claude Agents', 'Google Antigravity'],
  },
];
