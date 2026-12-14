import profilePhoto from '../assets/profile.jpg';
import profileCutout from '../assets/profile-cutout.png';

export const profileData = {
  name: 'Parami Pramodya',
  initials: 'PP',
  photo: profilePhoto,
  cutoutPhoto: profileCutout,
  role: 'Business Analyst Intern',
  headline: 'Bridging Commerce, Information Systems & Data-Driven Strategy.',
  subheadline:
    'Industrial Information Technology undergraduate with a Commerce foundation—turning complex workflows and raw datasets into actionable business insights and scalable systems.',
  summary:
    'Industrial Information Technology undergraduate with a Commerce background and academic experience in information systems and data analytics projects. Seeking a Business Analyst internship to contribute to business process improvement and data-driven decision-making while developing practical industry experience.',
  location: 'Ambalangoda, Sri Lanka',
  email: 'ag.parami2002@gmail.com',
  phone: '+94 75 624 6783',
  phoneHref: '+94756246783',
  linkedin: 'https://linkedin.com/in/paramipramodya',
  linkedinDisplay: 'linkedin.com/in/paramipramodya',
  github: 'https://github.com/ParamiPramodya',
  githubDisplay: 'github.com/ParamiPramodya',
  availability: 'Available for Business Analyst Internship',
  expectedGraduation: '2027',
  highlights: [
    { label: 'Academic Projects', value: '4+', sub: 'Full-Stack & Analytics' },
    { label: 'Certifications', value: '7', sub: 'Data, AI, Python & AWS' },
    { label: 'A/L Commerce', value: '2A 1B', sub: 'Batapola Central College' },
    { label: 'IEEE Member', value: 'Active', sub: 'Global Tech Community' },
  ],
};

export const educationData = [
  {
    id: 'uwu',
    degree: 'B.Sc. in Industrial Information Technology',
    institution: 'Uva Wellassa University of Sri Lanka',
    period: '2023 – Present',
    badge: 'Expected Graduation: 2027',
    type: 'Undergraduate Degree',
    details:
      'Interdisciplinary curriculum uniting enterprise information systems, software engineering, database design, data analytics, and industrial business processes.',
  },
  {
    id: 'al',
    degree: 'G.C.E. Advanced Level – Commerce Stream',
    institution: 'Batapola Central College',
    period: 'Commerce Stream',
    badge: 'Results: 2 A Grades & 1 B Grade',
    type: 'Secondary Education',
    details:
      'Strong analytical foundation in Accounting, Business Studies, and Economics—empowering requirement elicitation and stakeholder alignment in IT projects.',
  },
];

export const trainingData = [
  {
    id: 'caa',
    title: 'Computer Application Assistant Course',
    institution: 'Information and Communication Unit of Sri Lanka – Ambalangoda Branch',
    year: '2023',
    focus: 'Office automation, spreadsheets, documentation, and applied IT operations.',
  },
  {
    id: 'ousl',
    title: 'Short Course in Listening and Speech',
    institution: 'The Open University of Sri Lanka',
    year: '2022',
    focus: 'Structured communication, active listening, and stakeholder presentation fluency.',
  },
];

