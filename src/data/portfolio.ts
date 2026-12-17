// All site content lives here. Edit this file to update the site.

export const person = {
  name: "Sneha Vasa",
  role: "Backend software engineer",
  headline: "I build systems people can rely on.",
  summary:
    "I'm a backend engineer with more than 2 years of experience in secure, scalable APIs. I built the backend of a workflow platform used by 18 companies, connected healthcare software to India's national health network, and create AI tools that show their sources.",
  location: "Bensalem, PA",
  status: "U.S. Green Card holder",
  email: "snehavasa.in@gmail.com",
  linkedin: "https://www.linkedin.com/in/snehavasa",
  github: "https://github.com/Snehavasa-0310",
  resume: "/Sneha-Vasa-Resume.pdf",
};

export type LineId = "F" | "E" | "M" | "S" | "H";

/** The things a recruiter looks for first. */
export const facts = [
  { label: "Experience", value: "2+ years in backend engineering" },
  { label: "Main skills", value: "Node.js, TypeScript, Python, PostgreSQL, AWS" },
  { label: "Education", value: "M.Tech in Software Systems" },
  { label: "Location", value: person.location },
  { label: "Work authorization", value: `${person.status}, no visa sponsorship needed` },
];

/** The opening project cards: name, what it is, what was done, and one result. */
export const highlights: {
  line: LineId;
  href: string;
  name: string;
  kind: string;
  text: string;
  tech: string;
  figure: string;
  label: string;
  /** Which step picture to show, counted from 0. */
  picture: number;
}[] = [
  {
    line: "F",
    href: "#flowdesk",
    name: "FlowDesk",
    kind: "Approval workflow system",
    text: "I built the backend that sends each work request to the right approver, at 18 companies.",
    tech: "Node.js",
    figure: "40%",
    label: "faster approvals",
    picture: 4,
  },
  {
    line: "E",
    href: "#evitalrx",
    name: "EvitalRx",
    kind: "Digital health ID integration",
    text: "I connected a healthcare platform to India's national health network, with patient data encrypted.",
    tech: "Node.js, Express.js",
    figure: "60%",
    label: "less time to register a patient",
    picture: 3,
  },
  {
    line: "M",
    href: "#mediassist",
    name: "MediAssist",
    kind: "AI assistant for clinics",
    text: "I built an assistant that answers questions from medical files and cites its sources.",
    tech: "Django, LangChain, pgvector",
    figure: "0.89",
    label: "out of 1 for staying true to the source, up from 0.71",
    picture: 5,
  },
  {
    line: "S",
    href: "#support-desk",
    name: "AI Support Desk",
    kind: "AI agent for customer support",
    text: "I built a helpdesk where AI sorts each ticket, finds similar solved ones and drafts a reply.",
    tech: "Django, LangGraph, MCP",
    figure: "Every",
    label: "reply is approved by a person before the customer sees it",
    picture: 4,
  },
];

/** One step of a flow. Its picture lives in src/components/pictures.tsx, in the same order. */
export type Step = {
  title: string;
  text: string;
  /** One or two words on the arrow that leads to the next step. */
  then?: string;
};

/**
 * The project flows are for visitors with no technical background, so keep them in
 * everyday words. Technical detail belongs in `jobs` and `projects` below.
 */
export type Line = {
  id: LineId;
  name: string;
  /** Section further down the page with the technical story. */
  href: string;
  /** The whole project in one sentence. */
  headline: string;
  /** A familiar comparison. Completes the sentence "Think of it like ..." */
  like: string;
  steps: [Step, Step, Step, Step, Step, Step];
};

