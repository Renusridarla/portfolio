import {
  Project,
  SkillCategory,
  Certification,
  CodingProfile,
  ExperienceItem,
  EducationItem,
  StatItem,
} from '../types';

export const PERSONAL_INFO = {
  name: "DARLA RENUSRI",
  headline: "Final-Year B.Tech (CSE) | Software Developer & Data Analyst",
  statusBadge: "Seeking Analyst & Software Engineering Roles",
  shortIntro:
    "Final-year B.Tech (CSE) student with a strong foundation in Data Analytics, SQL, and Structured Problem-Solving. Experienced in cleaning, analyzing, and extracting insights from large datasets using Python, Excel, and relational databases, alongside building data-driven workflows and Agile software solutions.",
  careerGoal:
    "Seeking an Analyst role to apply analytical rigor, data interpretation, and technical execution to solve real-world business problems.",
  institution: "Vignan’s Institute of Information Technology, Visakhapatnam",
  degree: "Bachelor of Technology (Computer Science & Engineering)",
  timeline: "2023–2027",
  cgpa: "9.19/10",
  email: "renusridarla@gmail.com",
  phone: "7569072550",
  location: "Visakhapatnam, India",
  linkedin: "https://www.linkedin.com/in/renusri-darla-a2a1682a2/",
  github: "https://github.com/Renusridarla",
  interests: [
    "Data Analytics & SQL",
    "AI & LLM Workflows",
    "Full-Stack Development",
    "Structured Problem-Solving"
  ]
};

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Technology (Computer Science & Engineering)",
    institution: "Vignan’s Institute of Information Technology, Visakhapatnam",
    timeline: "2023–2027",
    scoreLabel: "CGPA",
    scoreValue: "9.19/10"
  },
  {
    degree: "Intermediate (MPC)",
    institution: "Sri Chaitanya Junior College, Srikakulam",
    timeline: "2021–2023",
    scoreLabel: "Percentage",
    scoreValue: "96.5%"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    iconName: "Code2",
    skills: [
      { name: "Java" },
      { name: "Python" },
      { name: "JavaScript" },
      { name: "SQL" },
      { name: "HTML5" },
      { name: "CSS3" }
    ]
  },
  {
    title: "Frontend & Backend",
    iconName: "Layout",
    skills: [
      { name: "React.js" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "REST APIs" },
      { name: "Socket.io" }
    ]
  },
  {
    title: "Database & Systems",
    iconName: "Database",
    skills: [
      { name: "MongoDB" },
      { name: "MySQL" },
      { name: "RDBMS" }
    ]
  },
  {
    title: "AI & Machine Learning",
    iconName: "Brain",
    skills: [
      { name: "Artificial Intelligence" },
      { name: "LLM APIs (Gemini, OpenAI)" },
      { name: "Prompt Engineering" },
      { name: "Machine Learning" },
      { name: "Deep Learning (Basics)" },
      { name: "Excel" }
    ]
  },
  {
    title: "Tools & Methodologies",
    iconName: "Wrench",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Agile (Scrum)" }
    ]
  },
  {
    title: "Core Competencies",
    iconName: "Cpu",
    skills: [
      { name: "Data Structures & Algorithms" },
      { name: "Object-Oriented Programming (OOP)" },
      { name: "Computer Networks (CN)" }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "briefready",
    title: "BriefReady",
    subtitle: "AI Client Request to Project Brief Platform",
    date: "Dec 2026",
    description:
      "Built an AI-powered platform that converts informal client requests into structured project briefs, deliverables checklists, and prioritized clarification questions.",
    highlights: [
      "Converts informal requests into structured briefs & deliverables checklists",
      "Generates prioritized clarification questions automatically",
      "Engineered automated LLM prompt workflows & full-stack deployment, reducing scoping time by 60%"
    ],
    techStack: ["React", "Node.js", "Express", "MongoDB", "LLM API (Gemini, OpenAI)", "Vercel", "Render"],
    githubUrl: "https://github.com/Renusridarla/BriefReady",
    liveUrl: "https://briefready-nu.vercel.app/",
    image: "/projects/briefready.jpg",
    badge: "AI Workflow"
  },
  {
    id: "team-collaboration-board",
    title: "Team Collaboration Board",
    subtitle: "Real-Time Agile Task & Sprint Management",
    date: "Aug 2026",
    description:
      "Developed a real-time Agile task and sprint management board using Socket.io for live board synchronization, instant status updates, and role-based workflows.",
    highlights: [
      "Real-time Socket.io live board sync & instant status updates",
      "Role-based workflows for coordinated team execution",
      "Implemented Kanban boards & sprint tracking modeled on Jira and Scrum practices"
    ],
    techStack: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Tailwind CSS"],
    githubUrl: "https://github.com/Renusridarla/team-collaboration-board",
    liveUrl: "https://team-collaboration-board-eight.vercel.app/",
    image: "/projects/team-collaboration.jpg",
    badge: "Real-Time MERN"
  },
  {
    id: "intervuelive",
    title: "IntervueLive",
    subtitle: "Interactive AI Mock Interview Platform",
    date: "Feb 2026",
    description:
      "Built an interactive AI mock interview platform that conducts real-time technical and behavioral interviews with automated LLM-based response evaluation.",
    highlights: [
      "Real-time technical & behavioral AI mock interviews",
      "Automated LLM-based response evaluation",
      "Designed dynamic question-generation flows and feedback scoring for interview readiness"
    ],
    techStack: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "LLM API"],
    githubUrl: "https://github.com/Renusridarla/IntervueLive",
    liveUrl: "https://intervuelive.vercel.app/",
    image: "/projects/intervuelive.jpg",
    badge: "AI Interviewer"
  },
  {
    id: "career-fit-ai",
    title: "CareerFit AI – Career Guidance Platform",
    subtitle: "AI-Powered Skill Alignment & Career Recommendations",
    date: "Sep 2026",
    description:
      "Developed an AI-powered career guidance platform that analyzes user skills, resume profile, and career goals to deliver personalized career recommendations and skill gap insights.",
    highlights: [
      "AI skill alignment & career match analytics",
      "Automated skill gap analysis & personalized recommendations",
      "Interactive full-stack dashboard for career planning"
    ],
    techStack: ["React.js", "Node.js", "Express.js", "AI/ML", "MongoDB"],
    githubUrl: "https://github.com/Renusridarla/Career_fit_ai",
    liveUrl: "https://career-fit-ai-chi.vercel.app/",
    image: "/projects/career-fit-ai.jpg",
    badge: "AI Platform"
  },
  {
    id: "traverge",
    title: "Traverge – Smart Travel Planning Platform",
    subtitle: "Full-Stack Travel Planning & Budget Management",
    date: "Sep 2026",
    description:
      "Developed a full-stack travel planning platform using the MERN stack with budget estimation, weather integration, and trip itinerary features.",
    highlights: [
      "Trip planning & structured travel itinerary organization",
      "Smart budget estimation & expense tracking",
      "Live Weather API integration with MongoDB persistence"
    ],
    techStack: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/Renusridarla/traverge",
    liveUrl: "https://traverge.vercel.app/",
    image: "/projects/traverge.jpg",
    badge: "Smart Travel App"
  },
  {
    id: "pest-spread-prediction",
    title: "Pest Spread Prediction",
    subtitle: "Cellular Automata Agricultural Simulation",
    date: "Sep 2026",
    description:
      "Developed a pest spread prediction application using Cellular Automata to simulate how pests spread across agricultural regions.",
    highlights: [
      "Cellular Automata simulation across agricultural grid regions",
      "Time-based pest spread analysis & progression modeling",
      "Interactive agricultural risk & density data visualization"
    ],
    techStack: ["Python", "Cellular Automata", "Data Visualization"],
    githubUrl: "https://github.com/Renusridarla/pest-control-prediction",
    liveUrl: "https://pest-control-prediction.vercel.app/",
    image: "/projects/pest-simulation.jpg",
    badge: "Simulation"
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "AI & Machine Learning Intern",
    company: "Council for Skills and Competencies (CSC India)",
    period: "May 2026 – Jul 2026",
    responsibilities: [
      "Built and trained machine learning models using Python on datasets of 5,000+ records, focusing on data cleaning and extracting 15+ key features.",
      "Analyzed structured datasets to identify patterns and improve model accuracy by 12%."
    ]
  },
  {
    role: "Web Development Intern",
    company: "Vault of Codes",
    period: "June 2025 – July 2025",
    responsibilities: [
      "Developed 5+ responsive web pages and components using HTML, CSS, JavaScript, and 3 REST API integrations.",
      "Implemented DOM manipulation and responsive design to improve user experience across desktop and mobile viewports."
    ]
  }
];

