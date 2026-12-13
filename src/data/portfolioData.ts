export type ProjectGroupId = 'school' | 'personal';
export type SchoolSubgroupId = 'course' | 'org';

export interface ProjectItem {
  id: string;
  group: ProjectGroupId;
  subgroup?: SchoolSubgroupId;
  title: string;
  category: string;
  period: string;
  award?: string;
  deprecated?: boolean;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
  skills: string[];
  kind: 'work' | 'leadership' | 'education';
}

export type ProficiencyLevel = 'Master' | 'Proficient' | 'Working Knowledge' | 'Familiar';

export interface SkillCategory {
  category: string;
  skills: Array<{
    name: string;
    proficiency: ProficiencyLevel;
    emoji: string;
  }>;
}

export interface OrganizationItem {
  id: string;
  name: string;
  role: string;
  period: string;
  association: string;
  description?: string;
}

export interface ResumeFile {
  label: string;
  format: string;
  href: string;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
}

export const profileData = {
  fullName: 'Gavin McKay',
  firstName: 'Gavin',
  lastName: 'McKay',
  initials: 'GM',
  badge: 'AI / SOFTWARE ENGINEER',
  headline: 'AI & Software Engineer building intelligent systems and human-centered software.',
  heroSummary:
    'Computer Science student at NC State building production SaaS, applied AI, and brain-computer interface systems — from enterprise LLM migrations at Vantaca to nonprofit AI dashboards at SaNDAI.',
  location: 'Raleigh & Wilmington, NC',
  email: 'gavinmckay2022@gmail.com',
  website: 'https://gavinmckay.dev',
  githubUrl: 'https://github.com/tonkagavin',
  linkedinUrl: 'https://www.linkedin.com/in/gjmckay/',
  leetcodeUrl: 'https://www.leetcode.com/u/macknastii/',
  profileImageSrc: '/profile.jpg',
  aboutLead: 'Computer Science & Philosophy student at NC State passionate about applied AI and systems engineering',
  aboutParagraphs: [
    'I build production software and applied AI systems that bridge complex algorithms with real-world impact. Currently, I serve as Project Manager & AIR Development Lead at SaNDAI, validating AI-extracted audit figures for North Carolina health centers and preparing to lead AI dashboard development for nonprofits.',
    'Previously, I interned as an AI Engineer at Vantaca, where I led the design of Conversions — a full-stack multi-owner HOA migration platform using AI-assisted entity resolution — and resolved 40+ production .NET defects. At NC State Neurotech, I led software engineering for brain-computer interface applications and switch-accessible assistive tech built with Hilltop Homes.',
    'When I am not shipping code, you can find me tinkering with my custom-built Arch Linux PC, playing basketball, watching anime, reading philosophy, or practicing MMA.',
  ],
  quote: '"Engineering intelligent, human-centered systems — from neural signals to production SaaS."',
  traits: [
    'NC State CS + Philosophy',
    'Arch Linux & Systems',
    'Applied AI & BCI',
  ],
  education: {
    school: 'North Carolina State University',
    location: 'Raleigh, NC',
    degree: 'B.S. in Computer Science | Philosophy Minor',
    expectedGraduation: 'Expected Graduation 2027',
    coursework: [
      'Human-Computer Interaction (CSC 454)',
      'Introduction to Artificial Intelligence',
      'Automated Learning & Data Analysis',
      'Software Engineering',
      'Operating Systems',
      'Data Structures & Algorithms',
      'Automata, Grammars & Computability',
      'C & Software Tools',
      'Software Fundamentals & Lab',
      'Discrete Math',
      'Applied Web-based Client-Server Computing',
      'Linear Algebra & Probability/Statistics',
    ],
    certifications: [
      'North Carolina Academic Scholar',
      'Microsoft Technology Associate: Introduction to Programming Using Python',
      'NAFTRACK Computer Systems & Networking',
      'Oracle Cloud Infrastructure Foundations Course',
      'SoloLearn HTML Fundamentals Certificate',
    ],
    organizations: [
      {
        id: 'nsbe',
        name: 'NSBE',
        role: 'Member',
        period: 'Apr 2023 – Present',
        association: 'Associated with North Carolina State University',
      },
      {
        id: 'code-black',
        name: 'Code Black',
        role: 'Event & Company Outreach Coordinator',
        period: 'Sep 2023 – Dec 2024',
        association: 'Associated with North Carolina State University',
        description:
          'Worked with large ePartners to coordinate large-scale events, mini-career fairs, and events that gather black tech developers in the RDU triangle.',
      },
    ] as OrganizationItem[],
    campusActivities: ['Intramural Basketball'],
  },
};

