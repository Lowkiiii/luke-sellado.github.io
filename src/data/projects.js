export const projects = [
  {
    slug: 'project-aphrodite', title: 'Project Aphrodite', category: 'AI automation platform',
    summary: 'An event-driven creator operations platform that coordinates fan engagement across eight models.',
    role: 'Lead Programmer & Backend Developer', period: 'Sep 2025-Nov 2026', image: '/luke-sellado.github.io/project-images/aphrodite-dashboard.webp', imageAlt: 'Aphrodite operator dashboard showing script purchase metrics for the last 24 hours',
    tags: ['Python', 'AsyncIO', 'Redis Streams', 'PostgreSQL', 'Docker', 'Google Cloud', 'OpenAI API'],
    problem: 'Creator operations needed to handle high message volume consistently while supporting model-specific context and revenue workflows.',
    work: 'Led backend development of an event-driven microservices platform and multi-agent orchestration. Built asynchronous processing, stream-based coordination, persistence, and production deployment workflows. The codebase initializes six top-level orchestration components, including deterministic control logic, plus four internal helper components. They are not ten independent agents, and they do not all run on every message.',
    impact: 'The automation handled an estimated 1,000-2,000 fans per day across the supported operations.',
    note: 'Separately, reported PPV revenue was approximately $1,000-$2,000 per day during operating periods. The dashboard image shows one 24-hour reporting window, not a daily average.',
    gallery: [
      { src: '/luke-sellado.github.io/project-images/aphrodite-dashboard.webp', alt: 'Aphrodite operator dashboard with a 24-hour view; fan identifiers are blurred', caption: 'Operator dashboard: a 24-hour view of script purchase activity. Fan identifiers are blurred.' },
      { src: '/luke-sellado.github.io/project-images/aphrodite-architecture.svg', alt: 'High-level map of the Aphrodite event-driven orchestration components', caption: 'High-level component map based on the local orchestrator code. Components are context-dependent and do not all run for every message.' },
    ],
  },
  {
    slug: 'ai-dental-receptionist', title: 'AI Dental Receptionist', category: 'Voice AI',
    summary: 'A voice receptionist concept that answers routine questions and supports appointment booking for a dental clinic.',
    role: 'Freelance AI Developer', period: 'Freelance project', image: '/luke-sellado.github.io/project-images/ai-dental-workflow.webp', imageAlt: 'Illustrated AI dental receptionist workflow',
    tags: ['n8n', 'ElevenLabs', 'Voice AI', 'Calendar integration'],
    problem: 'Dental offices need a reliable way to handle routine inbound calls when staff are busy or unavailable.',
    work: 'Designed the voice agent flow for FAQs, caller intent, and appointment scheduling with a calendar integration.',
    impact: 'Demonstrates a practical voice automation path for routine front-desk calls. The supplied image is a workflow illustration, not a product screenshot.',
  },
  {
    slug: 'client-workflow-automation', title: 'Client Workflow Automation', category: 'Business automation',
    summary: 'An n8n workflow connecting quote generation, CRM updates, and client communications.',
    role: 'Freelance Automation Developer', period: 'Freelance project', image: '/luke-sellado.github.io/project-images/client-workflow.webp', imageAlt: 'Illustrated client workflow automation diagram',
    tags: ['n8n', 'SharePoint', 'Monday.com', 'Xero', 'Microsoft Excel'],
    problem: 'Manual handoffs between quoting, customer records, and follow-up messages create delays and repetitive work.',
    work: 'Learned and implemented n8n to connect employee-submitted information with Monday.com, automate SharePoint folder creation, generate quotes in Xero, and update Microsoft Excel. The workflow replaces repeated manual transfers between business tools.',
    impact: 'The client estimated an approximately 80% reduction in processing time. The supplied image is a workflow diagram.',
  },
  {
    slug: 'lasallefolio', title: 'LasalleFolio', category: 'Student platform',
    summary: 'A gamified portfolio-building and social networking web app for students, powered by collaborative filtering.',
    role: 'Backend Developer', period: '2024-2025', image: '/luke-sellado.github.io/project-images/lasallefolio-dashboard.webp', imageAlt: 'LasalleFolio student portfolio and networking dashboard; other student identities are blurred',
    tags: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'REST APIs', 'Collaborative filtering', 'Jaccard similarity'],
    problem: 'Students needed a more engaging way to present achievements and projects, build professional connections, and discover relevant work. Our team pursued a web platform with game mechanics even though our course focused on game development.',
    work: 'As Backend Developer, built RESTful APIs and a collaborative-filtering recommendation system using Jaccard similarity to personalize portfolio content and connection suggestions. The platform also includes portfolio management, networking, leaderboards, badges, experience points, rankings, and career assessment.',
    impact: 'Won Best Thesis at IT/CS Expo 2025, Best Web Development Technologies Project Concept at Computer Science Night 2024, and Best Thesis Project Innovators at Computer Science Night 2024.',
    awards: ['Best Thesis, IT/CS Expo 2025', 'Best Web Development Technologies Project Concept, Computer Science Night 2024', 'Best Thesis Project Innovators, Computer Science Night 2024'],
    gallery: [
      { src: '/luke-sellado.github.io/project-images/lasallefolio-dashboard.webp', alt: 'LasalleFolio student portfolio and networking dashboard; other student identities are blurred', caption: 'LasalleFolio dashboard showing portfolio, networking, and career assessment features. Other students' identities are blurred.' },
    ],
    team: [
      { name: 'Jose Emmanuel Felizario', role: 'Quality Assurance & Documentation', url: 'https://www.linkedin.com/in/insejous/' },
      { name: 'Kerschtine Billones', role: 'Project Manager & Software Engineer', url: 'https://www.linkedin.com/in/kerschbillones/' },
      { name: 'Paulo John Jimenea', role: 'Frontend Developer & UI/UX Designer', url: 'https://www.linkedin.com/in/paulojimenea/' },
      { name: 'Joseph Mark Anthony Huelgas', role: 'Technical Adviser', url: 'https://www.linkedin.com/in/jmahuelgas/' },
    ],
  },
  {
    slug: 'lagaw-nir', title: 'Lagaw-NIR', category: 'Tourism management',
    summary: 'A tourism management web application with account security and Google sign-in.',
    role: 'Full-Stack Developer', period: 'Mar-May 2025', image: '/luke-sellado.github.io/project-images/lagaw-nir.webp', imageAlt: 'Illustrative Lagaw-NIR tourism management dashboard',
    tags: ['Laravel', 'PHP', 'JavaScript', 'MySQL', 'Google OAuth', '2FA'],
    problem: 'Tourism operators need a straightforward way to manage visitor-facing information and access to management tools.',
    work: 'Built a Laravel-based tourism management app with two-factor authentication and Google OAuth 2.0 integration.',
    impact: 'Delivered a secure web application concept. The supplied dashboard image is illustrative and its displayed sample metrics are not presented as production results.',
  },
  {
    slug: 'crave-digital-finance-tracker', title: 'Bud-Yet', category: 'Finance tracker  /  Crave Digital',
    summary: 'A Laravel finance tracker for managing accounts, transactions, savings goals, and scheduled transfers, built during my Crave Digital internship.',
    role: 'Team Lead & Backend Developer', period: 'Jun-Aug 2024', image: '/luke-sellado.github.io/project-images/crave-finance-tracker.webp', imageAlt: 'Bud-Yet finance tracker concept dashboard with placeholder identity and sample data',
    tags: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'Microservices'],
    problem: 'People need a clear way to track spending, manage multiple accounts, and make progress toward savings goals.',
    work: 'Led backend development. Built account and balance management, deposits, withdrawals and transfers, filterable transaction history, savings goals, and an automated savings scheduler for daily, weekly, monthly, or annual transfers. The application used a microservices architecture with more than five services, authentication, and eight related database tables using Laravel Eloquent and MySQL.',
    impact: 'The team delivered more than 15 functional features. The supplied dashboard image is a concept view with placeholder identity and sample financial data; the displayed amounts are not project results.',
    features: ['Create and manage accounts and balances', 'Deposit, withdraw, and transfer money', 'Filter transaction history by category or account', 'Set savings goals and track progress', 'Schedule automatic goal transfers daily, weekly, monthly, or annually'],
    team: [
      { name: 'Paulo John Jimenea', role: 'Frontend Developer & UI/UX Designer', url: 'https://www.linkedin.com/in/paulojimenea/' },
      { name: 'Ron Paragoso', role: 'Backend Developer', url: 'https://www.linkedin.com/in/rondparagoso/' },
    ],
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'PHP', 'JavaScript', 'SQL', 'HTML', 'CSS', 'Bash', 'YAML', 'C#', 'C++', 'Java'] },
  { group: 'Backend & frameworks', items: ['Laravel', 'AsyncIO', 'asyncpg', 'aiohttp', 'websockets', 'Pydantic', 'SQLAlchemy'] },
  { group: 'Data & infrastructure', items: ['PostgreSQL', 'Redis Streams & Pub/Sub', 'MySQL', 'BigQuery', 'Docker', 'Google Cloud (GCE, GCS, Pub/Sub)'] },
  { group: 'AI & integrations', items: ['AI agents', 'OpenAI API', 'ElevenLabs', 'n8n', 'REST APIs'] },
  { group: 'Engineering', items: ['Event-driven microservices', 'Multi-agent orchestration', 'Object-oriented design', 'Agile', 'Data structures & algorithms', 'Thompson Sampling', 'Bayesian A/B testing'] },
];


