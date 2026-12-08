import mindcareImg from '../assets/project-mindcare.svg';
import drainvisionImg from '../assets/project-drainvision.svg';
import wristbandImg from '../assets/project-wristband.svg';

/**
 * Centralized portfolio data for Vaishnavi T.
 * Update `profileImage` below to replace the monogram placeholder with a real photograph:
 *   1. Place your photo in `src/assets/` (e.g. `profile.jpg`)
 *   2. Import it: `import profilePhoto from '../assets/profile.jpg';`
 *   3. Set `profileImage: profilePhoto`
 */
export const personalInfo = {
  name: 'Vaishnavi T.',
  initials: 'VT',
  headline: 'Computer Science Student | Software Development | AI/ML',
  intro:
    "I'm a Computer Science Engineering student passionate about technology, software development and artificial intelligence. I enjoy exploring new technologies, solving problems and building practical projects.",
  email: 'vaishnavitholeache@gmail.com',
  github: 'https://github.com/Vaishnavi-T9523',
  linkedin: 'https://www.linkedin.com/in/vaishnavi-t-14599b388/',
  profileImage: null,
  profileImageAlt: 'Portrait of Vaishnavi T.',
  location: 'Davanagere, Karnataka, India',
  college: 'University of BDT College of Engineering, Davanagere, Karnataka, India',
  university: 'Visvesvaraya Technological University (VTU), Belagavi, Karnataka',
  degree: 'Bachelor of Engineering (BE)',
  branch: 'Computer Science and Engineering',
  academicYear: 'Second Year',
  sgpa: '9.525 SGPA',
  interests: [
    'Software Engineering',
    'Artificial Intelligence and Machine Learning',
    'Web Development',
    'Data Structures and Algorithms',
    'Data Science',
  ],
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const aboutData = {
  paragraphs: [
    'I am a Second Year Computer Science and Engineering student at the University of BDT College of Engineering (affiliated to Visvesvaraya Technological University), focused on building a strong foundation in software development and artificial intelligence.',
    'I enjoy learning new technologies, developing practical applications, sharpening my algorithmic problem-solving skills, and exploring how machine learning and full-stack software engineering can address real-world challenges.',
  ],
  highlights: [
    'Learning new technologies and software engineering practices',
    'Developing practical, user-focused web and AI applications',
    'Practicing problem-solving and Data Structures & Algorithms',
    'Exploring Artificial Intelligence and Machine Learning pipelines',
    'Continuously improving programming skills across C++, Python, and Java',
  ],
};

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    iconName: 'Code2',
    description: 'Core languages used for coursework, algorithmic problem-solving, and software projects.',
    skills: ['C++', 'Python', 'Java'],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    iconName: 'Globe',
    description: 'Building structured, accessible, and responsive web interfaces.',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    iconName: 'Wrench',
    description: 'Daily tooling for version control, collaboration, and modern development workflows.',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
  {
    id: 'cs-core',
    title: 'Computer Science',
    iconName: 'Cpu',
    description: 'Foundational computer science principles for clean, efficient software design.',
    skills: ['Data Structures and Algorithms', 'Object-Oriented Programming'],
  },
  {
    id: 'ai-ds',
    title: 'AI and Data Science',
    iconName: 'BrainCircuit',
    description: 'Exploring machine learning concepts and numerical data analysis in Python.',
    skills: ['Machine Learning', 'NumPy', 'Pandas'],
  },
];