export const resumeFiles: ResumeFile[] = [
  { label: 'Download PDF', format: 'PDF', href: '/McKay_Gavin_Resume.pdf' },
  { label: 'Download DOCX', format: 'DOCX', href: '/McKay_Gavin_Resume.docx' },
  { label: 'Download TXT', format: 'TXT', href: '/McKay_Gavin_Resume.txt' },
  { label: 'Download Markdown', format: 'MD', href: '/McKay_Gavin_Resume.md' },
];

export const projectGroups = [
  {
    id: 'school' as const,
    title: 'School & Org Projects',
    label: 'NC STATE & HACKATHONS',
    description: 'HCI research, hackathon winners, and assistive brain-computer interface systems built at NC State.',
    surface: 'bg-[radial-gradient(ellipse_at_right,#4a1520,transparent_78%),#14101c] border-[#6b2633]',
    color: 'text-[#ffb3be]',
    hover: 'hover:border-[#cc0000]',
    badge: 'bg-red-500/15 border-red-400/30',
  },
  {
    id: 'personal' as const,
    title: 'Personal Projects',
    label: 'INDEPENDENT WORK',
    description: 'Applied ML analytics, security tools, and software built independently to explore new ideas.',
    surface: 'bg-[radial-gradient(ellipse_at_right,#3a204d,transparent_78%),#1b1328] border-[#50325e]',
    color: 'text-[#f3bcf2]',
    hover: 'hover:border-[#c27dc4]',
    badge: 'bg-fuchsia-400/10 border-fuchsia-300/25',
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'elroi-ux-redesign',
    group: 'school',
    subgroup: 'course',
    title: 'UX Redesign for Elroi.ai',
    category: 'CSC 454: Human-Computer Interaction',
    period: 'Sep – Dec 2026',
    description:
      '4-person HCI team redesigning Elroi.ai’s consent-first data platform, focused on building user trust across consent and data-sharing flows.',
    highlights: [
      'Conducted heuristic evaluation, task analysis, high-fidelity Figma prototyping, and moderated usability testing with real participants.',
      'Delivered research findings and redesigned interaction flows directly to Elroi’s CEO.',
    ],
    tech: ['Figma', 'Heuristic Evaluation', 'Task Analysis', 'Usability Testing', 'HCI'],
  },
  {
    id: 'cognishift',
    group: 'school',
    subgroup: 'org',
    title: 'CogniShift',
    category: 'Brain-Computer Interface',
    period: 'April 2026',
    award: '3rd Place + Highest Concept Grade · br41n.io BCI Hackathon',
    description:
      'Real-time EEG-to-music system using Neuropawn headsets and BrainFlow with an end-to-end neural signal processing pipeline.',
    highlights: [
      'Isolated specific neural frequency bands and mapped real-time brain-wave activity to adaptive musical stimuli.',
      'Earned 3rd place overall and the highest concept grade at the br41n.io BCI Hackathon.',
    ],
    tech: ['Python', 'BrainFlow', 'Neuropawn', 'EEG Signal Processing'],
    githubUrl: 'https://github.com/tonkagavin/CogniShift.git',
  },
  {
    id: 'down-under',
    group: 'school',
    subgroup: 'org',
    title: 'DownUnder',
    category: 'Health-Tech MVP',
    period: 'March 2026 – Present',
    award: 'Most Sustainable Product · cofoundr Hackathon',
    description:
      'Health-tech mobile MVP that flags dangerous drug contraindications between hormonal birth control and common medications.',
    highlights: [
      'Integrated NLM RxNav and openFDA drug-label APIs for RxCUI-based interaction checks in a Node/Express service.',
      'Actively developing with SaNDAI to deploy to student health centers and community health centers.',
    ],
    tech: ['Node.js', 'Express', 'NLM RxNav API', 'openFDA API'],
    githubUrl: 'https://github.com/tonkagavin/DownUnder.git',
  },
  {
    id: 'neurotech-aac',
    group: 'school',
    subgroup: 'org',
    title: 'Neurotech AAC & BCI Suite',
    category: 'Assistive Technology · NC State Neurotech',
    period: 'Sep 2025 – Sep 2026',
    description:
      'Grid-based, switch-accessible Augmentative and Alternative Communication (AAC) application with eye-tracking input built with Hilltop Homes.',
    highlights: [
      'Engineered and demoed a live switch-scanning prototype for residents and staff at Hilltop Homes.',
      'Designed EEG denoising and classification pipelines for real-time digital and physical BCI control.',
    ],
    tech: ['Python', 'PyTorch', 'OpenCV', 'EEG', 'Eye-Tracking', 'ML Classification'],
  },
  {
    id: 'csc411-ai-agent',
    group: 'school',
    subgroup: 'course',
    title: 'AI Agent & Autonomous Robot Cleaner',
    category: 'CSC 411: Introduction to Artificial Intelligence',
    period: 'Jan – May 2026',
    description:
      'Semester-long Java simulation where a cleaning robot navigates a grid of clean, dirty, and impassable tiles. With only nearby tile sensors, the agent chooses move and clean actions each time step to cover the map efficiently under step limits.',
    highlights: [
      'Built sensor-limited cleaning agents that explore obstacle-filled rooms and prioritize dirty tiles without a full global map.',
      'Compared competing agent strategies across the semester to improve coverage and cleaning efficiency in the shared simulation environment.',
      'Extended the same agent framework into related AI decision problems—pathfinding, local search, adversarial play, and knowledge-based reasoning.',
    ],
    tech: ['Java', 'AI Agents', 'Search & Heuristics', 'Simulation'],
  },
  {
    id: 'csc422-alda-project',
    group: 'school',
    subgroup: 'course',
    title: 'MNIST Deep Learning & Model Robustness',
    category: 'CSC 422: Automated Learning and Data Analysis',
    period: 'Jan – May 2026',
    description:
      'Course deep-learning project: train a convolutional network on handwritten digits, experiment with training hyperparameters, then probe the trained model with adversarial perturbations to study robustness.',
    highlights: [
      'Trained a PyTorch ConvNet on MNIST and ran controlled experiments across learning rates and batch sizes to compare convergence and test accuracy.',
      'Evaluated the best checkpoint under gradient-based adversarial attacks to measure how small input perturbations affect predictions.',
    ],
    tech: ['Python', 'PyTorch', 'CNN', 'Adversarial ML'],
  },
  {
    id: 'csc342-studentlife-planner',
    group: 'school',
    subgroup: 'course',
    title: 'StudentLife Planner PWA',
    category: 'CSC 342: Applied Web-based Client-Server Computing · Team N',
    period: 'Jan – May 2026',
    description:
      'Full-stack student planner progressive web app with authenticated calendars, .ics schedule import, classes/assignments/projects, offline queue-and-sync, and web push notifications.',
    highlights: [
      'Shipped JWT authentication with bcrypt password hashing and MariaDB ownership checks so users only access their own planner data.',
      'Implemented service-worker offline viewing with queued writes that replay when connectivity returns, plus push notification support for the final milestone.',
    ],
    tech: ['Express', 'REST', 'JWT', 'MariaDB', 'Docker', 'PWA', 'Service Workers', 'Web Push'],
  },
  {
    id: 'csc246-game-server',
    group: 'school',
    subgroup: 'course',
    title: 'Multi-threaded Authenticated Game Server',
    category: 'CSC 246: Operating Systems',
    period: 'Jan – May 2026',
    description:
      'Semester-long Java TCP client/server for multi-player exploration of a shared 2D map—walls, collectible gold, and other players—with concurrency, challenge-handshake authentication, and synchronized shared state.',
    highlights: [
      'Built a multi-threaded TCP server and matching client so multiple players can explore the same map concurrently.',
      'Added RSA challenge-handshake authentication and session-key communication after login, with careful synchronization around shared game state.',
    ],
    tech: ['Java', 'TCP Sockets', 'Multithreading', 'RSA', 'Synchronization'],
  },
  {
    id: 'csc326-wolfcafe',
    group: 'school',
    subgroup: 'course',
    title: 'WolfCafe',
    category: 'CSC 326: Software Engineering',
    period: 'Aug – Nov 2026',
    award: 'Individual OBP Selected for Team Codebase',
    description:
      'Full-stack coffee shop management system built collaboratively using industry software engineering practices, RESTful APIs, and automated testing.',
    highlights: [
      'Completed the individual Onboarding Project (OBP) phase — my OBP was chosen by the team to move forward as the foundation for the full team project.',
      'Developed full-stack ordering, inventory, and recipe management features with unit/integration testing and CI in an Agile workflow.',
    ],
    tech: ['Java', 'Spring Boot', 'React', 'REST APIs', 'SQL', 'Testing & QA'],
  },
  {
    id: 'csc230-zip-compressor',
    group: 'school',
    subgroup: 'course',
    title: 'Bit-Shifting Zip Compressor',
    category: 'CSC 230: C & Software Tools',
    period: 'Nov 2025',
    award: '99 / 100 Grade',
    description:
      'Low-level file compression utility engineered with C, Bash, and Assembly using bitwise and bit-shifting operations.',
    highlights: [
      'Implemented bit-level packing and unpacking routines in C and Assembly to compress binary data efficiently.',
      'Automated build and test verification with Bash scripts, earning a 99/100.',
    ],
    tech: ['C', 'Bash', 'Assembly', 'Bit Manipulation'],
  },
  {
    id: 'csc316-user-activity-log-manager',
    group: 'school',
    subgroup: 'course',
    title: 'User Activity Log Manager',
    category: 'CSC 316: Data Structures and Algorithms · Group project with my dear friend Rome Carter',
    period: 'Sep – Dec 2024',
    description:
      'A Java command-line tool that reads user activity logs for a healthcare system (PackHealth) and lets you view, sort, and report on log entries by date, hour, and activity frequency. Built to apply the data structures and algorithms from CSC 316.',
    highlights: [
      'Implemented an unordered Map ADT on an array-based self-organizing list to count activity frequencies.',
      'Ranked activities by frequency with bubble sort, and planned randomized quicksort (average O(n log n)) for ordering entries by date and time.',
      'Used the Singleton pattern so one UserActivityLogManager owns all log data, avoiding fragmented or inconsistent logs.',
      'Used the Strategy pattern (LogSorter interface with DateSorter and HourSorter) so new sorting criteria can be added without changing the manager.',
      'Modeled the data with LogEntry and TimeStamp (nested Date and Time) classes.',
      'Wrote a system test plan covering invalid date formats, out-of-range months/days, dates with no activity, valid dates, and invalid hours, using equivalence-class, boundary-value, and exception testing.',
    ],
    tech: ['Java', 'Data Structures', 'Algorithms', 'Design Patterns', 'Testing'],
  },
  {
    id: 'cageintel',
    group: 'personal',
    title: 'CageIntel',
    category: 'AI Sports Analytics',
    period: '2025 – Present',
    award: '100+ Beta Users · ~67% Prediction Accuracy',
    description:
      'AI-powered UFC analytics application with an automated round-by-round fight scraper and PyTorch neural network classifier.',
    highlights: [
      'Scraped round-by-round stats for every UFC fight into a model-ready dataset; trained a PyTorch NN forecasting winners at ~67% accuracy, comparable to sportsbook odds.',
      'Containerized the full-stack application with Docker to enable reliable CI/CD; reached 100+ beta users.',
    ],
    tech: ['PyTorch', 'Python', 'BeautifulSoup', 'Requests', 'Pandas', 'Flask', 'Docker'],
    demoUrl: 'https://mailchi.mp/b93b67b9b840/cageintel-pre-launch-waitlist',
  },
  {
    id: 'courtvision',
    group: 'personal',
    title: 'CourtVision',
    category: 'Sports Analytics & AI',
    period: 'Personal Project',
    description:
      'Basketball analytics and computer-vision / AI project built to analyze game data and surface actionable court insights.',
    highlights: [
      'Designed data workflows and modeling for basketball performance analysis.',
    ],
    tech: ['Python', 'Machine Learning', 'Data Modeling'],
    githubUrl: 'https://github.com/tonkagavin',
  },
  {
    id: 'hypr-wallpaper',
    group: 'personal',
    title: 'Hypr Wallpaper',
    category: 'Linux / Hyprland Utility',
    period: 'Personal Project',
    description:
      'Bash script for Garuda Linux and the Hyprland window manager that provides an easier experience when selecting wallpapers — regardless of how many monitors you have.',
    highlights: [
      'Streamlines multi-monitor wallpaper selection and application on Hyprland in Garuda Linux.',
      'Eliminates manual per-display config edits with a clean Bash workflow.',
    ],
    tech: ['Bash', 'Garuda Linux', 'Hyprland', 'Linux System Admin'],
    githubUrl: 'https://github.com/tonkagavin',
  },
  {
    id: 'password-manager',
    group: 'personal',
    title: 'Password Manager',
    category: 'Desktop Security',
    period: '2022 – 2023',
    deprecated: true,
    description:
      'Python-based local password database application backed by MySQL with SHA-256 encryption, master-password access, and a secure password generator.',
    highlights: [
      'Stored credentials locally in a hidden directory encrypted with SHA-256 and gated behind a master password.',
      'Built a Tkinter desktop UI with an integrated secure password generator.',
    ],
    tech: ['Python', 'MySQL', 'Tkinter', 'SHA-256'],
    githubUrl: 'https://github.com/tonkagavin/Password-Manager',
  },
  {
    id: 'bitcoin-scraper',
    group: 'personal',
    title: 'Bitcoin Scraper',
    category: 'Web Scraping',
    period: '2022',
    deprecated: true,
    description:
      'Early Python web scraper built to collect and track Bitcoin price and market data.',
    highlights: [
      'Automated extraction of live Bitcoin market data using Python scraping tools.',
    ],
    tech: ['Python', 'Web Scraping'],
    githubUrl: 'https://github.com/tonkagavin',
  },
  {
    id: 'space-invaders',
    group: 'personal',
    title: 'Space Invaders',
    category: 'Game Development',
    period: '2021 – 2022',
    deprecated: true,
    description:
      'Classic top-down arcade Space Invaders game built from scratch in Python with pygame.',
    highlights: [
      'Implemented sprite movement, collision detection, scoring, and wave progression.',
    ],
    tech: ['Python', 'pygame'],
    githubUrl: 'https://github.com/tonkagavin/space-invaders',
  },
  {
    id: 'email-spam-classifier',
    group: 'personal',
    title: 'Email Spam Classifier',
    category: 'Applied Machine Learning',
    period: 'September 2023',
    deprecated: true,
    description:
      'Desktop utility built for a former employer to classify incoming emails as spam or legitimate messages.',
    highlights: [
      'Combined Python text classification with a lightweight Tkinter interface for quick triage.',
    ],
    tech: ['Python', 'Requests', 'Tkinter'],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'sandai',
    role: 'Project Manager / AIR Development Lead',
    organization: 'SaNDAI',
    location: 'Raleigh, NC',
    period: 'Nov 2026 – Present',
    description:
      'Leading human-in-the-loop AI audit validation for North Carolina health centers and training to lead B2B SaaS AI dashboard development for nonprofits.',
    highlights: [
      'Validate AI-extracted audit figures for five North Carolina health centers against official Federal Audit Clearinghouse reports (FY2022–2025).',
      'Completing a 3-month cohort leadership program focused on AI dashboards, nonprofit software delivery, and B2B SaaS operations.',
    ],
    skills: ['Human-in-the-Loop AI', 'Project Management', 'AI Dashboards', 'B2B SaaS'],
    kind: 'leadership',
  },
  {
    id: 'vantaca',
    role: 'AI Engineer Intern',
    organization: 'Vantaca',
    location: 'Wilmington, NC',
    period: 'May 2026 – August 2026',
    description:
      'Led design of Conversions, a full-stack multi-owner HOA migration platform using AI-assisted entity resolution, and resolved 40+ production .NET defects.',
    highlights: [
      'Architected Conversions (ASP.NET Core, Azure Functions, React/Vite, PostgreSQL) with a transactional push pipeline; used enterprise Claude daily.',
      'Delivered a technical presentation and live functional demo of Conversions at internship close.',
      'Resolved 40+ production .NET defects, passing SonarQube quality gates through Azure DevOps PR review cycles.',
    ],
    skills: ['ASP.NET Core', 'Azure Functions', 'React', 'PostgreSQL', 'Claude (Enterprise)', 'SonarQube'],
    kind: 'work',
  },
  {
    id: 'neurotech-ncsu',
    role: 'Lead Software Engineer',
    organization: 'Neurotech at NCSU',
    location: 'Raleigh, NC',
    period: 'Sep 2025 – Sep 2026',
    description:
      'Owned the BCI software roadmap, led an eye-tracking switch-accessible AAC app with Hilltop Homes, and built EEG signal-processing ML pipelines.',
    highlights: [
      'Engineered and demoed a live switch-scanning AAC prototype for Hilltop Homes; drove the partnership and funded club hardware.',
      'Designed ML and signal-processing pipelines to denoise EEG streams and classify brain-wave patterns in real time.',
    ],
    skills: ['Python', 'PyTorch', 'OpenCV', 'BrainFlow', 'EEG Signal Processing', 'Leadership'],
    kind: 'leadership',
  },
  {
    id: 'ncsu-education',
    role: 'B.S. in Computer Science | Philosophy Minor',
    organization: 'North Carolina State University',
    location: 'Raleigh, NC',
    period: 'Expected Graduation 2027',
    description:
      'Coursework spanning AI, Machine Learning, Human-Computer Interaction, Software Engineering, Operating Systems, and Algorithms.',
    highlights: [],
    skills: ['AI & ML', 'HCI', 'Algorithms', 'Operating Systems', 'Philosophy'],
    kind: 'education',
  },
];

