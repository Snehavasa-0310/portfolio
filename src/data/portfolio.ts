// All site content lives here. Edit this file to update the site.

export const person = {
  name: "Sneha Vasa",
  role: "Backend software engineer",
  intro:
    "I build secure, scalable APIs and microservices in Node.js, TypeScript and Python. Pick a project below to see how it works in four pictures.",
  location: "Bensalem, PA",
  status: "U.S. Green Card holder",
  email: "snehavasa.in@gmail.com",
  linkedin: "https://www.linkedin.com/in/snehavasa",
  github: "https://github.com/Snehavasa-0310",
  resume: "/Sneha-Vasa-Resume.pdf",
};

export type LineId = "F" | "E" | "M" | "S" | "H";

/** One illustrated step. Pictures live in src/components/scenes.tsx, in the same order. */
export type Step = { title: string; text: string };

export type Line = {
  id: LineId;
  name: string;
  summary: string;
  /** Section further down the page with the full story. */
  href: string;
  /** The whole project in one sentence. */
  headline: string;
  steps: [Step, Step, Step, Step];
};

export const lines: Line[] = [
  {
    id: "F",
    name: "FlowDesk",
    summary: "Approvals platform",
    href: "#flowdesk",
    headline: "FlowDesk gets company requests approved 40% faster.",
    steps: [
      { title: "A request comes in", text: "18 companies send requests through one platform." },
      { title: "Access is checked", text: "Each company sees only its own data." },
      {
        title: "It finds the approver",
        text: "Routed automatically, and escalated if it runs late.",
      },
      { title: "Approved", text: "On a service with 99.5% uptime and 280 ms responses." },
    ],
  },
  {
    id: "E",
    name: "EvitalRx",
    summary: "Digital health IDs",
    href: "#evitalrx",
    headline: "EvitalRx registers patients for a digital health ID in 60% less time.",
    steps: [
      { title: "Patient scans a QR", text: "A fast-track flow starts the registration." },
      {
        title: "Identity is verified",
        text: "By Aadhaar one-time password, with biometric enrollment.",
      },
      { title: "Health ID is created", text: "An ABHA account on India's digital health network." },
      { title: "Records move safely", text: "AES-encrypted between health systems." },
    ],
  },
  {
    id: "M",
    name: "MediAssist",
    summary: "Clinical document Q&A",
    href: "#mediassist",
    headline: "MediAssist answers clinical questions and shows its sources.",
    steps: [
      {
        title: "Clinics upload files",
        text: "Lab reports, discharge summaries and drug guidelines.",
      },
      { title: "AI indexes them", text: "Split into chunks and stored as searchable vectors." },
      {
        title: "Search finds the proof",
        text: "By keyword and by meaning, within that clinic only.",
      },
      { title: "Answer with sources", text: "Faithfulness score raised from 0.71 to 0.89." },
    ],
  },
  {
    id: "S",
    name: "AI Support Desk",
    summary: "Ticket assistant",
    href: "#support-desk",
    headline: "AI Support Desk drafts the reply, and a person approves it.",
    steps: [
      { title: "A ticket arrives", text: "A customer asks for help." },
      {
        title: "The agent looks it up",
        text: "It checks similar tickets, articles and order status.",
      },
      { title: "A person approves", text: "Nothing reaches the customer without a human yes." },
      { title: "The reply goes out", text: "With its sources cited." },
    ],
  },
  {
    id: "H",
    name: "Activity Recognition",
    summary: "Motion classifier",
    href: "#activity-recognition",
    headline: "Activity Recognition tells how someone is moving from their phone.",
    steps: [
      { title: "A phone senses motion", text: "Using its accelerometer and gyroscope." },
      { title: "The signal is sliced", text: "A sliding window cuts it into samples." },
      { title: "The model votes", text: "A Random Forest combines many decision trees." },
      { title: "Movement is named", text: "94% accuracy on 12 activities and transitions." },
    ],
  },
];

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
