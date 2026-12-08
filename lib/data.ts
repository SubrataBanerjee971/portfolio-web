export interface Project {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  role: string;
  duration: string;
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
  accentColor: string;
  previewVariant: "social" | "gaushala" | "attendance" | "inventory";
  metrics: { label: string; value: string }[];
}

export const personalInfo = {
  firstName: "Subrata",
  lastName: "Banerjee",
  name: "Subrata Banerjee",
  role: "Full-Stack Developer",
  accolade: "MCA '26 @ MSIT • Software Developer",
  headline: "MCA’26 @MSIT | MERN Stack Development | Python, Java | Problem-Solving",
  shortBio:
    "passionate about crafting intuitive full-stack web apps & digital experiences that solve real-world problems",
  about:
    "I am pursuing a Master of Computer Applications (MCA) at Meghnad Saha Institute of Technology and working as a Software Developer at Swami Vivekananda University. With a strong foundation in C, Java, Python, and the MERN stack, I bridge clean architecture with thoughtful user experience.",
  availability: "Available for new opportunities",
  location: "Kolkata, India",
  email: "subratabanerjee971@gmail.com",
  phone: "+91 9330338308",
  github: "https://github.com/SubrataBanerjee971",
  linkedin: "https://www.linkedin.com/in/subrata-banerjee-532b9a227/",
  resumeUrl: "/SUBRATA BANERJEE_RESUME.pdf",
  portraitUrl: "/profile.png",
};

export const techMarquee = [
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "TypeScript",
  "Python",
  "Java",
  "React Native",
  "MySQL",
  "PHP",
  "Tailwind CSS",
];

export const floatingSkills = [
  { label: "MERN Stack", dot: "#f97316", position: "top-left" },
  { label: "UI Engineering", dot: "#38bdf8", position: "mid-left" },
  { label: "System Design", dot: "#1e293b", position: "bottom-left" },
  { label: "Next.js & React", dot: "#eab308", position: "top-right" },
  { label: "Python & AI/ML", dot: "#ec4899", position: "mid-right" },
  { label: "DSA & Problem Solving", dot: "#22c55e", position: "bottom-right" },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understanding requirements, user workflows, and system constraints through clear architecture and data modeling.",
    tilt: "-rotate-2",
  },
  {
    number: "02",
    title: "Build",
    description:
      "Transforming ideas into scalable MERN, Next.js, and Python applications with responsive, interactive interfaces.",
    tilt: "rotate-2",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "Testing edge cases, optimizing performance, and shipping reliable software with clarity and precision.",
    tilt: "-rotate-1",
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Meghnad Saha Institute Of Technology (MSIT)",
    period: "Sep 2024 — Jul 2026",
    grade: "CGPA: 8.01",
    description:
      "Specializing in MERN Stack, React.js, System Design, Artificial Intelligence, and advanced Data Structures & Algorithms.",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Swami Vivekananda Institute of Modern Science",
    period: "2021 — 2024",
    grade: "CGPA: 8.37",
    description:
      "Core coursework in Computer Programming, Database Management Systems, Software Engineering, and Web Technologies.",
  },
];

export const experience = [
  {
    title: "Software Developer",
    company: "Swami Vivekananda University",
    location: "Kolkata, India",
    companyUrl: "",
    period: "Dec 2025 — Present",
    type: "Part-time",
    description:
      "Engineering internal web applications and university software modules, optimizing database workflows and delivering reliable digital tools for academic operations.",
    technologies: ["React.js", "Node.js", "Full-Stack", "MySQL"],
  },
  {
    title: "Freelance Web Developer",
    company: "U.S. Client — Gaushala Initiative",
    location: "Remote",
    companyUrl: "",
    period: "Sep 2024",
    type: "Freelance",
    description:
      "Designed and delivered the complete responsive frontend experience for an international client with clean visual hierarchy, cross-browser polish, and on-time delivery.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
  },
];

export const certifications = [
  {
    title: "Python for Data Science, AI & Development",
    issuer: "IBM",
    date: "Dec 2025",
    credentialId: "CXAU9GOS7QZ4",
    skills: ["Python", "Data Science", "AI Foundations"],
  },
  {
    title: "Web Development using PHP & MySQL",
    issuer: "Euphoria GenX",
    date: "Nov 2023",
    credentialId: "",
    skills: ["PHP", "MySQL", "Laravel"],
  },
  {
    title: "Graphics & Web Designing",
    issuer: "HiTech Animation",
    date: "Jul 2020",
    credentialId: "",
    skills: ["Responsive Web Design", "HTML5", "CSS3", "Bootstrap"],
  },
];

