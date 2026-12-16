// All site content lives here. Edit this file to update the site.

export const person = {
  name: "Sneha Vasa",
  role: "Backend software engineer",
  intro:
    "I build secure, scalable APIs and microservices in Node.js, TypeScript and Python. Below is a map of the systems I've built, and where they connect.",
  location: "Bensalem, PA",
  status: "U.S. Green Card holder",
  email: "snehavasa.in@gmail.com",
  linkedin: "https://www.linkedin.com/in/snehavasa",
  github: "https://github.com/Snehavasa-0310",
  resume: "/Sneha-Vasa-Resume.pdf",
};

export type LineId = "F" | "E" | "M" | "S" | "H";
export type HubId = "access" | "retrieval" | "approval";
type Point = [x: number, y: number];

export type Stop = {
  name: string;
  note: string;
  at: Point;
  /** Where the label sits relative to the station. Hubs carry their own label. */
  label?: "above" | "below" | "right";
  hub?: HubId;
};

export type Line = {
  id: LineId;
  name: string;
  summary: string;
  /** Section further down the page with the full story. */
  href: string;
  /** Route corners in map units (viewBox 1240 x 560). */
  route: Point[];
  nameAt: Point;
  stops: Stop[];
};

export const lines: Line[] = [
  {
    id: "F",
    name: "FlowDesk",
    summary: "Multi-tenant approvals platform",
    href: "#flowdesk",
    nameAt: [16, 182],
    route: [
      [34, 214],
      [1075, 214],
    ],
    stops: [
      {
        name: "Request in",
        at: [105, 214],
        label: "below",
        note: "A request enters the workflow platform, used by 18 companies.",
      },
      {
        name: "Node.js API",
        at: [300, 214],
        label: "below",
        note: "A REST backend that responds in 280 ms at p95, with 99.5% uptime.",
      },
      {
        name: "Access control",
        at: [530, 214],
        hub: "access",
        note: "Role-based access control decides who can see and act on each request.",
      },
      {
        name: "Tenant isolation",
        at: [665, 214],
        label: "above",
        note: "Each company's data stays separate. An external security review found 0 critical issues.",
      },
      {
        name: "Background jobs",
        at: [805, 214],
        label: "above",
        note: "More than 150K jobs a month, with a 99.5% success rate.",
      },
      {
        name: "Routing and SLAs",
        at: [949, 214],
        label: "above",
        note: "Automated routing, escalations and SLAs cut approval time by 40%.",
      },
      {
        name: "Human approval",
        at: [1075, 214],
        hub: "approval",
        note: "The request reaches its approver already routed, with an SLA attached.",
      },
    ],
  },
  {
    id: "E",
    name: "EvitalRx",
    summary: "National health-ID integrations",
    href: "#evitalrx",
    nameAt: [16, 48],
    route: [
      [34, 80],
      [390, 80],
      [500, 190],
      [560, 190],
      [670, 80],
      [1115, 80],
    ],
    stops: [
      {
        name: "QR check-in",
        at: [105, 80],
        label: "below",
        note: "A QR fast-track flow cut patient registration time by 60%.",
      },
      {
        name: "API gateway",
        at: [222, 80],
        label: "below",
        note: "API gateway integration in front of the healthcare services.",
      },
      {
        name: "Aadhaar OTP",
        at: [340, 80],
        label: "below",
        note: "Patients verify their identity by one-time password, with biometric enrollment supported.",
      },
      {
        name: "Access control",
        at: [530, 190],
        hub: "access",
        note: "JWT authentication for the health-ID workflows.",
      },
      {
        name: "ABHA ID",
        at: [745, 80],
        label: "below",
        note: "The patient's national health account (ABHA) is created.",
      },
      {
        name: "Encrypted exchange",
        at: [920, 80],
        label: "below",
        note: "Health data moves between systems under AES encryption.",
      },
      {
        name: "HIP/HIU network",
        at: [1115, 80],
        label: "below",
        note: "Records pass between the providers that hold them (HIPs) and the users that request them (HIUs).",
      },
    ],
  },
  {
    id: "M",
    name: "MediAssist",
    summary: "Clinical document Q&A",
    href: "#mediassist",
    nameAt: [16, 368],
    route: [
      [34, 400],
      [338, 400],
      [500, 238],
      [560, 238],
      [702, 380],
      [1115, 380],
    ],
    stops: [
      {
        name: "Upload",
        at: [105, 400],
        label: "below",
        note: "Clinics add discharge summaries, lab reports and drug guidelines as PDF or DOCX.",
      },
      {
        name: "Ingestion queue",
        at: [205, 400],
        label: "above",
        note: "Celery and Redis process each file in the background.",
      },
      {
        name: "Chunk and embed",
        at: [314, 400],
        label: "below",
        note: "Semantic chunking, with embeddings stored in pgvector.",
      },
      {
        name: "Access control",
        at: [530, 238],
        hub: "access",
        note: "Per-clinic access rules apply to every retrieval query.",
      },
      {
        name: "Retrieval",
        at: [770, 380],
        hub: "retrieval",
        note: "Hybrid search combines BM25 keyword matching with vectors.",
      },
      {
        name: "Re-rank",
        at: [960, 380],
        label: "below",
        note: "Tuning re-ranking and chunking raised RAGAS faithfulness from 0.71 to 0.89.",
      },
      {
        name: "Cited answer",
        at: [1115, 380],
        label: "below",
        note: "The clinic gets an answer with citations to its source documents.",
      },
    ],
  },
  {
    id: "S",
    name: "AI Support Desk",
    summary: "Agentic ticket assistant",
    href: "#support-desk",
    nameAt: [16, 474],
    route: [
      [34, 506],
      [582, 506],
      [684, 404],
      [830, 404],
      [996, 238],
      [1190, 238],
    ],
    stops: [
      {
        name: "New ticket",
        at: [105, 506],
        label: "below",
        note: "A customer ticket lands in the Django helpdesk.",
      },
      {
        name: "Agent triage",
        at: [340, 506],
        label: "below",
        note: "A LangGraph agent classifies the ticket.",
      },
      {
        name: "Retrieval",
        at: [770, 404],
        hub: "retrieval",
        note: "RAG finds similar resolved tickets and knowledge-base articles.",
      },
      {
        name: "MCP tools",
        at: [912, 322],
        label: "right",
        note: "Ticket lookup, order status and escalation run as tool calls through an MCP server.",
      },
      {
        name: "Human approval",
        at: [1075, 238],
        hub: "approval",
        note: "Nothing customer-facing happens until a person approves it.",
      },
      {
        name: "Reply sent",
        at: [1190, 238],
        label: "above",
        note: "The approved, cited reply goes to the customer.",
      },
    ],
  },
  {
    id: "H",
    name: "Activity Recognition",
    summary: "Motion-sensor classifier",
    href: "#activity-recognition",
    nameAt: [672, 474],
    route: [
      [690, 506],
      [1170, 506],
    ],
    stops: [
      {
        name: "Phone sensors",
        at: [768, 506],
        label: "below",
        note: "Accelerometer and gyroscope data covering 12 activities and transitions.",
      },
      {
        name: "Sliding windows",
        at: [905, 506],
        label: "below",
        note: "Sliding-window preprocessing turns raw signal into training samples.",
      },
      {
        name: "Random Forest",
        at: [1043, 506],
        label: "below",
        note: "The trained model reaches 94% accuracy.",
      },
      {
        name: "Dashboard",
        at: [1170, 506],
        label: "below",
        note: "Predictions are served through Streamlit.",
      },
    ],
  },
];

