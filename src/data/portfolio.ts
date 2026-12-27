export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  description: string;
  items: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  year: string;
  category: string;
  summary: string;
  description: string;
  technologies: string[];
  achievements: string[];
  metrics: ProjectMetric[];
  architecture: { stage: string; detail: string }[];
  visualType: 'medical-ai' | 'analytics' | 'marketplace';
  visualDisclaimer: string;
  githubUrl?: string;
  liveUrl?: string;
  highlight?: string;
  roleFeatures?: { role: string; note?: string; items: string[] }[];
}

export interface JourneyItem {
  id: string;
  type: 'Training' | 'Virtual Internship' | 'L&D Program' | 'GenAI Internship';
  role: string;
  badgeTitle?: string;
  organization: string;
  location?: string;
  period: string;
  summary?: string;
  highlights: string[];
  featuredVisual?: 'genai-neural';
}

export interface CertificationItem {
  id: string;
  title: string;
  provider?: string;
  category: string;
  summary: string;
  verificationUrl?: string;
}

export interface PhilosophyStep {
  number: string;
  title: string;
  tagline: string;
  description: string;
  principles: string[];
  mode: 'think' | 'engineer' | 'innovate';
}

export const PROFILE = {
  initials: 'MRJ',
  greeting: "HELLO, I'M",
  name: 'MOHAMMED RIZWAN J',
  title: 'FULL STACK AI ENGINEER',
  secondaryIdentity: [
    'Python Full Stack Developer',
    'AI & Machine Learning Enthusiast',
    'Software Engineer',
  ],
  headline: 'Engineering Intelligence. Building Digital Experiences.',
  intro:
    'I build scalable web applications and intelligent digital solutions by combining full-stack engineering, backend technologies and artificial intelligence.',
  bioParagraphs: [
    'I am a Full Stack AI Engineer with a background in Computer Science and Engineering, focused on building scalable web applications, intelligent digital solutions and AI-powered experiences. My interests span backend engineering, modern frontend development, Generative AI and practical software innovation.',
    'My work spans React interfaces, Python backend architectures with Django, FastAPI, and Flask, relational databases and Redis caching, containerized workflows with Docker, and machine learning pipelines — translating complex technical challenges into clean, dependable products.',
  ],
  location: 'Chennai, Tamil Nadu, India',
  email: 'mohammedrizwanj28@gmail.com',
  linkedinLabel: 'linkedin.com/in/mohammed-rizwan2005',
  linkedinUrl: 'https://www.linkedin.com/in/mohammed-rizwan2005',
  githubLabel: 'github.com/Rizwan-2005',
  githubUrl: 'https://github.com/Rizwan-2005',
  resumePath: '/MRFD.pdf',
  education: {
    degree: 'Bachelor of Engineering',
    major: 'Computer Science and Engineering',
    institution: 'University College of Engineering, Villupuram',
    period: '2022–2026',
    cgpa: '8.3/10',
    cgpaNumeric: 8.3,
  },
  interests: [
    'Full Stack Development',
    'Artificial Intelligence',
    'Backend Engineering',
    'Machine Learning',
    'Data Analytics',
    'Scalable Web Applications',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    code: '01 / UI',
    description: 'Responsive, accessible user interfaces engineered for speed and clarity.',
    items: [
      'React',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Bootstrap',
      'Responsive Web Design',
      'DOM Manipulation',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    code: '02 / API',
    description: 'Reliable server architectures, secure authentication, and REST API design.',
    items: [
      'Python',
      'Django',
      'FastAPI',
      'Flask',
      'RESTful APIs',
      'JWT Authentication',
      'Django ORM',
      'Postman',
    ],
  },
  {
    id: 'database',
    title: 'Database',
    code: '03 / DATA',
    description: 'Structured schemas, efficient query patterns, and fast in-memory caching.',
    items: ['MySQL', 'SQL', 'Redis', 'CRUD Operations', 'Database Design'],
  },
  {
    id: 'devops',
    title: 'DevOps & Tools',
    code: '04 / OPS',
    description: 'Reproducible environments, version control, and streamlined delivery.',
    items: ['Docker', 'CI/CD', 'Git', 'GitHub', 'VS Code', 'PyCharm'],
  },
  {
    id: 'analytics',
    title: 'Data Analytics',
    code: '05 / ML',
    description: 'Exploratory analysis, statistical insight extraction, and clear visualization.',
    items: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Jupyter Notebook',
      'EDA',
      'Data Visualization',
    ],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    code: '06 / CS',
    description: 'Foundational engineering rigor across design, algorithms, and testing.',
    items: [
      'OOP',
      'Data Structures and Algorithms',
      'SDLC',
      'Agile Methodology',
      'Unit Testing',
      'Debugging',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'knee-oa-ensemble',
    index: '01',
    title:
      'Knee Osteoarthritis Classification Using Ensemble Deep Learning with Grad-CAM',
    shortTitle: 'Knee OA Ensemble AI',
    year: '2026',
    category: 'Deep Learning • Medical Imaging Explainability',
    summary:
      'A three-backbone ensemble deep learning pipeline classifying five Kellgren-Lawrence osteoarthritis severity grades with Grad-CAM visual explainability and an interactive Streamlit diagnostic dashboard.',
    description:
      'Engineered an end-to-end computer vision and explainable AI system combining Xception, ResNet50, and EfficientNetV2S into a unified ensemble classifier. Built to support transparent interpretation through Grad-CAM heatmap overlays, interactive clinical visualization in Streamlit, containerized deployment via Docker, and automated PDF report generation.',
    technologies: [
      'Python',
      'Xception',
      'ResNet50',
      'EfficientNetV2S',
      'Deep Learning',
      'Grad-CAM',
      'Streamlit',
      'Docker',
    ],
    achievements: [
      'Three-backbone ensemble deep learning pipeline combining Xception, ResNet50, and EfficientNetV2S.',
      'Classifies five Kellgren-Lawrence (KL) osteoarthritis severity grades.',
      'Achieved 85.89% test accuracy across evaluation splits.',
      'Reached 0.97 Macro ROC-AUC demonstrating strong multi-class discrimination.',
      'Integrated Grad-CAM explainability for clinical heatmap visualization.',
      'Built an interactive Streamlit dashboard with automated PDF report exports.',
      'Packaged the application pipeline with Docker for reproducible execution.',
    ],
    metrics: [
      { label: 'Test Accuracy', value: '85.89%' },
      { label: 'Macro ROC-AUC', value: '0.97' },
      { label: 'Ensemble Backbones', value: '3 Models' },
      { label: 'Severity Grades', value: '5 KL Grades' },
    ],
    architecture: [
      {
        stage: 'Input & Preprocessing',
        detail: 'Knee radiograph normalization and preparation for multi-backbone inference.',
      },
      {
        stage: 'Ensemble Inference',
        detail: 'Parallel feature extraction via Xception, ResNet50, and EfficientNetV2S.',
      },
      {
        stage: 'Grad-CAM Layer',
        detail: 'Gradient-weighted class activation mapping highlighting influential regions.',
      },
      {
        stage: 'Dashboard & Export',
        detail: 'Interactive Streamlit interface with automated PDF report generation in Docker.',
      },
    ],
    visualType: 'medical-ai',
    visualDisclaimer:
      'Conceptual UI visualization only — not a real radiograph or clinical diagnostic result.',
  },
  {
    id: 'student-academic-analytics',
    index: '02',
    title: 'Student Academic Performance Analytics',
    shortTitle: 'Academic Analytics',
    year: '2025',
    category: 'Data Analytics • Interactive Reporting',
    summary:
      'An exploratory data analysis and visualization workflow covering 500+ student academic records to uncover performance patterns and streamline academic review cycles.',
    description:
      'Processed and analyzed more than 500 student academic records using Python, Pandas, and NumPy to detect performance trends and operational patterns. Designed structured Matplotlib and Seaborn visual reports that communicated key insights clearly and reduced reporting review time by 25%.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    achievements: [
      'Analyzed 500+ student academic records for structured exploratory data analysis.',
      'Identified key performance trends and operational patterns across records.',
      'Developed clear, interactive visual reports for stakeholder review.',
      'Reduced reporting review time by 25% through focused visual synthesis.',
    ],
    metrics: [
      { label: 'Records Analyzed', value: '500+' },
      { label: 'Review Time Reduction', value: '25%' },
      { label: 'Core Stack', value: 'Python / EDA' },
      { label: 'Year', value: '2025' },
    ],
    architecture: [
      {
        stage: 'Data Ingestion',
        detail: 'Loading and cleaning 500+ student academic records with Pandas.',
      },
      {
        stage: 'Statistical EDA',
        detail: 'Numeric analysis and pattern discovery powered by NumPy and Pandas.',
      },
      {
        stage: 'Visual Synthesis',
        detail: 'Distribution, trend, and comparison plots using Matplotlib & Seaborn.',
      },
      {
        stage: 'Decision Reporting',
        detail: 'Structured interactive visual reports cutting review time by 25%.',
      },
    ],
    visualType: 'analytics',
    visualDisclaimer:
      'Conceptual dashboard graphic illustrating the analytics workflow — not actual student records.',
  },
  {
    id: 'localepower',
    index: '03',
    title: 'localEpower – Hyperlocal E-commerce & Delivery Management Platform',
    shortTitle: 'localEpower',
    year: '2026',
    category: 'Full Stack Development / Hyperlocal E-commerce',
    summary:
      'A multi-role hyperlocal marketplace connecting customers, local vendors and delivery partners through a unified digital platform.',
    description:
      'Developed a full-stack hyperlocal marketplace platform designed to connect customers with nearby local stores and delivery partners. The platform aims to simplify local shopping through digital store discovery, product browsing, order management and delivery coordination. Vendor and Delivery Partner registrations require administrator approval, and location-based store discovery workflows are planned as part of the hyperlocal roadmap.',
    highlight:
      'Designed around four distinct user roles with marketplace, inventory, order and delivery management workflows.',
    technologies: [
      'React.js',
      'Python',
      'Django REST Framework',
      'MySQL',
      'JavaScript',
      'Tailwind CSS',
    ],
    achievements: [
      'Multi-role architecture supporting Customer, Vendor, Delivery Partner, and Administrator workflows.',
      'Django REST Framework APIs with role-based permissions, order operations, delivery status management, and MySQL integration.',
      'Admin approval requirement enforced for Vendor and Delivery Partner registrations.',
      'Structured local marketplace flows covering store/product browsing, inventory management, order processing, and delivery coordination.',
    ],
    metrics: [
      { label: 'User Roles', value: '4 Roles' },
      { label: 'Approval Gate', value: 'Admin' },
      { label: 'Backend API', value: 'DRF + MySQL' },
      { label: 'Year', value: '2026' },
    ],
    architecture: [
      {
        stage: 'Multi-Role Access',
        detail:
          'Distinct workflows for Customer, Vendor, Delivery Partner, and Administrator with role-based permissions.',
      },
      {
        stage: 'Marketplace & Inventory',
        detail:
          'Customer browsing, cart, and order tracking paired with vendor store, product, inventory, and order management.',
      },
      {
        stage: 'Delivery & Governance',
        detail:
          'Delivery coordination and order status updates alongside administrator approval for vendors and delivery partners.',
      },
      {
        stage: 'REST API & Planned Geo',
        detail:
          'Django REST Framework backend with MySQL integration. Location-based store discovery is planned and not claimed as fully deployed.',
      },
    ],
    roleFeatures: [
      {
        role: 'Customer',
        items: [
          'Store discovery & product browsing',
          'Shopping cart & order management',
          'Local shopping experience',
        ],
      },
      {
        role: 'Vendor',
        note: 'Requires admin approval',
        items: [
          'Store & product management',
          'Inventory management',
          'Order processing',
        ],
      },
      {
        role: 'Delivery Partner',
        note: 'Requires admin approval',
        items: [
          'Delivery-related workflows',
          'Order status updates',
          'Delivery coordination',
        ],
      },
      {
        role: 'Administrator',
        items: [
          'Role-based administration',
          'Vendor & Delivery Partner approval',
          'User & platform management',
        ],
      },
    ],
    visualType: 'marketplace',
    visualDisclaimer:
      'Conceptual 3D hyperlocal marketplace visual — planned location-based discovery features are not presented as live deployment.',
  },
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    id: 'gradtwin',
    type: 'GenAI Internship',
    badgeTitle: 'GEN AI INTERN',
    role: 'Generative AI Intern',
    organization: 'GradTwin',
    period: 'Dec 2026 – Feb 2027',
    featuredVisual: 'genai-neural',
    summary:
      'Working as a Generative AI Intern at GradTwin, gaining practical exposure to Generative Artificial Intelligence and its real-world applications. Exploring how large language models and AI-powered workflows can be applied to develop intelligent solutions, improve automation and solve practical problems. Developing an understanding of prompt engineering, AI-assisted development and emerging Generative AI technologies.',
    highlights: [
      'Exploring Generative AI concepts and real-world applications.',
      'Studying how large language models and AI-powered workflows support intelligent solutions and automation.',
      'Developing foundational understanding of prompt engineering and AI-assisted development.',
      'Following emerging Generative AI technologies and practical problem-solving patterns.',
    ],
  },
  {
    id: 'besant',
    type: 'Training',
    role: 'Full Stack Python Developer Trainee',
    organization: 'Besant Technologies',
    location: 'Tambaram, Chennai',
    period: 'April 2026 – September 2026',
    highlights: [
      'Developed 3+ full-stack applications across frontend and backend layers.',
      'Built systems using Django, FastAPI, React, and Tailwind CSS.',
      'Implemented JWT Authentication and REST API development workflows.',
      'Worked on MySQL/PostgreSQL query optimization and Redis caching.',
      'Practiced Docker containerization, CI/CD workflows, and Agile SDLC.',
    ],
  },
  {
    id: 'vglug',
    type: 'Training',
    role: 'Data Analytics with Python Trainee',
    organization: 'VGLUG Foundation',
    location: 'Villupuram',
    period: 'June 2024 – May 2025',
    highlights: [
      'Conducted exploratory data analysis on structured datasets.',
      'Applied Pandas and NumPy for data cleaning and transformation.',
      'Created informative visualizations using Matplotlib and Seaborn.',
    ],
  },
  {
    id: 'edunet',
    type: 'Virtual Internship',
    role: 'Virtual Intern – Artificial Intelligence & Data Analytics',
    organization: 'Edunet Foundation',
    period: 'August 2025 – September 2025',
    highlights: [
      'Worked through structured AI/ML workflows and model experimentation.',
      'Applied data analytics techniques to derive practical insights.',
    ],
  },
  {
    id: 'faceprep',
    type: 'L&D Program',
    role: 'Learning & Development Program',
    organization: 'FACEPrep',
    period: 'December 2025 – January 2026',
    highlights: [
      'Strengthened Data Structures and Algorithms (DSA) fundamentals.',
      'Practiced algorithmic problem-solving and technical interview readiness.',
      'Refined professional communication and structured reasoning.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'tcs-ion',
    title: 'TCS iON Career Edge – Young Professional',
    provider: 'TCS iON',
    category: 'Professional Readiness',
    summary:
      'Foundation program covering workplace readiness, communication, analytical thinking, and core professional competencies.',
  },
  {
    id: 'uk-design',
    title: 'Certificate of Registration for a UK Design',
    category: 'Intellectual Property / Design',
    summary:
      'Registered design recognition documented in Mohammed Rizwan J’s credential portfolio. Original registration file can be attached upon upload.',
  },
  {
    id: 'google-naan',
    title: 'Data Analytics by Google – Naan Mudhalvan',
    provider: 'Google / Naan Mudhalvan',
    category: 'Data Analytics',
    summary:
      'Data analytics credential delivered through the Google and Naan Mudhalvan initiative focusing on structured analytical workflows.',
  },
  {
    id: 'alison-testing',
    title: 'Diploma in Software Testing – Alison',
    provider: 'Alison',
    category: 'Quality Assurance',
    summary:
      'Diploma coursework focused on software testing principles, defect identification, and verification methodologies.',
  },
  {
    id: 'leap-aptitude',
    title: 'Learn with LeAP – Aptitude',
    provider: 'LeAP',
    category: 'Analytical Reasoning',
    summary:
      'Quantitative, logical, and analytical aptitude program supporting structured problem-solving.',
  },
  {
    id: 'vglug-cert',
    title: 'Data Analytics with Python – VGLUG Foundation',
    provider: 'VGLUG Foundation',
    category: 'Data Analytics',
    summary:
      'Completion credential covering exploratory data analysis, Pandas, NumPy, Matplotlib, and Seaborn in Python.',
  },
  {
    id: 'besant-testing',
    title: 'Software Testing Training – Besant Technologies',
    provider: 'Besant Technologies',
    category: 'Quality Assurance',
    summary:
      'Hands-on training credential in software testing practices, debugging fundamentals, and quality verification.',
  },
];

export const PHILOSOPHY_STEPS: PhilosophyStep[] = [
  {
    number: '01',
    title: 'THINK',
    tagline: 'Clarity Before Code',
    description:
      'Understand the problem and identify the right technical solution before writing the first line of code.',
    principles: ['Problem Decomposition', 'Data & System Analysis', 'Architecture Selection'],
    mode: 'think',
  },
  {
    number: '02',
    title: 'ENGINEER',
    tagline: 'Precision in Execution',
    description:
      'Design and develop reliable applications using modern technologies across frontend, backend, data, and AI layers.',
    principles: ['Clean Modular Systems', 'API & Database Rigor', 'Testing & Reliability'],
    mode: 'engineer',
  },
  {
    number: '03',
    title: 'INNOVATE',
    tagline: 'Purposeful Evolution',
    description:
      'Optimize, improve and create meaningful digital experiences that turn intelligent software into tangible value.',
    principles: ['Performance Tuning', 'Applied Intelligence', 'Continuous Refinement'],
    mode: 'innovate',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];
