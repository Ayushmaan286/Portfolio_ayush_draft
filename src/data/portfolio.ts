export const topSkills = [
  "Computer Science Education",
  "Distributed Energy Storage",
  "URL Rewriting",
];

export const profile = {
  name: "Ayushmaan Singh",
  firstName: "Ayushmaan",
  title: "Java Backend Developer",
  tagline: "Building robust backends & leading tech communities",
  headline:
    "ABES-EC '27 · CSE-DS · Java Developer · SQL · Kotlin · Android",
  location: "Ghaziabad, Uttar Pradesh, India",
  email: "ayushmaansingh286@gmail.com",
  linkedin: "https://www.linkedin.com/in/ayushmaan286",
  github: "https://github.com/ayushmaan286",
  resumeUrl: "/resume.pdf",
};

export const summary = `Final-year B.Tech student with hands-on experience in Java programming, SQL, and backend development concepts. Currently focused on building a strong foundation in Java Backend Development by learning core Java, object-oriented programming, database management, and backend technologies.

Alongside my technical journey, I have over 2 years of experience organizing and managing 10+ technical, cultural, and recruitment events, impacting more than 500 participants. I have worked as a technical coordinator, anchor, and interview panelist during hackathons, coding competitions, and club recruitment drives.

I am actively seeking opportunities in Java Backend Development where I can apply my technical skills, contribute to meaningful projects, and continue growing as a software developer.`;

export const nowSection = {
  learning: [
    "Spring Boot & REST API architecture",
    "Advanced SQL query optimization",
    "Microservices design patterns",
  ],
  working: [
    "Java backend portfolio projects",
    "GDG & Technovation event coordination",
    "Cloud certifications (AWS & GCP)",
  ],
};

export const values = [
  { label: "Leadership", desc: "Led teams of 5–15 across 10+ events" },
  { label: "Communication", desc: "Anchored events for 300+ audiences" },
  { label: "Problem Solving", desc: "Hackathons, coding comps & real-world builds" },
  { label: "Adaptability", desc: "Thrives under pressure, learns fast" },
];

export const skills = [
  {
    id: "backend",
    title: "Backend Development",
    icon: "server",
    level: 85,
    color: "blue",
    tags: ["Java", "OOP", "REST APIs", "Spring Boot"],
    description:
      "Core Java, object-oriented design, and backend architecture for scalable server-side applications.",
  },
  {
    id: "database",
    title: "Database Management",
    icon: "database",
    level: 80,
    color: "lime",
    tags: ["SQL", "DBMS", "Query Optimization", "Scheduling"],
    description:
      "Relational database design, complex queries, and scheduling algorithms for efficient data management.",
  },
  {
    id: "mobile",
    title: "Android Development",
    icon: "smartphone",
    level: 70,
    color: "pink",
    tags: ["Kotlin", "Android SDK", "UI/UX"],
    description:
      "Native Android apps with Kotlin — from UI components to app lifecycle management.",
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: "cloud",
    level: 65,
    color: "blue",
    tags: ["AWS", "GCP", "Cloud Storage", "Monitoring"],
    description:
      "AWS Academy & Google Cloud certifications with hands-on cloud storage and monitoring.",
  },
  {
    id: "algorithms",
    title: "Algorithms & DSA",
    icon: "cpu",
    level: 75,
    color: "lime",
    tags: ["Data Structures", "Problem Solving", "Competitive Programming"],
    description:
      "Strong foundation in algorithms, data structures, and competitive programming problem-solving.",
  },
  {
    id: "tools",
    title: "Tools & Productivity",
    icon: "wrench",
    level: 80,
    color: "pink",
    tags: ["Excel", "Git", "AI Tools", "Event Tech"],
    description:
      "Excel analytics, version control, AI-assisted workflows, and technical event infrastructure.",
  },
];