export const ACHIEVEMENTS = {
  stats: [
    { value: 350, suffix: "+", label: "LeetCode DSA Problems Solved", iconName: "Code2" },
    { value: 100, suffix: "+", label: "CodeChef Coding Contests", iconName: "Award" },
    { value: 17076, suffix: "", label: "TCS CodeVita Global Rank (Round 2 Qualifier)", iconName: "Trophy" }
  ] as StatItem[],
  highlights: [
    {
      title: "TCS CodeVita Round 2 Qualifier",
      detail: "Achieved Global Rank 17,076 in TCS CodeVita Round 1 and qualified for Round 2 among global competitive programmers."
    },
    {
      title: "Infosys HackWithInfy Finalist",
      detail: "Cleared the HackWithInfy coding rounds and advanced to the interview round."
    },
    {
      title: "Competitive Programming Consistency",
      detail: "Solved 350+ Data Structures and Algorithms problems on LeetCode and participated in 100+ CodeChef coding contests."
    },
    {
      title: "Google Cloud Skill Badges",
      detail: "Earned Google Cloud skill badges and completed hands-on cloud computing, AI, and deployment labs."
    }
  ]
};

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Social Networks (Elite + Silver, 81%) & Deep Learning (IIT Ropar)",
    issuer: "NPTEL",
    description: "Certified coursework in Social Network Analysis (Elite + Silver, 81%) and Deep Learning from IIT Ropar."
  },
  {
    title: "Artificial Intelligence",
    issuer: "Eduskills",
    description: "Foundational and applied artificial intelligence concepts, workflows, and model evaluation."
  },
  {
    title: "Prompt Engineering",
    issuer: "Free Academy.ai",
    description: "Structured prompt design, LLM workflow engineering, and deterministic output strategies."
  },
  {
    title: "Python Essentials 1 & 2, HTML & CSS Essentials, CCNA (Computer Networks)",
    issuer: "Cisco",
    description: "Core Python programming, semantic HTML/CSS web styling, and enterprise computer networking fundamentals."
  }
];

export const CODING_PROFILES: CodingProfile[] = [
  {
    platform: "GitHub",
    username: "Renusridarla",
    url: "https://github.com/Renusridarla",
    iconName: "Github",
    highlight: "Repositories & Open Source Code",
    color: "from-purple-600 to-indigo-600"
  },
  {
    platform: "LinkedIn",
    username: "renusri-darla",
    url: "https://www.linkedin.com/in/renusri-darla-a2a1682a2/",
    iconName: "Linkedin",
    highlight: "Professional Network & Connect",
    color: "from-blue-600 to-violet-600"
  },
  {
    platform: "LeetCode",
    username: "Renusri_26",
    url: "https://leetcode.com/u/Renusri_26/",
    iconName: "Terminal",
    highlight: "350+ DSA Problems Solved",
    color: "from-amber-500 to-purple-600"
  },
  {
    platform: "CodeChef",
    username: "renu 2318",
    url: "https://www.codechef.com/users/renu2318",
    iconName: "Zap",
    highlight: "100+ Coding Contests Participated",
    color: "from-purple-500 to-pink-600"
  }
];