export const lines: Line[] = [
  {
    id: "F",
    name: "FlowDesk",
    href: "#flowdesk",
    headline: "FlowDesk helps companies approve requests 40% faster.",
    like: "asking your manager for something, without having to chase them for an answer.",
    steps: [
      {
        title: "Someone asks",
        text: "A person fills in a short request and sends it.",
        then: "sent in",
      },
      {
        title: "Access is checked",
        text: "The system confirms what each person may do. Companies can't see each other's data.",
        then: "allowed",
      },
      {
        title: "It finds the approver",
        text: "Set rules pick the right person, so nobody has to work out who to ask.",
        then: "assigned",
      },
      {
        title: "A clock starts",
        text: "Every request has a time limit. If it runs out, the request moves up to someone else.",
        then: "on time",
      },
      {
        title: "The approver decides",
        text: "They look at the request, then approve or decline it.",
        then: "approved",
      },
      {
        title: "The rest is automatic",
        text: "The system finishes the job. It runs over 150,000 background tasks a month.",
      },
    ],
  },
  {
    id: "E",
    name: "EvitalRx",
    href: "#evitalrx",
    headline: "EvitalRx signs patients up for a health ID in 60% less time.",
    like: "one membership card for all your health records.",
    steps: [
      {
        title: "Scan a code",
        text: "Registration starts with a QR code, which makes it much faster.",
        then: "started",
      },
      {
        title: "Enter a one-time code",
        text: "A short code confirms the patient against Aadhaar, India's national ID.",
        then: "matched",
      },
      {
        title: "Add a biometric",
        text: "A biometric scan ties the account to the right person.",
        then: "verified",
      },
      {
        title: "Get a health ID",
        text: "The patient receives one digital ID, called ABHA, for their health records.",
        then: "ready",
      },
      {
        title: "Records are locked",
        text: "Health data is scrambled before it leaves, so outsiders can't read it.",
        then: "sent",
      },
      {
        title: "Care teams can share",
        text: "Hospitals and health apps exchange records across the national network.",
      },
    ],
  },
  {
    id: "M",
    name: "MediAssist",
    href: "#mediassist",
    headline: "MediAssist answers questions about medical files and shows where it looked.",
    like: "a librarian who has read every file and can point to the exact page.",
    steps: [
      {
        title: "Add the files",
        text: "A clinic uploads lab reports, discharge summaries and drug guidelines.",
        then: "uploaded",
      },
      {
        title: "Files are read",
        text: "Each one is processed in the background, so nobody has to sit and wait.",
        then: "read",
      },
      {
        title: "Text is organized",
        text: "Long documents are cut into short passages and grouped by meaning.",
        then: "ready",
      },
      {
        title: "Someone asks",
        text: "They type a question the way they would ask a colleague.",
        then: "searched",
      },
      {
        title: "Best passages rise",
        text: "It matches words and meaning, then ranks the results. Only that clinic's files are used.",
        then: "written up",
      },
      {
        title: "Answer with sources",
        text: "Every answer lists the documents it came from, so it can be checked.",
      },
    ],
  },
  {
    id: "S",
    name: "AI Support Desk",
    href: "#support-desk",
    headline: "AI Support Desk writes the reply, and a person checks it.",
    like: "an assistant who drafts your emails but never sends one without asking.",
    steps: [
      {
        title: "A customer asks",
        text: "Their question arrives at the help desk as a ticket.",
        then: "received",
      },
      {
        title: "The ticket is sorted",
        text: "The assistant works out what kind of problem it is.",
        then: "sorted",
      },
      {
        title: "It studies past answers",
        text: "It finds similar solved tickets and helpful articles.",
        then: "found",
      },
      {
        title: "It checks the order",
        text: "It looks up the order status, and can pass the ticket to a person if needed.",
        then: "drafted",
      },
      {
        title: "A person approves",
        text: "Someone reads the draft first. Nothing is sent without their yes.",
        then: "approved",
      },
      {
        title: "The customer gets a reply",
        text: "The answer is clear, checked, and says where it came from.",
      },
    ],
  },
  {
    id: "H",
    name: "Activity Recognition",
    href: "#activity-recognition",
    headline: "Activity Recognition can tell how you're moving from your phone.",
    like: "a fitness tracker that knows what you're doing, not only how much you move.",
    steps: [
      {
        title: "Your phone feels it",
        text: "Two built-in sensors notice every shake and turn.",
        then: "recorded",
      },
      {
        title: "Movement becomes lines",
        text: "Each direction of movement is drawn as a wave over time.",
        then: "sliced",
      },
      {
        title: "Waves are cut up",
        text: "A window slides along and takes one short piece at a time.",
        then: "measured",
      },
      {
        title: "Each piece is described",
        text: "A few numbers sum up how strong and how fast the movement was.",
        then: "compared",
      },
      {
        title: "The computer votes",
        text: "Many small decision trees each make a guess, and the top guess wins.",
        then: "counted",
      },
      {
        title: "Movement gets a name",
        text: "It is right 94% of the time, across 12 activities and changes between them.",
      },
    ],
  },
];