export const techCategories: SkillCategory[] = [
  {
    category: 'Programming Languages',
    skills: [
      { name: 'Python', proficiency: 'Master', emoji: '🐍' },
      { name: 'Java', proficiency: 'Master', emoji: '☕' },
      { name: 'TypeScript', proficiency: 'Master', emoji: '🔷' },
      { name: 'JavaScript', proficiency: 'Proficient', emoji: '⚡' },
      { name: 'C / C++ / C#', proficiency: 'Proficient', emoji: '⚙️' },
      { name: 'SQL', proficiency: 'Proficient', emoji: '🗃️' },
      { name: 'HTML5 & CSS3', proficiency: 'Proficient', emoji: '🎨' },
      { name: 'Bash', proficiency: 'Familiar', emoji: '💻' },
      { name: 'Assembly', proficiency: 'Familiar', emoji: '🔧' },
    ],
  },
  {
    category: 'AI, ML & Data',
    skills: [
      { name: 'PyTorch & TensorFlow', proficiency: 'Proficient', emoji: '🔥' },
      { name: 'Claude (Enterprise) & Ollama', proficiency: 'Proficient', emoji: '🤖' },
      { name: 'LangChain & HuggingFace', proficiency: 'Proficient', emoji: '🤗' },
      { name: 'EEG Signal Processing & BrainFlow', proficiency: 'Proficient', emoji: '🧠' },
      { name: 'OpenCV & Data Modeling', proficiency: 'Proficient', emoji: '👁️' },
    ],
  },
  {
    category: 'Frameworks & Web',
    skills: [
      { name: 'React & React Native', proficiency: 'Proficient', emoji: '⚛️' },
      { name: 'Node.js & Express', proficiency: 'Proficient', emoji: '🟢' },
      { name: 'ASP.NET Core & .NET', proficiency: 'Proficient', emoji: '🟣' },
      { name: 'FastAPI, Django & Flask', proficiency: 'Proficient', emoji: '🚀' },
      { name: 'Tailwind CSS & Figma', proficiency: 'Proficient', emoji: '✨' },
    ],
  },
  {
    category: 'DevOps & Infrastructure',
    skills: [
      { name: 'Git, GitHub & CI/CD', proficiency: 'Proficient', emoji: '🌱' },
      { name: 'Docker', proficiency: 'Proficient', emoji: '🐳' },
      { name: 'PostgreSQL, MySQL & Oracle DB', proficiency: 'Proficient', emoji: '🐘' },
      { name: 'Linux (Arch, Debian, Fedora)', proficiency: 'Proficient', emoji: '🐧' },
      { name: 'Azure & Azure Functions', proficiency: 'Working Knowledge', emoji: '☁️' },
      { name: 'Kubernetes', proficiency: 'Familiar', emoji: '☸️' },
    ],
  },
];

export const socialLinks: SocialLink[] = [
  {
    id: 'email',
    label: 'Email',
    handle: 'gavinmckay2022@gmail.com',
    href: 'mailto:gavinmckay2022@gmail.com',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/tonkagavin',
    href: 'https://github.com/tonkagavin',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/gjmckay',
    href: 'https://www.linkedin.com/in/gjmckay/',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'leetcode.com/u/macknastii',
    href: 'https://www.leetcode.com/u/macknastii/',
  },
];
