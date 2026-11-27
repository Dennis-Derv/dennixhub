export interface CourseModule {
  title: string;
  desc: string;
}

export interface SyllabusDetail {
  badge: string;
  badgeClass: string;
  duration: string;
  desc: string;
  outcomes: string[];
  modules: CourseModule[];
  prereq: string;
  tools: string;
}

export interface Course {
  id: string;
  title: string;
  category: "software" | "cybersecurity" | "data" | "office" | "professional";
  categoryLabel: string;
  badgeColorClass: string;
  duration: string;
  description: string;
  image: string;
  tags: string[];
}

export const COURSES: Course[] = [
  {
    id: "web-dev",
    title: "Website Development",
    category: "software",
    categoryLabel: "SOFTWARE DEVELOPMENT",
    badgeColorClass: "bg-secondary-container/20 text-secondary",
    duration: "16 Weeks • Studio Labs",
    description: "Master modern responsive web architecture, frontend interfaces, server-side APIs, and real-world database integrations.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAasHiEjzs_qdEAC4iY_scJGpVz9lK5quowyMu-q68yNaJD0IswTBiLQ5QDhwEBbXD7KLClBYJGDqx5JhgsFYWhIviADd8J_3T9NhDy-DXx98b30vqA55saH4nR0e_sSEi338aRKLLIaJkWjLAu7OWPsDXEkgEK44BbXYhGgY54do3COHoW0y7HDQgI1CVvQaqsXZ8A6dF4cXmpfPKYKoM5SaIrPkGqq-LmEVqSCUo",
    tags: ["React", "Node.js", "TypeScript", "PostgreSQL"],
  },
  {
    id: "mobile-dev",
    title: "Mobile App Development",
    category: "software",
    categoryLabel: "SOFTWARE DEVELOPMENT",
    badgeColorClass: "bg-secondary-container/20 text-secondary",
    duration: "14 Weeks • Studio Labs",
    description: "Design and build cross-platform iOS and Android applications with state management, cloud sync, and offline persistence.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    tags: ["Flutter", "React Native", "Firebase", "REST APIs"],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Fundamentals",
    category: "cybersecurity",
    categoryLabel: "CYBERSECURITY",
    badgeColorClass: "bg-primary/20 text-primary",
    duration: "12 Weeks • Practical Hands-on",
    description: "Understand core network defense, perform packet inspection, detect system vulnerabilities, and implement basic incident responses.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkVqy19q_WIdGX2gnO5MCII1wqXqXpWaYLM5f3RaQrTptlWnCgzIl-YtDT3z3zA6nYE3HxLVRuZbLEtcdu_BnC5UpyHLxVtu-dt41Y7U3g9WGdXWHTlQ8L2NaNuwOIbJtN9ybuZH1gFgMGtUstNFzvqPMwc_BUySDInoSVKYikHD__cIUUFkLbMl4-TmrbVG1zTH84p_-dP_8gxCjB-5V81Z5oKbVm8sHHJq6DxSA",
    tags: ["Kali Linux", "Wireshark", "Nmap", "Firewalls"],
  },
  {
    id: "data-analytics",
    title: "Data Analysis & Business Intelligence",
    category: "data",
    categoryLabel: "DATA & ANALYTICS",
    badgeColorClass: "bg-tertiary/20 text-tertiary",
    duration: "10 Weeks • Studio Labs",
    description: "Clean messy business datasets, execute SQL queries, build dynamic dashboards, and translate numbers into clear operational insights.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    tags: ["Python", "PowerBI", "Advanced Excel", "SQL"],
  },
  {
    id: "word-mastery",
    title: "Microsoft Word Mastery",
    category: "office",
    categoryLabel: "OFFICE PRODUCTIVITY",
    badgeColorClass: "bg-secondary-fixed/20 text-secondary-fixed",
    duration: "4 Weeks • Practical Hands-on",
    description: "Master executive corporate report formatting, automated tables of contents, standardized templates, collaborative reviews, and mail merges.",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
    tags: ["Document Formatting", "Templates", "Mail Merge", "Executive Reports"],
  },
  {
    id: "excel-modeling",
    title: "Microsoft Excel & Data Modeling",
    category: "office",
    categoryLabel: "OFFICE PRODUCTIVITY",
    badgeColorClass: "bg-secondary-fixed/20 text-secondary-fixed",
    duration: "6 Weeks • Studio Labs",
    description: "Harness advanced formulas, XLOOKUP, dynamic PivotTables, Power Query transformations, and interactive financial dashboard models.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    tags: ["Formulas", "Pivot Tables", "Dashboards", "Power Query"],
  },
  {
    id: "pitch-deck",
    title: "PowerPoint & Pitch Deck Design",
    category: "office",
    categoryLabel: "OFFICE PRODUCTIVITY",
    badgeColorClass: "bg-secondary-fixed/20 text-secondary-fixed",
    duration: "4 Weeks • Practical Hands-on",
    description: "Craft compelling investor pitch decks, executive slide decks, purposeful animations, and visual storytelling architectures.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgzReqKfdsaQD5Dp9zagmwyxBOkW_svN2a8KNQDRH8GDIvVJIcKfiKx3mtCYr1X9XTCccaIN97U7NzSvafu4hF376_FU7TCyQv4S13Gdd2peuWSusk1Nf3ku76aTck6hzIHqD63TIufhREPQXffYBNQqBrptTziyJ3wXy6KFbgbuOG4NWhw6vIK0opXZjB6gWbHpW6r9vOk8MtkRprUyBwJKwci-hIKymqvbW4xUM",
    tags: ["Slide Hierarchy", "Visual Storytelling", "Animations", "Pitch Decks"],
  },
  {
    id: "digital-literacy",
    title: "Computer Basics & Digital Literacy",
    category: "office",
    categoryLabel: "OFFICE PRODUCTIVITY",
    badgeColorClass: "bg-secondary-fixed/20 text-secondary-fixed",
    duration: "4 Weeks • Fundamentals",
    description: "Build ironclad workplace computer proficiency: operating system management, directory organization, cloud tools, and internet security.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBb96cdTPjL7WindVDtEUda9EeUPBMdnlGZFR6-jLrFH27nl5utbgsFyr4dddmBWa59PVwaST1h5ZfgLZdW87tysPnwJcP9y8-VfaFyXxPuZVironP_Y5BINbXrIJIKNCotLZrHyhJecnbSQkhh3reGHTwnmvIj55FIaA8AcPHqT4kmyfrU0wa2KODKypnSNwcLnFuPOLM6Q850dAoyFsZv20VL_3p0GS0xS3FFx20",
    tags: ["OS Essentials", "File Mgmt", "Internet Security", "Cloud Storage"],
  },
  {
    id: "project-management",
    title: "Project Management & Agile",
    category: "professional",
    categoryLabel: "PROFESSIONAL SKILLS",
    badgeColorClass: "bg-primary-fixed/20 text-primary-fixed",
    duration: "8 Weeks • Practical Hands-on",
    description: "Learn hands-on project coordination, sprint planning, risk triage, team stakeholder communication, and modern delivery workflows.",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
    tags: ["JIRA", "Agile & Scrum", "Kanban", "Stakeholder Comms"],
  },
];