export const hubs: Record<
  HubId,
  { name: string; x: number; y1: number; y2: number; labelY: number; lines: LineId[] }
> = {
  access: { name: "Access control", x: 530, y1: 190, y2: 238, labelY: 308, lines: ["F", "E", "M"] },
  retrieval: { name: "Retrieval", x: 770, y1: 380, y2: 404, labelY: 440, lines: ["M", "S"] },
  approval: { name: "Human approval", x: 1075, y1: 214, y2: 238, labelY: 274, lines: ["F", "S"] },
};

export const jobs = [
  {
    id: "flowdesk",
    line: "F" as LineId,
    title: "FlowDesk",
    role: "Backend Developer, Scriptics.ai",
    place: "Ahmedabad, India",
    dates: "Jan 2025 – Feb 2026",
    lead: "I designed and built the Node.js REST backend for a multi-tenant workflow platform used by 18 companies.",
    figures: [
      { value: "40%", label: "less time to approve a request" },
      { value: "280 ms", label: "p95 response time, at 99.5% uptime" },
      { value: "15 min", label: "to ship a release, down from 3 hours" },
      { value: "0", label: "critical findings in an external security review" },
    ],
    points: [
      "Requests route and escalate automatically, against SLAs.",
      "Role-based access and tenant isolation keep each customer's data separate.",
      "Over 150K background jobs run each month with a 99.5% success rate.",
      "Automated CI/CD supports weekly releases, and the service scaled to 3x its users.",
    ],
  },
  {
    id: "evitalrx",
    line: "E" as LineId,
    title: "EvitalRx",
    role: "Backend Developer, Evital",
    place: "Ahmedabad, India",
    dates: "Jan 2024 – Dec 2024",
    lead: "I connected a healthcare platform to ABDM, India's national digital health network, across all three integration phases.",
    figures: [
      { value: "60%", label: "less time to register a patient, with QR fast-track" },
      { value: "25%", label: "higher monthly active user engagement" },
      { value: "Phases 1–3", label: "of ABDM delivered, for both HIP and HIU workflows" },
    ],
    points: [
      "Aadhaar OTP verification, biometric enrollment, JWT auth and ABHA health-ID creation.",
      "API gateway integration and AES-encrypted exchange of health data between distributed systems.",
      "Third-party REST APIs in Node.js and Express, serving every Indian state and union territory.",
      "White-label patient app APIs, plus geofencing and order-fulfillment microservices, with a team of 8+ engineers, PMs and QA.",
    ],
  },
];