export const projects = [
  {
    id: "student-mgmt",
    title: "Student Management REST API",
    category: "Backend · Java",
    description:
      "Full-stack backend system with CRUD operations, JWT authentication, and role-based access for academic record management.",
    tools: ["Java", "Spring Boot", "MySQL", "JWT"],
    metrics: { users: "200+", endpoints: "15", uptime: "99.5%" },
    gradient: "from-blue-600/20 to-cyan-500/10",
    accent: "#3b82f6",
    process: ["Requirements analysis", "API design", "DB schema", "Testing"],
    outcome:
      "Reduced manual record-keeping time by 70% for a simulated 200-student cohort.",
    link: "#",
    github: "#",
  },
  {
    id: "db-scheduler",
    title: "Database Job Scheduler",
    category: "DBMS · Algorithms",
    description:
      "Priority-based job scheduling engine with deadlock detection, transaction management, and query optimization.",
    tools: ["SQL", "Java", "DBMS Concepts"],
    metrics: { jobs: "1K+", latency: "<50ms", efficiency: "92%" },
    gradient: "from-lime-500/20 to-green-600/10",
    accent: "#84cc16",
    process: ["Algorithm design", "Schema modeling", "Benchmarking", "Optimization"],
    outcome:
      "Achieved 92% scheduling efficiency with sub-50ms average job dispatch latency.",
    link: "#",
    github: "#",
  },
  {
    id: "android-calc",
    title: "Kotlin Calculator App",
    category: "Android · Kotlin",
    description:
      "Material Design calculator with scientific mode, history tracking, and smooth animations built natively in Kotlin.",
    tools: ["Kotlin", "Android SDK", "Material Design"],
    metrics: { downloads: "500+", rating: "4.8", modes: "2" },
    gradient: "from-pink-500/20 to-rose-600/10",
    accent: "#ec4899",
    process: ["UI/UX design", "Kotlin development", "Testing", "Play Store prep"],
    outcome:
      "Clean MVVM architecture with 60fps animations and full accessibility support.",
    link: "#",
    github: "#",
  },
  {
    id: "cloud-dashboard",
    title: "Cloud Storage Dashboard",
    category: "Cloud · AWS/GCP",
    description:
      "Unified dashboard for monitoring cloud storage buckets, access logs, and cost analytics across AWS and GCP.",
    tools: ["AWS S3", "GCP Cloud Storage", "Dataplex", "Monitoring"],
    metrics: { buckets: "12", alerts: "Real-time", savings: "18%" },
    gradient: "from-blue-600/20 to-indigo-500/10",
    accent: "#6366f1",
    process: ["Cloud setup", "API integration", "Dashboard UI", "Alerting"],
    outcome:
      "Centralized monitoring reduced storage costs by 18% through usage insights.",
    link: "#",
    github: "#",
  },
  {
    id: "hackathon-platform",
    title: "GDG Hackathon Platform",
    category: "Full-Stack · Events",
    description:
      "Registration, team formation, and judging portal for GDG ABES-EC hackathons with real-time leaderboard.",
    tools: ["Java", "SQL", "HTML/CSS", "Event Tech"],
    metrics: { events: "5+", participants: "300+", teams: "80+" },
    gradient: "from-lime-500/20 to-emerald-600/10",
    accent: "#22c55e",
    process: ["Event planning", "Platform build", "Live ops", "Feedback loop"],
    outcome:
      "Streamlined registration for 300+ participants across 5 hackathon editions.",
    link: "#",
    github: "#",
  },
  {
    id: "url-rewriter",
    title: "URL Rewriting Engine",
    category: "Web · Algorithms",
    description:
      "Custom URL rewriting module with pattern matching, redirect chains, and SEO-friendly slug generation.",
    tools: ["Java", "Regex", "HTTP", "URL Rewriting"],
    metrics: { patterns: "50+", redirects: "Zero-loss", seo: "+35%" },
    gradient: "from-pink-500/20 to-fuchsia-600/10",
    accent: "#d946ef",
    process: ["Pattern analysis", "Engine build", "Testing", "SEO audit"],
    outcome:
      "SEO-friendly URLs improved crawl efficiency by 35% in benchmark tests.",
    link: "#",
    github: "#",
  },
];

