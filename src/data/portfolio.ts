export const PERSONAL_INFO = {
  fullName: 'Praburam S',
  shortName: 'PRABURAM S',
  monogram: 'P.',
  title: 'AI & Machine Learning Developer',
  navSubtitle: 'AI Developer',
  secondaryTitle: 'Applied AI & Cyber Security Developer',
  availability: 'Open to Work',
  heroLabel: 'AI / ML  ·  COMPUTER VISION  ·  APPLIED AI',
  heroIntro:
    'Final-year Computer Science Engineering (Cyber Security) student and AI Developer passionate about building practical, intelligent applications using Artificial Intelligence, Machine Learning, and Computer Vision.',
  panelBadge: 'B.E. CSE (2027)',
  panelQuote: 'From data to',
  panelQuoteAccent: 'real-world impact.',
  panelExpertise: [
    'AI & Machine Learning',
    'Computer Vision',
    'Cyber Security',
    'Python Development',
    'Flask Application Development',
  ],
  email: 'praburam617@gmail.com',
  linkedin: 'https://www.linkedin.com/in/prabu-ram617/',
  github: 'https://github.com/Praburam617',
  resumePath: '/assets/resume/PRABU-CV.pdf',
  resumeFilename: 'PRABU-CV.pdf',
  education: {
    degree: 'B.E. Computer Science Engineering (Cyber Security)',
    institution: 'Sethu Institute of Technology',
    location: 'Kariyapatti',
    duration: 'September 2023 – May 2027',
    shortDuration: '2023–2027',
    cgpa: '7.6 through Semester 5',
  },
  careerStatus: 'Open to entry-level opportunities',
  preferredRoles: [
    'AI Developer',
    'AI/ML Engineer',
    'Machine Learning Developer',
    'Applied AI Developer',
  ],
};

export const ABOUT_CONTENT = {
  label: '01 / ABOUT ME',
  heading: 'Curiosity. Code. Intelligence.',
  paragraphs: [
    'I am a final-year Computer Science Engineering student specializing in Cyber Security at Sethu Institute of Technology, with a strong interest in Artificial Intelligence, Machine Learning, and Computer Vision.',
    'My approach to learning is practical. I enjoy exploring new technologies and applying them to real-world projects that solve meaningful problems.',
    'Through projects such as AlertVision and CivicShield AI, I have gained hands-on experience in AI-powered application development, computer vision, NLP, secure system design, and full-stack development.',
    'I am currently looking for entry-level opportunities in AI and Machine Learning where I can contribute, continuously improve my skills, and build impactful intelligent applications.',
  ],
};

export interface SkillCategory {
  id: string;
  title: string;
  iconName: 'code' | 'brain' | 'layers' | 'wrench' | 'shield';
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    iconName: 'code',
    items: ['Python', 'Java', 'MySQL'],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    iconName: 'brain',
    items: [
      'Machine Learning',
      'Computer Vision',
      'YOLOv8',
      'OpenCV',
      'FaceNet',
      'PyTorch',
      'Scikit-learn',
      'Natural Language Processing',
      'Generative AI',
      'Ollama',
      'DeepSeek-Coder',
      'Local LLMs',
    ],
  },
  {
    id: 'app-dev',
    title: 'Application Development',
    iconName: 'layers',
    items: ['Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'dev-tools',
    title: 'Development Tools',
    iconName: 'wrench',
    items: ['GitHub', 'VS Code', 'IntelliJ IDEA', 'Postman', 'Claude', 'Antigravity'],
  },
  {
    id: 'security',
    title: 'Security Concepts',
    iconName: 'shield',
    items: [
      'Secure Authentication',
      'Role-Based Access Control',
      'Password Hashing',
      'Data Protection',
      'Evidence Integrity',
      'Audit Logging',
    ],
  },
];

export const EXPERIENCE_DATA = {
  label: '04 / EXPERIENCE',
  heading: 'Learning Through Practice.',
  company: 'Tarcin Robotics',
  role: 'Software Development (AI) Intern',
  location: 'Madurai',
  duration: 'May 2025 — 20 Days',
  type: 'Internship',
  description:
    'Gained practical exposure to Artificial Intelligence and Machine Learning development workflows, including data processing, automation, model training, testing, and deployment processes.',
  outcomes: [
    'Gained practical experience in AI and machine learning workflows.',
    'Applied machine learning concepts to data processing and automation tasks.',
    'Explored model training, testing, and deployment processes.',
    'Developed practical understanding of AI application development.',
  ],
};