export const projects = {
  mediassist: {
    line: "M" as LineId,
    title: "MediAssist",
    lead: "Clinics upload discharge summaries, lab reports and drug guidelines, then ask questions in plain language. Every answer cites its sources.",
    points: [
      "Retrieval uses semantic chunking, pgvector embeddings and hybrid BM25 + vector search with re-ranking.",
      "Files are ingested asynchronously on Celery and Redis.",
      "Per-clinic RBAC applies to every retrieval query.",
    ],
    stack: ["Django REST Framework", "LangChain", "pgvector", "Celery", "Redis"],
    chart: {
      title: "Answer faithfulness, before and after tuning chunking and re-ranking",
      bars: [
        { label: "Before", value: 0.71 },
        { label: "After", value: 0.89 },
      ],
      note: "RAGAS score from 0 to 1, on a 100-question set",
    },
  },
  supportDesk: {
    line: "S" as LineId,
    title: "AI Support Desk",
    lead: "A helpdesk where a LangGraph agent classifies each ticket, finds similar resolved ones, and drafts a cited reply. A person approves it before the customer sees anything.",
    points: [
      "Ticket lookup, order status and escalation are tool calls on the Django ORM, served through an MCP server.",
    ],
    stack: ["Django", "LangGraph", "OpenAI / Llama 3", "Channels", "MCP"],
  },
  activity: {
    line: "H" as LineId,
    title: "Human Activity & Transition Recognition",
    lead: "I built a smartphone accelerometer and gyroscope dataset of 12 activities and transitions, then trained a Random Forest that classifies them with 94% accuracy.",
    points: ["Sliding-window preprocessing feeds the model, and a Streamlit dashboard serves it."],
    stack: ["Python", "Scikit-learn", "Streamlit", "Pandas", "NumPy"],
    repo: "https://github.com/Snehavasa-0310/Human--Transition-Activity-Recognition",
  },
};