export const projects: Project[] = [
  {
    id: "social-media-app",
    title: "PulseConnect Social Platform",
    category: "MERN Stack • MCA Minor Project",
    shortDescription:
      "Full-stack social media web application with real-time feeds and integrated mini interactive games.",
    fullDescription:
      "Built a full-stack social media platform using MongoDB, Express.js, React.js, and Node.js engineered for fast, secure user interactions. Beyond core posting, profiles, and real-time feed updates, I integrated mini interactive games directly into the platform to elevate user engagement and retention.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API"],
    role: "Full-Stack Developer",
    duration: "2025",
    highlights: [
      "End-to-end MERN stack architecture with JWT authentication & responsive feed UI",
      "Integrated mini interactive games to boost user engagement and session retention",
      "Optimized MongoDB queries and REST endpoints for fast, fluid client rendering",
    ],
    repoUrl: "https://github.com/SubrataBanerjee971",
    accentColor: "#84cc16",
    previewVariant: "social",
    metrics: [
      { label: "Stack", value: "MERN" },
      { label: "Feature", value: "Mini Games" },
    ],
  },
  {
    id: "freelance-gaushala",
    title: "Gaushala Sanctuary Web",
    category: "Freelance • U.S. Client",
    shortDescription:
      "Clean, responsive web experience crafted for a U.S.-based non-profit Gaushala client.",
    fullDescription:
      "Delivered the complete frontend module for a U.S.-based Gaushala client using semantic HTML, modern CSS, and interactive JavaScript. Focused on warm storytelling, accessible navigation, cross-browser compatibility, and seamless client collaboration from wireframe to launch.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design"],
    role: "Freelance Frontend Developer",
    duration: "Sep 2024",
    highlights: [
      "Complete responsive frontend module tailored for a U.S.-based organization",
      "Cross-browser compatibility and mobile-first responsive layout",
      "Direct client communication, rapid iteration, and on-time delivery",
    ],
    accentColor: "#22c55e",
    previewVariant: "gaushala",
    metrics: [
      { label: "Client", value: "USA" },
      { label: "Delivery", value: "On-Time" },
    ],
  },
  {
    id: "attendance-system",
    title: "Campus Attendance Portal",
    category: "Full-Stack Web • BCA Major Project",
    shortDescription:
      "Role-based academic portal for real-time attendance tracking, class routines, and student notices.",
    fullDescription:
      "Architected a web-based Attendance Management System streamlining daily tracking and academic announcements for teachers and students. Features dedicated role-based portals where teachers mark attendance, build routines, and publish notices while students inspect subject-wise and overall attendance percentages in real time.",
    technologies: ["PHP", "MySQL", "Bootstrap", "JavaScript", "HTML5", "CSS3"],
    role: "Lead Developer",
    duration: "Apr — May 2024",
    highlights: [
      "Dual role-based dashboards for Teachers and Students with secure authentication",
      "Real-time subject-wise & overall attendance percentage calculation",
      "Class routine builder, subject management, and instant notice board",
    ],
    repoUrl: "https://github.com/SubrataBanerjee971",
    accentColor: "#0ea5e9",
    previewVariant: "attendance",
    metrics: [
      { label: "Portals", value: "2 Roles" },
      { label: "Database", value: "MySQL" },
    ],
  },
  {
    id: "inventory-billing",
    title: "Barcode Inventory & Billing",
    category: "Retail Automation • BCA Minor Project",
    shortDescription:
      "Smart cosmetics inventory & billing suite powered by mobile camera barcode scanning.",
    fullDescription:
      "Built an end-to-end Inventory and Billing Management System tailored for cosmetic retail operations. Integrated mobile camera-based barcode scanning via 'Barcode to PC' software so administrators can scan physical products directly into inventory lists and generate fast, error-free customer invoices.",
    technologies: ["PHP", "MySQL", "JavaScript", "Bootstrap", "Barcode Integration"],
    role: "Full-Stack Developer",
    duration: "Sep — Oct 2023",
    highlights: [
      "Hardware-free mobile camera barcode scanning via 'Barcode to PC' integration",
      "Automated stock updates and instant itemized invoice generation",
      "Clean admin dashboard with real-time inventory search and low-stock visibility",
    ],
    repoUrl: "https://github.com/SubrataBanerjee971",
    accentColor: "#f59e0b",
    previewVariant: "inventory",
    metrics: [
      { label: "Scan", value: "Barcode" },
      { label: "Domain", value: "Retail POS" },
    ],
  },
];

export const skillsCatalog = {
  "Languages & Core": [
    "JavaScript (ES6+)",
    "TypeScript",
    "Python",
    "Java",
    "C",
    "PHP",
    "Data Structures & Algorithms",
    "OOP & System Design",
    "DBMS",
  ],
  "Frameworks & Tools": [
    "React.js",
    "Next.js",
    "React Native",
    "Node.js",
    "Express.js",
    "MongoDB Atlas",
    "MySQL",
    "Tailwind CSS",
    "Bootstrap",
    "Framer Motion",
    "Git & GitHub",
    "Postman API",
  ],
};