export const SYLLABUS_DATA: Record<string, SyllabusDetail> = {
  "Website Development": {
    badge: "SOFTWARE DEVELOPMENT",
    badgeClass: "bg-secondary-container/20 text-secondary",
    duration: "16 Weeks • Studio Labs / Hybrid",
    desc: "An intensive immersion into full-stack modern engineering. Learn to architect scalable responsive client-side applications, build secure backend REST/GraphQL microservices, and deploy multi-tier cloud architectures.",
    outcomes: [
      "Engineer production React & Next.js user interfaces with state management",
      "Architect robust Node.js / Express microservice APIs & authentication",
      "Model relational databases with PostgreSQL, Prisma ORM, and Redis caches",
      "Set up CI/CD pipelines, Docker containers, and Cloudflare/Vercel edge hosting",
    ],
    modules: [
      {
        title: "Module 1: Modern Frontend Architecture (Weeks 1-4)",
        desc: "Semantic HTML5, advanced modern CSS/Tailwind, ES6+ JavaScript, DOM architecture, and accessible UX.",
      },
      {
        title: "Module 2: React Ecosystem & State Engineering (Weeks 5-8)",
        desc: "React hooks, component lifecycles, routing, global store management (Zustand/Redux), and TypeScript typing.",
      },
      {
        title: "Module 3: Server-side APIs & Database Systems (Weeks 9-12)",
        desc: "Node.js runtime, RESTful principles, PostgreSQL database migrations, JWT authentication, and secure headers.",
      },
      {
        title: "Module 4: Enterprise Capstone & Production Ship (Weeks 13-16)",
        desc: "End-to-end full-stack SaaS build, automated unit tests, staging pipelines, and final client project defense.",
      },
    ],
    prereq: "Fundamental computer literacy, basic logical problem solving. No prior code experience required.",
    tools: "VS Code, Git, GitHub, Node.js, PostgreSQL, Postman, Docker, Vercel",
  },
  "Mobile App Development": {
    badge: "SOFTWARE DEVELOPMENT",
    badgeClass: "bg-secondary-container/20 text-secondary",
    duration: "14 Weeks • Studio Labs / Hybrid",
    desc: "Master multi-platform mobile application development for iOS and Android. Build fluid native animations, offline sync engines, biometric security, and scalable cloud database synchronizations.",
    outcomes: [
      "Develop native-feel cross-platform apps using Flutter & Dart / React Native",
      "Implement secure local storage with offline caching and SQLite/Hive",
      "Connect real-time notifications, geolocation, device biometrics, and cameras",
      "Package and deploy production builds to Google Play Store and Apple App Store",
    ],
    modules: [
      {
        title: "Module 1: Mobile Design & Framework Core (Weeks 1-4)",
        desc: "Flutter & Dart fundamentals, component widgets, reactive state, and cross-platform UI styling.",
      },
      {
        title: "Module 2: Advanced State & Native Device APIs (Weeks 5-8)",
        desc: "Bloc/Provider state architecture, camera, GPS hardware access, push notifications, and local storage.",
      },
      {
        title: "Module 3: Cloud Backends & Realtime Sync (Weeks 9-11)",
        desc: "Firebase Firestore, Supabase auth, REST endpoints integration, offline-first synchronization.",
      },
      {
        title: "Module 4: Production App Release & Store Approval (Weeks 12-14)",
        desc: "Performance profiling, code signing, TestFlight distribution, and App Store submission protocol.",
      },
    ],
    prereq: "Basic programming concepts and access to a modern computer (Mac or Windows).",
    tools: "Flutter SDK, Android Studio, Xcode, VS Code, Firebase, Git",
  },
  "Cybersecurity Fundamentals": {
    badge: "CYBERSECURITY",
    badgeClass: "bg-primary/20 text-primary",
    duration: "12 Weeks • Practical Hands-on",
    desc: "Hands-on defensive cybersecurity and threat intelligence. Master foundational network defense, security operations (SOC), packet analysis, vulnerability management, and incident response.",
    outcomes: [
      "Perform deep packet inspection and network triage using Wireshark and tcpdump",
      "Configure enterprise firewalls, IDS/IPS rules, and secure subnet segmentation",
      "Conduct vulnerability scanning and security audits with Nmap and OpenVAS",
      "Execute defensive incident response playbooks and forensic artifact reviews",
    ],
    modules: [
      {
        title: "Module 1: Network Protocols & Security Architecture (Weeks 1-3)",
        desc: "OSI stack deep-dive, TCP/IP handshake, DNS/DHCP threats, port analysis, and packet sniffing.",
      },
      {
        title: "Module 2: Offensive Reconnaissance & Threat Vectors (Weeks 4-6)",
        desc: "Recon methodology, CVE vulnerability research, malware categorization, and web attack vectors (OWASP Top 10).",
      },
      {
        title: "Module 3: Defensive Hardening & Perimeter Control (Weeks 7-9)",
        desc: "Linux & Windows OS hardening, iptables/firewall rules, SIEM log analysis, and intrusion detection.",
      },
      {
        title: "Module 4: SOC Operations & Capstone Incident Triage (Weeks 10-12)",
        desc: "Live attack-defense sandboxes, incident handling reports, security policy creation, and certification prep.",
      },
    ],
    prereq: "General tech literacy and basic understanding of computer hardware/networks.",
    tools: "Kali Linux, Wireshark, Nmap, Burp Suite Community, pfSense, Snort",
  },
  "Data Analysis & Business Intelligence": {
    badge: "DATA & ANALYTICS",
    badgeClass: "bg-tertiary/20 text-tertiary",
    duration: "10 Weeks • Studio Labs / Hybrid",
    desc: "Transform disorganized business datasets into executive decision dashboards. Master data manipulation, relational database querying with SQL, statistical modeling in Python, and PowerBI visualization.",
    outcomes: [
      "Wrangle, clean, and transform messy unstructured business datasets",
      "Author complex SQL multi-table joins, subqueries, and window functions",
      "Build automated interactive executive dashboards and KPI scorecards in PowerBI",
      "Deliver actionable data storytelling presentations to executive stakeholders",
    ],
    modules: [
      {
        title: "Module 1: Advanced Business Excel & Data Wrangling (Weeks 1-2)",
        desc: "Power Query, dynamic array formulas, PivotTable data models, and statistical summary routines.",
      },
      {
        title: "Module 2: SQL for Analytics & Data Modeling (Weeks 3-5)",
        desc: "Relational database schema design, indexing, aggregations, window analytical functions, and CTEs.",
      },
      {
        title: "Module 3: Python for Exploratory Data Analysis (Weeks 6-7)",
        desc: "Pandas, NumPy, Seaborn, exploratory data analysis, and missing data imputation routines.",
      },
      {
        title: "Module 4: PowerBI Dashboards & Executive Storytelling (Weeks 8-10)",
        desc: "DAX calculations, interactive visuals, scheduled data refreshes, and portfolio capstone defense.",
      },
    ],
    prereq: "Basic familiarity with spreadsheets and arithmetic logic.",
    tools: "PowerBI Desktop, PostgreSQL, Python (Jupyter Notebooks), Excel, Git",
  },
  "Microsoft Word Mastery": {
    badge: "OFFICE PRODUCTIVITY",
    badgeClass: "bg-secondary-fixed/20 text-secondary-fixed",
    duration: "4 Weeks • Practical Hands-on",
    desc: "Master executive document layout, standardized corporate templates, automated referencing, collaborative document workflows, and enterprise mail merges with zero formatting flaws.",
    outcomes: [
      "Design professional corporate reports with precise typographical hierarchy",
      "Automate dynamic Tables of Contents, cross-references, footnotes, and bibliographies",
      "Build standardized reusable company letterheads, proposals, and contracts",
      "Execute mass personalized mailings and certificates using automated Mail Merge",
    ],
    modules: [
      {
        title: "Module 1: Document Architecture & Typography (Week 1)",
        desc: "Custom styles, margin grids, sections, headers/footers, and layout standardization.",
      },
      {
        title: "Module 2: Advanced Tables & Data Presentations (Week 2)",
        desc: "Complex tables, formula cells, visual breakouts, callout boxes, and graphics integration.",
      },
      {
        title: "Module 3: Long-form Documents & Automation (Week 3)",
        desc: "Automated TOCs, index creation, tracking changes, multi-author comments, and form controls.",
      },
      {
        title: "Module 4: Mail Merge & Professional Report Capstone (Week 4)",
        desc: "Excel data source linkage, recipient filters, batch email delivery, and final project.",
      },
    ],
    prereq: "Familiarity with standard computer operation and typing.",
    tools: "Microsoft Word (Office 365 or 2019+), Adobe Acrobat PDF Tools",
  },
  "Microsoft Excel & Data Modeling": {
    badge: "OFFICE PRODUCTIVITY",
    badgeClass: "bg-secondary-fixed/20 text-secondary-fixed",
    duration: "6 Weeks • Studio Labs",
    desc: "From basic formulas to dynamic financial models and interactive dashboards. Master modern lookups, Power Query ETL pipelines, PivotTables, and decision analysis models.",
    outcomes: [
      "Construct complex formulas utilizing XLOOKUP, INDEX/MATCH, and dynamic arrays",
      "Automate repetitive daily data transformation tasks with Power Query",
      "Build dynamic management KPI dashboards with slicers and interactive charts",
      "Perform financial scenario analysis, goal seeking, and sensitivity tables",
    ],
    modules: [
      {
        title: "Module 1: Advanced Formula Systems (Weeks 1-2)",
        desc: "Nested logic, error handling, text parsing, XLOOKUP, FILTER, UNIQUE, and array calculations.",
      },
      {
        title: "Module 2: Data Cleaning & Power Query Automation (Weeks 3-4)",
        desc: "Connecting to multiple data sheets, unpivoting data, mergers, conditional columns, and refresh workflows.",
      },
      {
        title: "Module 3: PivotTables & Interactive Dashboards (Week 5)",
        desc: "Pivot reporting, calculated fields, timeline slicers, visual formatting, and executive summary design.",
      },
      {
        title: "Module 4: Business Modeling & Capstone Dashboard (Week 6)",
        desc: "Financial forecasting models, what-if analysis, validation rules, and comprehensive final presentation.",
      },
    ],
    prereq: "Basic spreadsheet familiarity.",
    tools: "Microsoft Excel (Office 365 or 2021) with Power Query enabled",
  },
  "PowerPoint & Pitch Deck Design": {
    badge: "OFFICE PRODUCTIVITY",
    badgeClass: "bg-secondary-fixed/20 text-secondary-fixed",
    duration: "4 Weeks • Practical Hands-on",
    desc: "Craft high-converting investor pitch decks, boardroom presentations, and executive slide architecture with modern design principles and purposeful motion.",
    outcomes: [
      "Structure persuasive visual narratives that captivate executive audiences",
      "Master master slide templates, color palettes, and custom typography schemes",
      "Transform dense data tables into clean, punchy infographics and visual charts",
      "Apply sophisticated Morph transitions and purposeful animations without clutter",
    ],
    modules: [
      {
        title: "Module 1: Storytelling Hierarchy & Slide Theory (Week 1)",
        desc: "The pitch structure, cognitive load principles, slide aspect ratios, and visual pacing.",
      },
      {
        title: "Module 2: Custom Master Templates & Brand Toolkits (Week 2)",
        desc: "Master slide layouts, custom fonts, vector iconography, and reusable layout grids.",
      },
      {
        title: "Module 3: Data Visualization & Morph Magic (Week 3)",
        desc: "Presenting numbers visually, timeline designs, process maps, and smooth Morph transitions.",
      },
      {
        title: "Module 4: Investor Pitch Capstone & Delivery Practice (Week 4)",
        desc: "10-slide startup pitch creation, presenter mode mastery, video export, and live deck presentation.",
      },
    ],
    prereq: "Basic computer familiarity.",
    tools: "Microsoft PowerPoint (Office 365), Unsplash, Flaticon assets",
  },
  "Computer Basics & Digital Literacy": {
    badge: "OFFICE PRODUCTIVITY",
    badgeClass: "bg-secondary-fixed/20 text-secondary-fixed",
    duration: "4 Weeks • Fundamentals",
    desc: "Build rock-solid computer proficiency for the modern workplace. Learn operating systems navigation, secure directory organization, cloud tools, email etiquette, and cyber safety.",
    outcomes: [
      "Navigate Windows and macOS operating systems with confidence and speed",
      "Master file systems, cloud storage (Google Drive/OneDrive), and file sharing",
      "Utilize email clients professionally with attachments, rules, and calendars",
      "Recognize phishing scams, malware risks, and practice safe password management",
    ],
    modules: [
      {
        title: "Module 1: Hardware, OS & Navigation (Week 1)",
        desc: "Hardware components, system settings, desktop personalization, task manager, and key shortcuts.",
      },
      {
        title: "Module 2: File Management & Cloud Ecosystems (Week 2)",
        desc: "Directory hierarchies, backup strategies, Google Drive, OneDrive sync, and compression.",
      },
      {
        title: "Module 3: Workplace Internet & Digital Communications (Week 3)",
        desc: "Search engine power tips, professional email etiquette, video conferencing (Zoom/Teams), and calendar booking.",
      },
      {
        title: "Module 4: Cyber Safety & Office Productivity Essentials (Week 4)",
        desc: "Password vaults, phishing defense, software updates, basic troubleshooting, and graduation assessment.",
      },
    ],
    prereq: "No prior experience needed. Open to all beginners.",
    tools: "Modern PC/Laptop with Windows or macOS, Web Browser, Google Workspace",
  },
  "Project Management & Agile": {
    badge: "PROFESSIONAL SKILLS",
    badgeClass: "bg-primary-fixed/20 text-primary-fixed",
    duration: "8 Weeks • Practical Hands-on",
    desc: "Learn modern delivery workflows, sprint planning, risk triage, team stakeholder communication, and Agile/Scrum methodologies used by high-performance engineering teams.",
    outcomes: [
      "Lead Agile ceremonies: daily standups, sprint planning, retrospectives, and backlog grooming",
      "Configure and manage team project boards in Atlassian JIRA and Trello",
      "Map project scopes, resource estimates, Gantt charts, and dependency paths",
      "Manage stakeholder expectations, scope creeps, and deliver structured status reports",
    ],
    modules: [
      {
        title: "Module 1: Project Foundations & Methodologies (Weeks 1-2)",
        desc: "Waterfall vs. Agile vs. Hybrid, project charter creation, and defining measurable scope/KPIs.",
      },
      {
        title: "Module 2: Scrum Framework & Sprint Execution (Weeks 3-4)",
        desc: "Scrum roles, user stories, acceptance criteria, story point estimation, and velocity tracking.",
      },
      {
        title: "Module 3: JIRA Tooling & Kanban Flow (Weeks 5-6)",
        desc: "JIRA project setup, workflow customization, swimlanes, burndown charts, and release tracking.",
      },
      {
        title: "Module 4: Risk Management & Capstone Delivery (Weeks 7-8)",
        desc: "Risk logs, stakeholder communications matrix, real-world case project defense, and certification readiness.",
      },
    ],
    prereq: "Basic professional workplace experience or interest in tech project coordination.",
    tools: "Atlassian JIRA, Trello, Slack, Google Docs / Sheets, Miro Board",
  },
};
