import { Project, SkillCategory, ExperienceItem, TimelineEvent, Service, Testimonial } from '../types';
import brianImg from './brian.jpg';
export const PERSONAL_INFO = {
  name: "Brian Mugatsia",
  title: "Software Developer | AI Enthusiast | Data Science Student",
  currentPosition: "Software Developer at Roberms Limited & OctalFoundry",
  education: "B.Sc. in Mathematics and Computer Science — Maseno University",
  about: "I am a passionate software developer currently pursuing a Bachelor's degree in Mathematics and Computer Science at Maseno University. I enjoy building scalable software solutions, AI-powered applications, and mobile platforms that solve real-world problems. My interests include Artificial Intelligence, Data Science, backend engineering, mobile app development, cloud technologies, and automation.",
  github: "https://github.com/BrianMugatsia",
  linkedin: "https://www.linkedin.com/in/brian-mugastia-523a31395/",
  email: "mugastiabrian@gmail.com",
  avatar: brianImg,
  location: "Nairobi / Maseno, Kenya"
};

export const STATS = [
  { label: "Major Projects", value: "4+" },
  { label: "Tech Companies", value: "2" },
  { label: "Core Focus", value: "AI & ML" },
  { label: "Academic Specialization", value: "Math & CS" }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: [
      { name: "Python", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "JavaScript", level: 90 },
      { name: "Java", level: 80 },
      { name: "SQL", level: 85 }
    ]
  },
  {
    category: "Frontend Development",
    skills: [
      { name: "React / React Native", level: 92 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Bootstrap", level: 85 },
      { name: "HTML5 & CSS3", level: 95 }
    ]
  },
  {
    category: "Backend & Databases",
    skills: [
      { name: "FastAPI", level: 90 },
      { name: "Node.js", level: 85 },
      { name: "Spring Boot", level: 78 },
      { name: "PostgreSQL & MySQL", level: 88 },
      { name: "Firebase", level: 82 }
    ]
  },
  {
    category: "AI, Data Science & Tools",
    skills: [
      { name: "Machine Learning / OpenAI APIs", level: 88 },
      { name: "Pandas & NumPy", level: 84 },
      { name: "Docker & Linux", level: 82 },
      { name: "Git & Android Studio / Expo", level: 90 }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "lecturermind",
    title: "LecturerMind",
    category: "AI",
    description: "AI-powered academic assistant that transcribes audio, summarizes complex lectures, and generates contextual study cards for students.",
    technologies: ["React", "FastAPI", "Whisper AI", "OpenAI API", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
    githubUrl: "https://github.com/BrianMugatsia",
    liveUrl: "https://lecturermind.example.com"
  },
  {
    id: "aop-sacco",
    title: "AOP SACCO SMS Forwarder",
    category: "Mobile",
    description: "Enterprise Android solution with a background listener service that securely proxies banking SMS transactions to full-stack microservices.",
    features: ["Background SMS listener", "Native Android / Foreground Service", "Real-time WebSockets", "FastAPI Sync"],
    technologies: ["React Native", "Native Android", "FastAPI", "Expo", "WebSockets"],
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
    githubUrl: "https://github.com/BrianMugatsia"
  },
  {
    id: "farmers-hub",
    title: "Farmers Hub Marketplace",
    category: "Full Stack",
    description: "Direct-to-consumer agricultural marketplace connecting local farmers with bulk buyers, complete with live search and payment integrations.",
    features: ["Product catalog & search", "Role-based authentication", "Supplier dashboard", "Responsive UI"],
    technologies: ["React", "Spring Boot", "MySQL", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800",
    githubUrl: "https://github.com/BrianMugatsia"
  },
  {
    id: "hostel-booking",
    title: "University Hostel Booking Platform",
    category: "Full Stack",
    description: "Comprehensive reservation portal enabling students to select, verify, and reserve room accommodation with admin management tools.",
    features: ["Student auth", "Room availability tracking", "Admin analytics dashboard", "M-Pesa payment integration"],
    technologies: ["React", "Spring Boot", "MySQL", "REST APIs"],
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=800",
    githubUrl: "https://github.com/BrianMugatsia"
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Roberms Limited",
    role: "Software Developer",
    period: "Current",
    description: [
      "Engineered production-grade mobile applications using React Native and Expo.",
      "Architected and deployed secure SMS Forwarding systems with real-time API integrations.",
      "Optimized backend performance and high-concurrency database queries."
    ]
  },
  {
    company: "OctalFoundry",
    role: "Software Developer",
    period: "Current",
    description: [
      "Crafted responsive and interactive user interfaces using modern React ecosystem.",
      "Designed and integrated scalable REST APIs and WebSocket communication protocols.",
      "Contributed to core software architecture and code review standards."
    ]
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  { year: "2023", title: "First Line of Code", description: "Began journey into computer science and algorithms." },
  { year: "2023", title: "Joined Maseno University", description: "Started B.Sc. in Mathematics and Computer Science." },
  { year: "2023", title: "Built Farmers Hub & Hostel System", description: "Delivered first full-stack enterprise web platforms." },
  { year: "2024", title: "Developed LecturerMind AI", description: "Combined AI speech recognition with LLM summarization." },
  { year: "2024", title: "Joined Roberms Ltd & OctalFoundry", description: "Scaled production SMS forwarder & SACCO solutions." },
  { year: "Present", title: "Data Science & AI Deep Dive", description: "Applying mathematical rigor to ML and deep learning models." }
];

export const ACHIEVEMENTS = [
  "Shipped Production AOP SACCO Mobile Application",
  "Engineered Enterprise SMS Forwarder System",
  "Software Developer at Roberms Limited",
  "Software Developer at OctalFoundry",
  "Active Hackathon Contributor — WRRIC 2 Participant",
  "Delivered 4+ Scalable Full-Stack & AI Applications"
];

export const SERVICES: Service[] = [
  { title: "Web Development", description: "Fast, responsive web applications built with React, Vite, and modern CSS architecture.", icon: "Code2" },
  { title: "Mobile App Development", description: "Cross-platform iOS and Android apps powered by React Native and Expo.", icon: "Smartphone" },
  { title: "Backend Systems", description: "Scalable REST APIs, WebSockets, and server architectures with FastAPI & Node.js.", icon: "Server" },
  { title: "AI & ML Applications", description: "Integration of OpenAI, Whisper AI, and custom machine learning inference endpoints.", icon: "Brain" },
  { title: "Database Architecture", description: "Database schema modeling, indexing, and optimization for SQL & NoSQL systems.", icon: "Database" },
  { title: "Cloud & Automation", description: "Docker containerization, CI/CD pipelines, and Linux server management.", icon: "Cloud" }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Engineering Lead",
    role: "Senior Director",
    company: "Roberms Limited",
    content: "Brian consistently delivers high-caliber mobile and backend features. His ability to build robust background SMS sync services under tight deadlines was outstanding.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
  },
  
];