export const projectsData = [
  {
    id: 'mindcare',
    title: 'MindCare – Mental Health Awareness and Helpline Directory',
    shortTitle: 'MindCare',
    status: 'Completed Web Platform',
    statusTone: 'blue',
    image: mindcareImg,
    imageAlt: 'MindCare web platform preview showing verified Indian helplines and 4-7-8 breathing tool',
    summary:
      'A web-based public service platform built to improve access to mental health awareness resources, self-help exercises, and verified Indian helpline contacts.',
    githubUrl: 'https://github.com/Vaishnavi-T9523/MindCare',
    technologies: [
      'React 18',
      'React Router',
      'Vite',
      'CSS3',
      'Lucide React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Bcrypt',
    ],
    features: [
      'Verified Indian helpline directory with click-to-call support and audit dates',
      'Category-wise, 24/7, and toll-free helpline search & filtering',
      'Verified official source information and emergency crisis triage (112 / 14416)',
      'Mental health awareness articles and Myths vs. Facts cards',
      'Interactive self-help tools (4-7-8 breathing guide & 5-4-3-2-1 grounding checklist)',
      'Community user feedback submission form',
      'JWT and bcrypt-authenticated Admin CMS for updating helplines, articles, and feedback',
    ],
    details: {
      overview:
        'MindCare connects users with verified mental health helplines across India while providing psychoeducational articles and guided calming exercises without requesting sensitive personal psychiatric data.',
      architecture:
        'Built with a React 18 + Vite frontend using React Router v6 and custom CSS tokens, backed by a Node.js & Express REST API with Helmet, rate limiting, MongoDB/Mongoose schemas, and JWT + bcryptjs authentication for administrators.',
    },
  },
  {
    id: 'drainvision-ai',
    title: 'DrainVisionAI – AI-Powered Drainage Monitoring and Analysis',
    shortTitle: 'DrainVisionAI',
    status: 'Software Prototype',
    statusTone: 'purple',
    image: drainvisionImg,
    imageAlt: 'DrainVisionAI interface preview showing OpenCV screening, IsolationForest risk model, and simulated telemetry',
    summary:
      'An open-source, software-only urban drainage intelligence prototype combining OpenCV image screening, Scikit-learn anomaly detection, and simulated storm-drain telemetry.',
    githubUrl: 'https://github.com/Vaishnavi-T9523/Drain-VisionAI',
    technologies: [
      'React 18',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Leaflet',
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'SQLite',
      'Scikit-learn',
      'OpenCV',
      'NumPy',
      'Pillow',
      'FPDF2',
      'PyJWT',
    ],
    features: [
      'OpenCV drainage photo screening (.jpg, .jpeg, .png & bundled samples)',
      'Scikit-learn IsolationForest (120 trees) + weighted 0–100 flood risk scorer',
      'Interactive What-If risk predictor with factor-by-factor explanations',
      'Simulated water-level, rainfall & flow-rate monitor with 5 test scenarios',
      'Interactive Leaflet drainage map, alert triage, and PDF/CSV report downloads',
    ],
    details: {
      problem:
        'Urban storm drains are prone to debris clogging and sudden flash-flooding, while manual inspection is reactive and lacks centralized prioritization.',
      solution:
        'A unified full-stack software prototype (FastAPI + React) that pairs simulated storm-drain sensor telemetry with computer-vision screening and explainable ML anomaly detection to prioritize field inspections.',
      inputProcessing: [
        'Image Input Pipeline: Uploaded images are resized to 640px width and converted to grayscale and smoothed HSV color space. OpenCV computes Canny edge density, Laplacian texture variance, HSV heuristic masks (organic debris, synthetic litter, smooth standing water, dark open grate voids), and central ROI occlusion.',
        'Telemetry & Risk Pipeline: Simulated water depth, rainfall intensity (mm/hr), rate of change, blockage score, and historical deviation are scaled with StandardScaler and passed to a 120-tree IsolationForest alongside a 5-component weighted scorer.',
      ],
      implementedFeatures: [
        'JWT login & one-click Judge Demo mode',
        'Admin KPI dashboard with Recharts trend & zone health charts',
        'Interactive Leaflet map with color-coded risk markers',
        'OpenCV image screening (honestly omitting calibrated confidence % because no domain-trained neural classifier is bundled)',
        '5-scenario telemetry simulator (normal, rain_surge, blockage_buildup, sensor_anomaly, drain_relief)',
        'Drainage node CRUD, alert acknowledgement/resolution, and FPDF2 PDF / CSV exports',
      ],
      outputs:
        'Produces a 0–100 flood risk score, Low/Medium/High risk tier, P1–P3 inspection priority, IsolationForest anomaly flag & index, OpenCV measurement metrics, recommended crew actions, and downloadable PDF/CSV reports. All telemetry is software-simulated with no physical hardware sensors connected.',
    },
  },
  {
    id: 'smart-wristband',
    title: 'Smart Wristband – IoT Health Monitoring',
    shortTitle: 'Smart Wristband',
    status: 'Ongoing / In Progress',
    statusTone: 'amber',
    image: wristbandImg,
    imageAlt: 'Smart Wristband IoT concept schematic showing heartbeat, temperature, and humidity monitoring modules',
    summary:
      'An ongoing IoT-based smart wristband concept designed to monitor core physiological and environmental parameters: heartbeat, temperature, and humidity.',
    githubUrl: null,
    technologies: [
      'IoT Architecture (Concept)',
      'Heartbeat Sensing',
      'Temperature Sensing',
      'Humidity Monitoring',
    ],
    features: [
      'Heartbeat monitoring module design',
      'Temperature measurement tracking',
      'Humidity sensing integration plan',
      'Additional health & telemetry features planned for future development',
    ],
    details: {
      overview:
        'This project is currently in active concept and early development stages. The core goal is to design a compact IoT wearable wristband capable of tracking heartbeat, temperature, and humidity readings.',
      roadmap:
        'Current focus is on defining the core sensing workflow for heartbeat, temperature, and humidity. Additional software connectivity, alert thresholds, and extended monitoring capabilities are planned for future development phases and are not yet implemented.',
    },
  },
];

export const educationData = [
  {
    degree: 'Bachelor of Engineering (BE)',
    branch: 'Computer Science and Engineering',
    institution: 'University of BDT College of Engineering',
    location: 'Davanagere, Karnataka, India',
    university: 'Visvesvaraya Technological University (VTU), Belagavi, Karnataka',
    currentYear: 'Second Year',
    resultLabel: 'Academic Achievement',
    resultValue: '9.525 SGPA',
    courseworkFocus: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Programming in C++, Python & Java',
      'Web Technologies & Software Foundations',
    ],
  },
];

export const achievementsData = [
  {
    id: 'academic-excellence',
    title: 'Academic Excellence',
    category: 'Academic Result',
    iconName: 'Award',
    description:
      'Secured a 9.525 SGPA in the Bachelor of Engineering (Computer Science and Engineering) program at University of BDT College of Engineering (VTU).',
  },
  {
    id: 'internshala-partner',
    title: 'Internshala Student Partner',
    category: 'Leadership & Outreach',
    iconName: 'Users',
    description:
      'Selected as an Internshala Student Partner, promoting career readiness, internships, and skill-building opportunities among fellow students.',
  },
  {
    id: 'dsa-learning',
    title: 'Data Structures & Algorithms Learning',
    category: 'Problem Solving',
    iconName: 'Binary',
    description:
      'Consistent hands-on study and implementation of core data structures, algorithmic problem-solving patterns, and complexity analysis.',
  },
  {
    id: 'git-github-learning',
    title: 'Git & GitHub Learning',
    category: 'Version Control',
    iconName: 'GitBranch',
    description:
      'Practical proficiency in Git workflows, repository management, branching, and collaborative open-source practices on GitHub.',
  },
];