export const jobs = [
  {
    id: "flowdesk",
    line: "F" as LineId,
    title: "FlowDesk",
    headline: "The backend behind approvals at 18 companies.",
    role: "Backend Developer, Scriptics.ai",
    place: "Ahmedabad, India",
    dates: "Jan 2025 – Feb 2026",
    lead: "I designed and built the Node.js REST backend for this multi-tenant workflow platform.",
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
    headline: "Connecting patients to India's digital health network.",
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
    headline: "Answers you can check.",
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
    headline: "An AI agent, with a person in charge.",
    lead: "A helpdesk where a LangGraph agent classifies each ticket, finds similar resolved ones, and drafts a cited reply. A person approves it before the customer sees anything.",
    points: [
      "Ticket lookup, order status and escalation are tool calls on the Django ORM, served through an MCP server.",
    ],
    stack: ["Django", "LangGraph", "OpenAI / Llama 3", "Channels", "MCP"],
  },
  activity: {
    line: "H" as LineId,
    title: "Human Activity & Transition Recognition",
    headline: "Twelve movements. 94% accuracy.",
    lead: "I built a smartphone accelerometer and gyroscope dataset of 12 activities and transitions, then trained a Random Forest to tell them apart.",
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

/** Skill cards. `icon` is a key in `skillIcons`, in src/components/icons.ts. */
export const skills = [
  {
    icon: "node",
    name: "Node.js",
    text: "REST APIs and background jobs for a platform used by 18 companies.",
  },
  {
    icon: "typescript",
    name: "TypeScript",
    text: "Typed code that is easier to read, test and change safely.",
  },
  {
    icon: "python",
    name: "Python",
    text: "Backend services, AI pipelines and machine learning models.",
  },
  {
    icon: "express",
    name: "Express.js",
    text: "Third-party integrations for healthcare services across India.",
  },
  { icon: "django", name: "Django", text: "The framework behind MediAssist and AI Support Desk." },
  {
    icon: "postgres",
    name: "PostgreSQL",
    text: "Relational data, plus search by meaning with pgvector.",
  },
  {
    icon: "mongodb",
    name: "MongoDB",
    text: "Document storage for data that doesn't fit neat tables.",
  },
  { icon: "aws", name: "AWS", text: "Running services on EC2 and storing files in S3." },
  {
    icon: "ai",
    name: "LLMs & RAG",
    text: "Assistants that answer from real documents and cite them.",
  },
  {
    icon: "security",
    name: "API security",
    text: "Role-based access, JWT sign-in and AES encryption.",
  },
  {
    icon: "cicd",
    name: "CI/CD & Git",
    text: "Automated releases, cut from 3 hours to 15 minutes.",
  },
  {
    icon: "react",
    name: "React",
    text: "Component-based interfaces, as in my TalentSearch project.",
  },
] as const;

export const moreSkills = [
  "JavaScript",
  "SQL",
  "Java",
  "C++",
  "HTML5",
  "CSS3",
  "Bootstrap",
  "REST APIs",
  "Microservices",
  "API Gateway",
  "Webhooks",
  "SQL Server",
  "Pandas",
  "PySpark",
  "OpenCV",
  "YOLO",
  "Power BI",
  "Tableau",
  "Agile/Scrum",
  "SDLC",
  "System Design",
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