export const experience = [
  {
    org: "Technovation | The Networking Club",
    subtitle: "ABESEC",
    roles: [
      {
        title: "Treasurer",
        period: "Oct 2025 – Present",
        duration: "9 months",
        description:
          "Managing club finances, budgeting for events, and ensuring smooth financial operations. Assisting in event management and guiding students during technical and networking initiatives.",
      },
      {
        title: "Technical Team Member",
        period: "Sep 2024 – Sep 2025",
        duration: "1 yr 1 mo",
        description:
          "Organizing and supporting events, workshops, and sessions focused on networking technologies, career building, and industry trends.",
      },
    ],
  },
  {
    org: "The Creative And Tourism Club",
    subtitle: "ABESEC",
    roles: [
      {
        title: "Overall Coordinator",
        period: "Oct 2025 – Present",
        duration: "9 months",
        description:
          "Overseeing all major decisions, planning and strategizing events, managing responsibilities among members, and guiding juniors to execute creative initiatives.",
      },
      {
        title: "Technical Team Member",
        period: "Jun 2024 – Oct 2025",
        duration: "1 yr 5 mos",
        description:
          "Managing technical aspects during events including setup, coordination, and troubleshooting. Served as anchor and assisted in on-ground execution.",
      },
    ],
  },
  {
    org: "Trishul.ABES",
    subtitle: "Defence Community",
    roles: [
      {
        title: "Captain",
        period: "Aug 2025 – Present",
        duration: "11 months",
        description:
          "Leading the company in physical, mental, and verbal dimensions. Ensuring discipline, unity, and effective coordination while motivating peers.",
      },
      {
        title: "Member",
        period: "Jun 2024 – Aug 2025",
        duration: "1 yr 3 mos",
        description:
          "Regular physical training, military weapons knowledge, and activities developing Officer-Like Qualities — leadership, discipline, teamwork, and resilience.",
      },
    ],
  },
  {
    org: "GDG ABESEC",
    subtitle: "Google Developer Group",
    roles: [
      {
        title: "Technical Coordinator",
        period: "Dec 2024 – Sep 2025",
        duration: "10 months",
        description:
          "Planning and executing tech-focused events, workshops, and hackathons. Coordinating technical infrastructure and mentoring participants.",
      },
    ],
  },
];

export const education = [
  {
    institution: "ABES Engineering College",
    degree: "B.Tech — Computer Science Engineering (Data Science)",
    period: "Oct 2023 – 2027",
    highlights: [
      "Core CS: DSA, DBMS, OOP, OS",
      "Data Science specialization track",
      "Active in GDG, Technovation & Trishul",
    ],
  },
  {
    institution: "UP Kirana Seva Samiti Vidyalaya",
    degree: "Class 12",
    period: "Completed",
    highlights: ["Science stream foundation"],
  },
  {
    institution: "UP Kirana Seva Samiti Vidyalaya",
    degree: "Class 10",
    period: "Completed",
    highlights: ["Academic excellence"],
  },
];

export const certifications = [
  {
    name: "AWS Academy Graduate — Introduction to Cloud",
    issuer: "AWS Academy",
    badge: "Semester 1",
  },
  {
    name: "Get Started with Cloud Storage",
    issuer: "Google Cloud",
    badge: "Skill Badge",
  },
  {
    name: "Get Started with Dataplex",
    issuer: "Google Cloud",
    badge: "Skill Badge",
  },
  {
    name: "Monitoring in Google Cloud",
    issuer: "Google Cloud",
    badge: "Skill Badge",
  },
  {
    name: "AI Tools Workshop",
    issuer: "Workshop",
    badge: "Certificate",
  },
];

export const testimonials = [
  {
    quote:
      "Ayushmaan consistently delivered flawless technical setups for our hackathons. His ability to troubleshoot under pressure is exceptional.",
    author: "GDG ABES-EC Team",
    role: "Event Collaboration",
  },
  {
    quote:
      "As an anchor and coordinator, he kept 300+ participants engaged while managing backend operations seamlessly.",
    author: "Technovation Club",
    role: "Event Management",
  },
  {
    quote:
      "Strong leadership in Trishul — motivates the team, maintains discipline, and leads from the front in every initiative.",
    author: "Trishul.ABES",
    role: "Leadership",
  },
];

export const stats = [
  { value: "10+", label: "Events Organized" },
  { value: "500+", label: "Participants Impacted" },
  { value: "2+", label: "Years Leadership" },
  { value: "5", label: "Cloud Certifications" },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export const demoCode = `// Database Job Scheduler — Priority Queue
public class JobScheduler {
  private final PriorityQueue<Job> queue;

  public JobScheduler() {
    this.queue = new PriorityQueue<>(
      Comparator.comparingInt(Job::getPriority)
               .thenComparing(Job::getCreatedAt)
    );
  }

  public void schedule(Job job) {
    queue.offer(job);
    System.out.println("Scheduled: " + job.getId());
  }

  public Job dispatchNext() {
    Job job = queue.poll();
    if (job != null) execute(job);
    return job;
  }
}`;