export interface AchievementImage {
  src: string;
  caption: string;
}

export interface AchievementItem {
  id: string;
  award: 'First Prize' | 'Second Prize';
  awardRank: 'first' | 'second';
  recognition?: string;
  title: string;
  event: string;
  eventType?: string;
  organization: string;
  organizedBy?: string;
  date: string;
  category: 'Technical Achievement' | 'Creative Achievement';
  description: string;
  images: AchievementImage[];
}

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'code-debugging-aarohan-2026',
    award: 'Second Prize',
    awardRank: 'second',
    title: 'Code Debugging',
    event: 'AAROHAN 2026',
    eventType: 'State-Level Technical Symposium',
    organization: 'Fatima Michael College of Engineering & Technology',
    date: '9 October 2026',
    category: 'Technical Achievement',
    description:
      'Secured second prize in the Code Debugging competition at AAROHAN 2026, demonstrating programming knowledge, logical reasoning, and problem-solving skills.',
    images: [
      {
        src: '/assets/achievements/code-debugging-prize-receiving.webp',
        caption: 'Prize Receiving Ceremony',
      },
      {
        src: '/assets/achievements/code-debugging-certificate-and-trophy.webp',
        caption: 'Certificate and Second Prize Trophy',
      },
    ],
  },
  {
    id: 'hackathon-tarcin-2025',
    award: 'Second Prize',
    awardRank: 'second',
    title: 'Problem-Solving Hackathon',
    event: 'Problem-Solving Hackathon',
    organization: 'Tarcin Robotics',
    date: '2025',
    category: 'Technical Achievement',
    description:
      'Secured second prize in a problem-solving hackathon organized by Tarcin Robotics, demonstrating analytical thinking, teamwork, and practical programming skills.',
    images: [
      {
        src: '/assets/achievements/hackathon-certificate-photo.webp',
        caption: 'Hackathon Certificate Presentation',
      },
      {
        src: '/assets/achievements/hackathon-group-photo.webp',
        caption: 'Hackathon Group Photograph',
      },
    ],
  },
  {
    id: 'poster-making-yuvasakthi-2026',
    award: 'First Prize',
    awardRank: 'first',
    title: 'Poster Making',
    event: 'YUVASAKTHI 2026',
    eventType: 'National-Level Technical Symposium',
    organization: 'NPR College of Engineering and Technology, Natham',
    date: '2026',
    category: 'Creative Achievement',
    description:
      'Secured first prize in the Poster Making competition at YUVASAKTHI 2026, demonstrating creativity, visual communication, and presentation skills.',
    images: [
      {
        src: '/assets/achievements/poster-making-prize-receiving.webp',
        caption: 'First Prize Receiving Ceremony',
      },
      {
        src: '/assets/achievements/poster-making-certificate.webp',
        caption: 'Poster Making Certificate of Appreciation',
      },
    ],
  },
  {
    id: 'photography-fine-arts-2026',
    award: 'First Prize',
    awardRank: 'first',
    recognition: 'Master Blaster Award',
    title: 'Photography',
    event: 'Fine Arts Day 2025–2026',
    organization: 'Sethu Institute of Technology',
    organizedBy: 'Muthamizh Mandram',
    date: '2025–2026',
    category: 'Creative Achievement',
    description:
      'Received the Master Blaster Award for securing first prize in the Photography competition at Sethu Institute of Technology, recognizing creativity, visual storytelling, and photographic skills.',
    images: [
      {
        src: '/assets/achievements/photography-prize-receiving.webp',
        caption: 'Photography Award Receiving Ceremony',
      },
      {
        src: '/assets/achievements/photography-certificate-and-trophy.webp',
        caption: 'Master Blaster Award and Certificate',
      },
    ],
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '/#home' },
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'projects', label: 'Projects', href: '/#projects' },
  { id: 'skills', label: 'Skills', href: '/#skills' },
  { id: 'experience', label: 'Experience', href: '/#experience' },
  { id: 'achievements', label: 'Achievements', href: '/#achievements' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
];