export const repos = [
  {
    name: "Prior Authorization Copilot",
    text: "Checks clinical notes against payer policies with hybrid retrieval and exact-quote verification. A human reviewer makes every decision. Demo on synthetic data.",
    tech: "Python, FastAPI, RAG",
    url: "https://github.com/Snehavasa-0310/prior-auth-agent-demo",
  },
  {
    name: "AI Canvas and Sign Detection",
    text: "Recognizes hand gestures from a webcam in real time and lets you draw on a virtual canvas.",
    tech: "Python, MediaPipe, OpenCV",
    url: "https://github.com/Snehavasa-0310/Ai-Canvas-Sign-Langauge-Detection-",
  },
  {
    name: "TalentSearch",
    text: "A networking and hiring platform with candidate and recruiter profiles, posts and connection requests.",
    tech: "React, GraphQL, PostgreSQL",
    url: "https://github.com/Snehavasa-0310/Talent_Hunt",
  },
  {
    name: "ID Detection",
    text: "Finds and locates ID cards in real time, trained on a custom dataset.",
    tech: "Python, YOLO",
    url: "https://github.com/Snehavasa-0310/ID-Detection-",
  },
  {
    name: "ROSBridge Teleoperation",
    text: "Drives a robot from a web joystick while capturing its position and yaw.",
    tech: "C++, ROS",
    url: "https://github.com/Snehavasa-0310/ros_bridge",
  },
];

/** `on` marks the systems above where the skill was used. */
export const skills: { group: string; items: { name: string; on?: LineId[] }[] }[] = [
  {
    group: "Backend",
    items: [
      { name: "Node.js", on: ["F", "E"] },
      { name: "Express.js", on: ["E"] },
      { name: "Django", on: ["M", "S"] },
      { name: "REST APIs", on: ["F", "E", "M"] },
      { name: "Microservices", on: ["E"] },
      { name: "API Gateway", on: ["E"] },
      { name: "Webhooks" },
    ],
  },
  {
    group: "Languages",
    items: [
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "Python", on: ["M", "S", "H"] },
      { name: "SQL" },
      { name: "Java" },
      { name: "C++" },
    ],
  },
  {
    group: "Databases and cloud",
    items: [
      { name: "PostgreSQL", on: ["M"] },
      { name: "SQL Server" },
      { name: "MongoDB" },
      { name: "AWS (EC2, S3)" },
      { name: "CI/CD", on: ["F"] },
      { name: "Git" },
    ],
  },
  {
    group: "AI, ML and data",
    items: [
      { name: "LLMs", on: ["M", "S"] },
      { name: "RAG", on: ["M", "S"] },
      { name: "Pandas", on: ["H"] },
      { name: "PySpark" },
      { name: "OpenCV" },
      { name: "YOLO" },
    ],
  },
  {
    group: "Frontend",
    items: [{ name: "React" }, { name: "HTML5" }, { name: "CSS3" }, { name: "Bootstrap" }],
  },
  {
    group: "Practices and analytics",
    items: [
      { name: "Agile/Scrum", on: ["E"] },
      { name: "SDLC" },
      { name: "System Design" },
      { name: "Power BI" },
      { name: "Tableau" },
    ],
  },
];

export const education = [
  {
    degree: "M.Tech, Software Systems",
    school: "DA-IICT, Gandhinagar",
    dates: "Jun 2022 – May 2024",
    gpa: "7.79",
    note: "Graduate Teaching Assistant for Computational Finance and Software Engineering. Mentored 5 teams.",
  },
  {
    degree: "B.Tech, Computer Engineering",
    school: "Charusat University, Nadiad",
    dates: "Jun 2019 – May 2022",
    gpa: "8.67",
  },
  {
    degree: "Diploma, Computer Engineering",
    school: "Atmiya University, Rajkot",
    dates: "Jun 2016 – May 2019",
    gpa: "9.50",
  },
];