export const skillCategories = [
  {
    id: 'business-analysis',
    title: 'Business Analysis',
    shortTitle: 'Business Analysis',
    accent: 'brand',
    score: 92,
    description:
      'Translating business objectives into structured models, clear requirements, and iterative delivery plans.',
    skills: [
      { name: 'UML & Use Case Diagrams', detail: 'Actor workflows, activity & sequence modeling' },
      { name: 'Documentation', detail: 'SRS, BRD, functional specs & user manuals' },
      { name: 'Agile & Scrum Fundamentals', detail: 'Sprint planning, user stories & backlog refinement' },
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    shortTitle: 'Data Analytics',
    accent: 'amber',
    score: 88,
    description:
      'Transforming operational datasets into visual dashboards and KPIs that guide business decisions.',
    skills: [
      { name: 'Microsoft Excel', detail: 'Pivot tables, KPI formulas & dynamic reporting' },
      { name: 'Power BI (Basic)', detail: 'Interactive data modeling & executive visuals' },
      { name: 'SQL', detail: 'Relational querying, joins & reporting datasets' },
      { name: 'Dashboard Development', detail: 'Decision-ready performance tracking views' },
      { name: 'Data Visualization', detail: 'Clear storytelling with charts & trend metrics' },
    ],
  },
  {
    id: 'technical',
    title: 'Technical Skills',
    shortTitle: 'Technical',
    accent: 'indigo',
    score: 84,
    description:
      'Hands-on engineering literacy enabling seamless collaboration with full-stack and QA teams.',
    skills: [
      { name: 'PHP', detail: 'Server-side modules for LMS & healthcare systems' },
      { name: 'JavaScript', detail: 'Interactive frontend workflows & React ecosystems' },
      { name: 'HTML & CSS', detail: 'Semantic interfaces & responsive layouts' },
      { name: 'MySQL', detail: 'Schema design, normalization & query optimization' },
      { name: 'Python (Basic)', detail: 'Data exploration & AI integration familiarity' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    shortTitle: 'Tools',
    accent: 'emerald',
    score: 90,
    description:
      'Modern diagramming, version control, and enterprise productivity suite.',
    skills: [
      { name: 'Draw.io', detail: 'Process flows, ERDs & UML visual architecture' },
      { name: 'Git & GitHub', detail: 'Collaborative version control & pull requests' },
      { name: 'Microsoft Word', detail: 'Structured specifications & formal reporting' },
      { name: 'Microsoft PowerPoint', detail: 'Executive pitch decks & stakeholder briefings' },
    ],
  },
  {
    id: 'soft-skills',
    title: 'Soft Skills',
    shortTitle: 'Soft Skills',
    accent: 'rose',
    score: 95,
    description:
      'Core interpersonal strengths driving stakeholder alignment and structured problem-solving.',
    skills: [
      { name: 'Communication', detail: 'Bridging business stakeholders and developers' },
      { name: 'Teamwork', detail: 'Cross-functional collaboration on academic systems' },
      { name: 'Analytical Thinking', detail: 'Deconstructing complex workflows into clear steps' },
      { name: 'Problem-Solving', detail: 'Root-cause evaluation & pragmatic solution design' },
    ],
  },
];

export const projectsData = [
  {
    id: 'scms',
    title: 'Smart Class Management System (SCMS)',
    subtitle: 'AI-Powered Academic Administration & Smart Attendance Platform',
    category: 'AI & Full-Stack',
    type: 'Academic Project',
    visualType: 'scms',
    summary:
      'Collaboratively engineered an AI-powered academic platform combining computer-vision attendance automation with full administrative lifecycle modules.',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Tailwind CSS',
      'Python',
      'YOLOv8',
      'OpenCV',
    ],
    highlights: [
      'Collaboratively developed an AI-powered system for academic administration and smart attendance management.',
      'Developed payment, learning materials, and examination & results modules, including database design, testing, and integration.',
    ],
    baPerspective: {
      challenge:
        'Manual classroom attendance, fragmented fee tracking, and scattered exam results created heavy administrative overhead and delayed reporting.',
      contribution:
        'Owned end-to-end functional design, PostgreSQL schema modeling, integration, and testing for Payment, Learning Materials, and Examination & Results modules.',
      modules: ['Smart Attendance (YOLOv8 + OpenCV)', 'Payment Processing', 'Learning Materials Hub', 'Examination & Results'],
      outcome:
        'Unified administrative workflow reducing manual tracking friction while maintaining relational data integrity across core academic modules.',
    },
  },
  {
    id: 'smartcommerce-core',
    title: 'SmartCommerce Core',
    subtitle: 'Learning Management System for Streamlined Workflows',
    category: 'Information Systems',
    type: 'Academic Project',
    visualType: 'lms',
    summary:
      'A centralized Learning Management System built to streamline commerce education, student payments, content delivery, and exam administration.',
    technologies: ['PHP', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
    highlights: [
      'Collaboratively developed an LMS to streamline academic and administrative workflows.',
      'Implemented payment, learning materials, and examination & results modules, including MySQL database management and system testing.',
    ],
    baPerspective: {
      challenge:
        'Educational workflows for materials distribution, tuition tracking, and grading lacked centralized visibility and standardized record-keeping.',
      contribution:
        'Designed and implemented the Payment, Learning Materials, and Examination & Results workflows backed by structured MySQL database management and QA testing.',
      modules: ['Payment Management', 'Learning Materials Repository', 'Examination & Results', 'MySQL Admin Layer'],
      outcome:
        'Delivered a reliable, structured administrative portal improving accessibility for educators and students alike.',
    },
  },
  {
    id: 'sales-dashboard',
    title: 'Sales Performance Analysis Dashboard',
    subtitle: 'Interactive Business Intelligence & Reporting Workbook',
    category: 'Data Analytics',
    type: 'Analytics Project',
    visualType: 'dashboard',
    summary:
      'Executive Excel reporting dashboard transforming multi-dimensional sales records into clear visual KPIs for business performance evaluation.',
    technologies: ['Microsoft Excel', 'Data Visualization', 'Dashboard Development', 'KPI Reporting'],
    highlights: [
      'Developed an Excel dashboard to analyze sales performance and support business reporting through data visualization.',
    ],
    baPerspective: {
      challenge:
        'Raw transactional sales spreadsheets obscured regional trends, product category momentum, and period-over-period growth.',
      contribution:
        'Cleaned, structured, and modeled sales data into an interactive Excel dashboard featuring dynamic charts, KPI summaries, and executive-ready reporting views.',
      modules: ['Revenue Trend Tracking', 'Category & Regional Breakdown', 'KPI Summary Cards', 'Executive Reporting Layout'],
      outcome:
        'Enabled faster, evidence-backed review of sales performance and clear identification of growth opportunities.',
    },
  },
  {
    id: 'medicare',
    title: 'Medicare – Pharmacy Management System',
    subtitle: 'Inventory Control, Billing & Sales Reporting Suite',
    category: 'Information Systems',
    type: 'Academic Project',
    visualType: 'medicare',
    summary:
      'End-to-end pharmacy operations system supporting accurate stock tracking, customer billing workflows, and automated sales reporting.',
    technologies: ['PHP', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
    highlights: [
      'Collaboratively developed a pharmacy management system supporting inventory management, billing and sales reporting.',
    ],
    baPerspective: {
      challenge:
        'Pharmacy operations require tight synchronization between stock levels, point-of-sale billing, and accurate daily sales reconciliation.',
      contribution:
        'Collaborated on workflow analysis, relational database integration, billing interfaces, and structured sales reporting capabilities.',
      modules: ['Inventory Management', 'Customer Billing', 'Sales Reporting', 'Relational Database'],
      outcome:
        'Streamlined pharmacy counter operations and enhanced visibility into stock movement and daily revenue.',
    },
  },
];

export const certificationsData = [
  {
    id: 'cert-1',
    title: 'Introduction to Data Analytics',
    issuer: 'Simplilearn',
    year: '2026',
    domain: 'Data & BI',
  },
  {
    id: 'cert-2',
    title: 'Power BI for Beginners',
    issuer: 'Simplilearn',
    year: '2026',
    domain: 'Data & BI',
  },
  {
    id: 'cert-3',
    title: 'Python for Beginners',
    issuer: 'University of Moratuwa',
    year: '2026',
    domain: 'Programming',
  },
  {
    id: 'cert-4',
    title: 'Introduction to Artificial Intelligence',
    issuer: 'Simplilearn',
    year: '2026',
    domain: 'AI & ML',
  },
  {
    id: 'cert-5',
    title: 'Basics in Machine Learning',
    issuer: 'UniAthena & CIQ',
    year: '2026',
    domain: 'AI & ML',
  },
  {
    id: 'cert-6',
    title: 'AI & Machine Learning Research Fundamentals',
    issuer: 'QrioMatrix Technologies',
    year: '2026',
    domain: 'AI & ML',
  },
  {
    id: 'cert-7',
    title: 'Introduction to Cloud Skills with AWS',
    issuer: 'QrioMatrix Technologies',
    year: '2026',
    domain: 'Cloud',
  },
];

export const extracurricularData = [
  {
    id: 'ext-1',
    title: 'Cybersecurity Competition 2025',
    role: 'Participant',
    organizer: 'Cybersecurity Hub, Uva Wellassa University of Sri Lanka',
    tag: 'Competition',
    year: '2025',
  },
  {
    id: 'ext-2',
    title: 'Career Catalyst 2.0',
    role: 'Participant',
    organizer: 'Career Guidance Club, Uva Wellassa University of Sri Lanka (in collaboration with Virtusa)',
    tag: 'Industry Collaboration',
    year: 'UWU × Virtusa',
  },
  {
    id: 'ext-3',
    title: 'From Requirements to Azure: Designing Scalable Software Solutions',
    role: 'Participant',
    organizer: 'Microsoft Student Ambassadors',
    tag: 'Architecture & BA Workshop',
    year: 'Microsoft',
  },
];

export const membershipData = {
  organization: 'Institute of Electrical and Electronics Engineers (IEEE)',
  role: 'Member',
  description:
    'Engaged with the world’s largest technical professional organization advancing technology, standards, and engineering excellence.',
};

export const languagesData = [
  { name: 'Sinhala', level: 'Native', percent: 100 },
  { name: 'English', level: 'Upper Intermediate', percent: 82 },
];

export const referencesData = [
  {
    id: 'ref-1',
    name: 'Dr. S. H. D. Senanayake',
    title: 'Senior Lecturer (Grade II)',
    institution: 'Uva Wellassa University of Sri Lanka',
    email: 'sanjeewanie@uwu.ac.lk',
    phone: '+94 71 913 8132',
    phoneHref: '+94719138132',
  },
  {
    id: 'ref-2',
    name: 'Dr. J. A. V. M. K. Jayakody',
    title: 'Senior Lecturer (Grade II)',
    institution: 'Uva Wellassa University of Sri Lanka',
    email: 'vihara@uwu.ac.lk',
    phone: '+94 71 958 0948',
    phoneHref: '+94719580948',
  },
];

// Interactive Sales Dashboard demo dataset (showcasing Parami's Excel & BI visualization approach)
export const salesDemoData = {
  All: {
    revenue: '$148.6K',
    growth: '+18.4%',
    orders: '1,284',
    avgOrder: '$115.7',
    conversion: '4.6%',
    monthly: [
      { label: 'Jan', value: 54 },
      { label: 'Feb', value: 62 },
      { label: 'Mar', value: 71 },
      { label: 'Apr', value: 68 },
      { label: 'May', value: 84 },
      { label: 'Jun', value: 92 },
    ],
    categories: [
      { name: 'Enterprise Software', share: 42, color: 'bg-brand-400' },
      { name: 'Retail Solutions', share: 31, color: 'bg-amber-400' },
      { name: 'Advisory & BI', share: 27, color: 'bg-indigo-400' },
    ],
  },
  Q1: {
    revenue: '$64.2K',
    growth: '+14.1%',
    orders: '580',
    avgOrder: '$110.7',
    conversion: '4.2%',
    monthly: [
      { label: 'Jan', value: 54 },
      { label: 'Feb', value: 62 },
      { label: 'Mar', value: 71 },
      { label: 'Target', value: 65 },
      { label: 'Avg', value: 62 },
      { label: 'Peak', value: 74 },
    ],
    categories: [
      { name: 'Enterprise Software', share: 38, color: 'bg-brand-400' },
      { name: 'Retail Solutions', share: 36, color: 'bg-amber-400' },
      { name: 'Advisory & BI', share: 26, color: 'bg-indigo-400' },
    ],
  },
  Q2: {
    revenue: '$84.4K',
    growth: '+22.8%',
    orders: '704',
    avgOrder: '$119.9',
    conversion: '5.1%',
    monthly: [
      { label: 'Apr', value: 68 },
      { label: 'May', value: 84 },
      { label: 'Jun', value: 92 },
      { label: 'Target', value: 78 },
      { label: 'Avg', value: 81 },
      { label: 'Peak', value: 95 },
    ],
    categories: [
      { name: 'Enterprise Software', share: 46, color: 'bg-brand-400' },
      { name: 'Retail Solutions', share: 27, color: 'bg-amber-400' },
      { name: 'Advisory & BI', share: 27, color: 'bg-indigo-400' },
    ],
  },
};
