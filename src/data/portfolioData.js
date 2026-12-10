import heroImg from "../assets/takbir2.webp";
import aboutImg from "../assets/takbir1.webp";
import galleryImg from "../assets/takbir.webp";
import deansAwardImg from "../assets/deansaward.webp";
import ridePriceImg from "../assets/ridepricebd.webp";
import constructionTrackerImg from "../assets/construction-tracker1.webp";
import airCanvasImg from "../assets/air-canvas.webp";
import techCommerceImg from "../assets/techCommerce.webp";
import dhakaTrafficImg from "../assets/dhaka-traffic-predictor.webp";
import taskManagerImg from "../assets/task-manager.webp";
import beatMeeImg from "../assets/beatMEE.webp";
import ragChatbotImg from "../assets/rag-chatbot.webp";
import apexDriftImg from "../assets/apex-car-drifting.webp";
import byteSpaceImg from "../assets/bytespace-new.webp";
import railViewImg from "../assets/railview.webp";
import universalStudioToolkitImg from "../assets/universal-studio-toolkit.webp";
import localConnectImg from "../assets/localconnect.webp";
import hookDeskImg from "../assets/hookdesk.webp";
import clientFlowImg from "../assets/client-flow.webp";
//import resumePdf from "../assets/resume.pdf";

export const personalInfo = {
  name: "Takbir Zaman Bhuiyan",
  title: "Data & Business Analyst · Full-Stack Developer",
  tagline: "Python · R · SQL · React · Next.js",
  bio: "Computer Science graduate from AIUB (CGPA 3.76 / 4.0) working toward data analyst and business analyst roles. I clean and model data in Python, R, and SQL, and turn that work into tools people can use: a churn scoring app for analysts, a product-review clustering study, and a Dhaka ride fare estimator. I also build client web apps and n8n automations at WebtrixLab.",
  location: "Dhaka, Bangladesh · Remote",
  email: "takbirzamanbhuiyan@gmail.com",
  phone: "+8801631107100",
  website: "https://takbirzamanbhuiyan-portfolio.vercel.app",
  github: "https://github.com/TakbirZaman",
  linkedin: "https://www.linkedin.com/in/takbir-zaman-bhuiyan/",
  resumeUrl: "/TakbirZamanBhuiyan_Resume.pdf",
  photos: {
    hero: heroImg,
    about: aboutImg,
    gallery: galleryImg,
    deansAward: deansAwardImg,
  },
};

export const stats = [
  { label: "CGPA", value: "3.76", suffix: "/4.0" },
  { label: "Data Projects", value: "3", suffix: "" },
  { label: "Dean's Awards", value: "2", suffix: "×" },
  { label: "Research Projects", value: "5", suffix: "" },
];

export const education = [
  {
    degree: "BSc in Computer Science & Engineering",
    institution: "American International University-Bangladesh (AIUB)",
    location: "Dhaka, Bangladesh",
    period: "2022 to 2026 · Graduated",
    cgpa: "3.76 / 4.0",
    highlights: [
      "Graduated, Class of 2026",
      "Dean's Award, Fall 2023-24",
      "Dean's Award, Fall 2024-25",
      "Relevant Coursework: Data Structures & Algorithms, Machine Learning, Computer Vision, Database Systems, Software Engineering, Artificial Intelligence",
    ],
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Chandpur Government College",
    location: "Chandpur, Bangladesh",
    period: "2020",
    cgpa: "5.00 / 5.00",
    highlights: [
      "Science Group",
      "Achieved maximum GPA",
    ],
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Hasan Ali Govt. High School",
    location: "Chandpur, Bangladesh",
    period: "2018",
    cgpa: "5.00 / 5.00",
    highlights: [
      "Science Group",
      "Achieved maximum GPA",
    ],
  },
];
export const experience = [
  {
    role: "AI Automation & Full-Stack Developer",
    company: "WebtrixLab",
    location: "Dhaka, Bangladesh · Remote",
    period: "June 2026 to Present",
    type: "Part-time",
    highlights: [
      "Build and deploy client applications in Next.js, Node.js, and MongoDB, from requirements through to deployment",
      "Develop n8n workflows for messaging, applicant screening, and job alerts using Gemini and external APIs, checking AI-assisted outputs before they go live",
      "Create automated content pipelines for scheduled publishing across client accounts",
      "Manage projects from requirements gathering through production deployment",
    ],
    tech: ["Next.js", "React", "Node.js", "Express", "MongoDB", "n8n", "REST APIs", "Git & GitHub"],
  },
  {
    role: "Software Engineer Intern",
    company: "NNSEL",
    location: "Dhaka, Bangladesh",
    period: "Feb 2026 to May 2026",
    type: "Internship",
    highlights: [
      "Developed Node.js/Express REST APIs on PostgreSQL and built React interfaces for production applications",
      "Worked through code reviews and agile sprints with the engineering team",
      "Improved page performance by reducing unnecessary renders and redundant API calls",
    ],
    tech: ["React", "Node.js", "Express", "REST APIs", "PostgreSQL", "Git & GitHub"],
  },
];
export const skillTags = {
  Languages: ["TypeScript", "JavaScript", "Python", "R", "SQL", "C++", "C#", "PHP", "Java"],
  "Web & Frameworks": ["React", "Next.js", "FastAPI", "Flask", "Node.js", "Express.js", "Tailwind CSS", "ASP.NET Core", "EF Core", "HTML/CSS"],
  "Databases & Tools": ["PostgreSQL", "MongoDB", "SQLite", "MySQL", "SQL Server", "Oracle DB", "Git", "GitHub", "Postman", "Docker"],
  "ML & AI": ["scikit-learn", "TensorFlow", "Regression", "Classification", "Clustering", "NLP", "Model Evaluation", "Feature Engineering", "PCA", "Grad-CAM", "OpenCV", "Gemini AI", "RAG"],
  "Data & Analytics": ["Python", "R", "SQL", "Data Cleaning", "EDA", "Feature Engineering", "Data Visualisation", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI", "Tableau", "Looker Studio", "Statistical Analysis", "A/B Testing", "ETL", "Jupyter"],
  "Business & Analysis": ["Requirements Analysis", "Workflow Design", "E-commerce", "Customer Operations", "Project Operations", "Stakeholder Communication"],
  "Automation & DevOps": ["GitHub Actions", "n8n", "Streamlit", "Telegram API", "Google Sheets API"],
};

export const projects = [
  {
    title: "DocuMind: Chat with Your PDFs",
    description:
      "A document question-answering application with PDF uploads, text chunking, semantic search, and streaming answers with source references. Combines a Next.js frontend with an Express backend, MongoDB, and OpenAI embeddings for retrieval-augmented generation.",
    tech: ["Next.js", "Express", "MongoDB", "OpenAI", "RAG", "Docker"],
    category: "AI/ML",
    color: "violet",
    live: null,
    github: "https://github.com/TakbirZaman/DocuMind",
    featured: false,
  },
  {
    title: "Attendly: Workforce & Payroll Management",
    description:
      "A multi-tenant HR management backend for employee attendance, shifts, overtime, leave approvals, and payroll calculation. Includes organization roles, payslips, database migrations, and API tests, built with FastAPI and PostgreSQL.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Alembic", "Redis"],
    category: "Backend",
    color: "teal",
    live: null,
    github: "https://github.com/TakbirZaman/Attendly-Workforce-Payroll-OS",
    featured: false,
  },
  {
    title: "CV Screener: Recruitment Platform",
    description:
      "A recruitment platform in development with organization, team, and user management, role-based access, JWT authentication, invitations, and password resets. Uses PostgreSQL and Redis; resume upload and AI matching are still in progress.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Redis", "JWT", "Docker"],
    category: "Backend",
    color: "indigo",
    live: null,
    github: "https://github.com/TakbirZaman/CV-Scanner",
    featured: false,
  },
  {
    title: "Online Quiz System: Project Contribution",
    description:
      "A contribution repository for a PHP and MySQL quiz application with student and administrator roles. Supports quiz creation, multiple-choice questions, timed attempts with automatic submission, and immediate scoring with correct and incorrect answer breakdowns.",
    tech: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    category: "Full Stack",
    color: "amber",
    live: null,
    github: "https://github.com/TakbirZaman/Quiz-Contribution",
    featured: false,
  },
  {
    title: "PolyGrep: Multithreaded Code Search Engine",
    description:
      "A C++17 code search engine with a bounded thread pool, Boyer–Moore–Horspool and regex matching, word frequency analysis, live statistics, and cancellation. Includes a CLI and desktop interfaces in Qt 6, MFC, WPF, and WinForms, with CMake builds, automated tests, and Windows releases.",
    tech: ["C++17", "Qt 6", "MFC", "C#", "WPF", ".NET 8", "CMake"],
    category: "Systems",
    color: "indigo",
    live: null,
    github: "https://github.com/TakbirZaman/PolyGrep",
    featured: false,
  },
  {
    title: "ByteSpace: Course Platform Front End",
    description:
      "A responsive course platform frontend built from Figma designs. Includes course search and filtering, pagination, course details, creator profiles, and login and registration forms with validation. Uses React Router and design tokens, with layouts for screens from 375px to 1440px.",
    tech: ["React 19", "Vite", "React Router", "CSS", "Figma"],
    category: "Front End",
    color: "teal",
    live: "https://bytespace-lime-phi.vercel.app",
    github: "https://github.com/TakbirZaman/bytespace-new",
    featured: false,
    image: byteSpaceImg,
  },
  {
    title: "AI Coding Agent: Gemini / OpenAI Tool Use",
    description:
      "A Python coding agent that plans tasks, edits workspace files, runs shell commands, and checks results with tests. Supports Gemini, OpenAI, and a mock provider, with a 12-step execution limit, workspace path checks, and command restrictions. Includes a CLI, Dockerfile, and mocked-provider tests.",
    tech: ["Python", "Gemini AI", "OpenAI", "pytest", "Docker"],
    category: "AI/ML",
    color: "violet",
    live: null,
    github: "https://github.com/TakbirZaman/Coding-Agent",
    featured: false,
  },
  {
    title: "TechCommerce: AI E-Commerce Platform",
    description:
      "An e-commerce platform built with FastAPI and Next.js, featuring authentication, a persistent cart, coupons, order tracking, and an administration dashboard. Includes an AI product advisor, a PC builder with compatibility checks, and product comparisons.",
    tech: ["FastAPI", "Next.js", "TypeScript", "SQLAlchemy", "Tailwind CSS", "JWT"],
    category: "Full Stack",
    color: "teal",
    live: "https://techcommerce-frontend-kappa.vercel.app",
    github: "https://github.com/TakbirZaman/TechCommerce",
    featured: true,
    image: techCommerceImg,
    caseStudy: {
      "rank": 1,
      "kind": "Personal project",
      "status": "Source + web demo",
      "problem": "Help shoppers explore technical products, compare specifications, and assemble compatible PC components in one place.",
      "contribution": "Built the Next.js storefront and FastAPI services for product discovery, shopping workflows, and administration.",
      "decision": "Keep customer and administrator permissions in backend authorization checks. Hiding admin controls in the interface alone cannot protect API endpoints.",
      "result": "A storefront and administration workflow with repository tests covering access control, token rejection, and audit logging.",
      "limit": "The public preview is for exploration. Do not enter payment details or place real orders. No customer or revenue claims are made.",
      "evidence": [
            {
                  "label": "Authorization and audit tests",
                  "url": "https://github.com/TakbirZaman/TechCommerce/blob/main/tests/test_admin_security.py"
            },
            {
                  "label": "Setup and API documentation",
                  "url": "https://github.com/TakbirZaman/TechCommerce#quick-start-3-steps"
            }
      ],
      "walkthrough": [
            "Browse products and compare their specifications.",
            "Open the PC builder to explore compatibility checks.",
            "Review the authorization tests and API documentation for backend implementation details."
      ]
},
  },
  {
    title: "Construction Tracker",
    description:
      "A construction management application for planning work, assigning tasks, tracking budgets and material deliveries, and coordinating site teams. Includes role-based access and live updates.",
    tech: ["React", "Node.js", "Express", "PostgreSQL"],
    category: "Full Stack",
    color: "teal",
    live: "https://construction-tracker-7cy9.onrender.com/",
    github: "https://github.com/TakbirZaman/Construction-Tracker",
    featured: false,
    image: constructionTrackerImg,
  },
  {
    title: "RidePrice BD Fare Estimator",
    description:
      "A fare estimator covering 76 Dhaka locations, built with Python, Flask, and scikit-learn. Shows a breakdown that explains each fare, then combines the model estimate with rush-hour, late-night, and rain adjustments.",
    tech: ["Python", "Flask", "scikit-learn", "JavaScript", "Netlify"],
    category: "AI/ML",
    color: "teal",
    live: "https://ridepricebd.netlify.app",
    github: "https://github.com/TakbirZaman/RidePriceBD",
    store: "https://takbirzaman.gumroad.com/l/ridepricebd",
    featured: false,
    image: ridePriceImg,
  },
  {
    title: "Task Manager",
    description:
      "A full-stack task manager with JWT authentication, private task lists, filtering, sorting, CSV export, and summary statistics. Built with React, Express, and PostgreSQL, using parameterized SQL queries.",
    tech: ["React 19", "Node.js", "Express", "PostgreSQL", "JWT", "Tailwind CSS", "Docker"],
    category: "Full Stack",
    color: "indigo",
    live: "https://task-manager-takbirzamans-projects.vercel.app/",
    github: "https://github.com/TakbirZaman/Task-Manager",
    featured: false,
    image: taskManagerImg,
  },
  {
    title: "Air Canvas: Hand Tracking Drawing Board",
    description:
      "A webcam-based drawing application with hand gesture controls for drawing, erasing, undoing, and clearing the canvas. Uses MediaPipe hand tracking, layered canvases, and smooth curve rendering, with live frame rate and tracking confidence indicators.",
    tech: ["Next.js", "MediaPipe", "TypeScript", "Tailwind CSS", "Canvas API"],
    category: "AI/ML",
    color: "violet",
    live: "https://draw-in-air-steel.vercel.app",
    github: "https://github.com/TakbirZaman/Air-Canvas",
    featured: true,
    image: airCanvasImg,
    caseStudy: {
      "rank": 3,
      "kind": "Personal project",
      "status": "Interactive web demo",
      "problem": "Turn webcam hand movements into a drawing interface with persistent strokes and predictable gesture controls.",
      "contribution": "Built the hand-tracking interface, gesture controls, stroke smoothing, undo behavior, and PNG export.",
      "decision": "Separate the video, drawing, and cursor into three canvas layers so refreshing the webcam feed does not erase strokes. Store strokes as data to support undo.",
      "result": "Four documented gestures control drawing, erasing, undo, and clearing. The interface includes tracking confidence and frame-rate telemetry.",
      "limit": "Requires camera permission and a supported browser. Tracking depends on lighting and hardware; no fixed FPS performance claim is made.",
      "evidence": [
            {
                  "label": "Rendering and gesture design",
                  "url": "https://github.com/TakbirZaman/Air-Canvas#how-it-works"
            },
            {
                  "label": "Local setup instructions",
                  "url": "https://github.com/TakbirZaman/Air-Canvas#setup"
            }
      ],
      "walkthrough": [
            "Open the demo and allow camera access.",
            "Pinch to draw, use an open palm to erase, and use a peace sign to undo.",
            "Save the drawing as a PNG."
      ]
},
  },
  {
    title: "Dhaka Traffic Predictor",
    description:
      "A Dhaka traffic prediction application combining community congestion reports with historical data. Uses Gemini for plain-language explanations, Redis for caching, and BullMQ for background aggregation, with an interface inspired by rickshaw meters.",
    tech: ["Next.js", "Express", "TypeScript", "MongoDB", "Redis", "Gemini AI"],
    category: "AI/ML",
    color: "indigo",
    live: null,
    github: "https://github.com/TakbirZaman/Dhaka-s-traffic-predictor",
    featured: false,
    image: dhakaTrafficImg,
  },
  {
    title: "RAG Chatbot for Document Q&A",
    description:
      "A document question-answering chatbot that retrieves PDF passages using TF-IDF and cosine similarity. Uses the retrieved passages as context for Gemini-generated answers, without requiring a vector database.",
    tech: ["Python", "Streamlit", "Gemini AI", "RAG"],
    category: "AI/ML",
    color: "indigo",
    live: "https://takbirzaman-rag-chatbot.streamlit.app",
    github: "https://github.com/TakbirZaman/rag-chatbot",
    store: "https://takbirzaman.gumroad.com/l/rag-chatbot",
    featured: false,
    image: ragChatbotImg,
  },
  {
    title: "Customer Churn Predictor: Analyst Studio",
    description:
      "A churn scoring app for analysts with batch scoring, customer segmentation, risk charts, and a prioritised account export so teams know who to contact first. Feature-sensitivity explanations show which factors push each customer's churn risk up or down.",
    tech: ["Python", "scikit-learn", "Machine Learning", "Analytics"],
    category: "Data Analytics",
    color: "violet",
    live: null,
    github: "https://github.com/TakbirZaman/Customer-Churn-Predictor",
    featured: false,
  },
  {
    title: "Loan Approval Data Preprocessing",
    description:
      "Prepared a 201-record, 14-variable loan dataset for modelling: mean and mode imputation, IQR-based outlier capping, categorical encoding, Min-Max normalisation, duplicate removal, and oversampling before training.",
    tech: ["R", "Data Cleaning", "Statistics", "Feature Engineering"],
    category: "Data Analytics",
    color: "teal",
    live: null,
    github: "https://github.com/TakbirZaman/Loan-Approval-Analysis-Data-Cleaning-in-R-language",
    featured: false,
  },
  {
    title: "n8n Automation Workflows",
    description:
      "Five n8n automation workflows for conversational messaging, image-aware Facebook replies, applicant screening, Telegram job alerts, and email reply drafting. Integrates Gemini with Gmail, Telegram, and Google Sheets APIs.",
    tech: ["n8n", "Gemini AI", "Gmail API", "Telegram API", "Google Sheets"],
    category: "Automation",
    color: "amber",
    live: null,
    github: "https://github.com/TakbirZaman/Automation-workflows",
    featured: false,
  },
  {
    title: "RailView: OpenGL Railway Simulation",
    description:
      "A C++ and OpenGL railway simulation with a day-and-night cycle, animated trains and passengers, weather effects, and dynamic lighting. Includes GLSL bloom and color grading, with a fallback for older graphics hardware.",
    tech: ["C++", "OpenGL", "GLUT", "GLSL", "FBO"],
    category: "Graphics",
    color: "indigo",
    live: null,
    github: "https://github.com/TakbirZaman/RailView",
    featured: false,
    image: railViewImg,
  },
  {
    title: "Apex Drift: Top Down Arcade Racer",
    description:
      "A top-down arcade racing game built with React and Canvas. Features drifting, keyboard controls, local two-player racing, collectible coins, and garage upgrades saved in the browser.",
    tech: ["React", "Canvas API", "Vite", "JavaScript", "Tailwind CSS"],
    category: "Game Dev",
    color: "amber",
    live: null,
    github: "https://github.com/TakbirZaman/Car-Drift",
    featured: false,
    image: apexDriftImg,
  },
  {
    title: "beatMEE: Browser Fighting Game",
    description:
      "A 2D browser fighting game built with React and HTML5 Canvas. Features adaptive AI difficulty, combo attacks, impact effects, and touch controls for mobile play.",
    tech: ["React", "Canvas API", "Vite", "Game Dev"],
    category: "Game Dev",
    color: "amber",
    live: "https://TakbirZaman.github.io/beatMEE/",
    github: "https://github.com/TakbirZaman/beatMEE",
    featured: false,
    image: beatMeeImg,
  },
  {
    title: "Universal Studio Toolkit",
    description:
      "A local-first toolkit for preparing photos, signatures, scans, and PDFs. Supports precise image sizing, transparent signature preparation, PDF merging and reordering, watermarks, scan correction, and batch photo print layouts. Built with Flutter and a native Rust processing engine.",
    tech: ["Flutter", "Rust", "Dart", "flutter_rust_bridge", "PDFium", "OpenCV", "SQLite"],
    category: "Systems",
    color: "teal",
    live: null,
    github: "https://github.com/TakbirZaman/Universal-Studio-ToolKit-Downloads",
    store: "https://takbirzaman.gumroad.com/l/universal-studio-toolkit",
    featured: false,
    image: universalStudioToolkitImg,
  },
  {
    title: "LocalConnect: LAN File Transfer",
    description:
      "A LAN-based file transfer and remote control application built with Flutter and Rust. Supports code-based pairing, encrypted transfers, resumable chunks with SHA-256 verification, and persistent recovery state. Includes screen capture and input support across desktop and Android platforms.",
    tech: ["Flutter", "Rust", "Tokio", "rustls", "SPAKE2", "SQLite", "Kotlin"],
    category: "Systems",
    color: "violet",
    live: null,
    github: "https://github.com/TakbirZaman/ConnectLocally",
    featured: false,
    image: localConnectImg,
  },
  {
    title: "hookdesk: Webhook Gateway",
    description:
      "A webhook gateway that verifies HMAC-SHA256 signatures and queues events for background delivery. Includes replay protection, retries with exponential backoff, a dead-letter queue, idempotency checks, and recovery of interrupted deliveries.",
    tech: ["Python", "FastAPI", "SQLite", "HMAC", "n8n", "Docker"],
    category: "Automation",
    color: "amber",
    live: null,
    github: "https://github.com/TakbirZaman/hook-desk",
    store: "https://takbirzaman.gumroad.com/l/hookdesk",
    featured: true,
    image: hookDeskImg,
    caseStudy: {
      "rank": 2,
      "kind": "Personal project",
      "status": "Runnable locally",
      "problem": "Keep webhook delivery recoverable when a downstream service is unavailable or a sender retries the same event.",
      "contribution": "Built a signed webhook ingestion API, a persistent SQLite event queue, and a background delivery worker with retry and inspection tools.",
      "decision": "Persist an event before acknowledging it, then deliver asynchronously. Use at-least-once delivery and stable event IDs; downstream consumers must still tolerate duplicates.",
      "result": "Repository tests cover duplicate ingestion, invalid signatures, transient retry failures, permanent errors, and delivery status transitions.",
      "limit": "Designed for one process with SQLite. Multiple replicas require a different queue or storage strategy; delivery is not exactly-once.",
      "evidence": [
            {
                  "label": "Delivery and retry tests",
                  "url": "https://github.com/TakbirZaman/hook-desk/blob/main/tests/test_worker.py"
            },
            {
                  "label": "Signature and deduplication tests",
                  "url": "https://github.com/TakbirZaman/hook-desk/blob/main/tests/test_api.py"
            }
      ],
      "walkthrough": [
            "Follow the README quickstart to run the API locally.",
            "Send a signed sample event with the bundled CLI.",
            "Inspect events and retry behavior through the documented admin API."
      ]
},
  },
  {
    title: "ClientFlow: Freelancer Client Ops",
    description:
      "A client operations platform for freelancers and agencies, covering proposals, projects, tasks, time tracking, invoices, and payments. Includes a client portal, Stripe Connect, conditional automations, white-labeling, database-enforced tenant isolation, and an Expo mobile companion.",
    tech: ["Next.js 15", "TypeScript", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Stripe", "Expo"],
    category: "Full Stack",
    color: "indigo",
    live: null,
    github: "https://github.com/TakbirZaman/client-flow",
    featured: false,
    image: clientFlowImg,
  },
  {
    title: "Open Studio Master: Skill Router",
    description:
      "A master router for a 46-skill open-weights video studio. Deterministic need-to-route lookup and per-task context budgets let an agent read one SKILL.md instead of forty-six.",
    tech: ["Python", "Agent Skills", "ComfyUI", "Context Engineering"],
    category: "Automation",
    color: "amber",
    live: null,
    github: "https://github.com/TakbirZaman/open-studio-master",
    featured: false,
  },
  {
    title: "Journal Writer: Manuscript Agent Skill",
    description:
      "An agent skill that turns a rough idea, dataset, or draft into a submission-ready Q1/Q2 journal manuscript, with gated stages for framing, evidence mapping, drafting, humanizing, and audit. It never fabricates citations or journal facts.",
    tech: ["Python", "Agent Skills", "LaTeX", "Research"],
    category: "Automation",
    color: "amber",
    live: null,
    github: "https://github.com/TakbirZaman/journal-writer",
    featured: false,
  },
  {
    title: "LLM Inference Optimizer: Benchmark Skill",
    description:
      "An agent skill that audits hardware and benchmarks LLM inference one variable at a time, measuring TTFT, ITL, throughput, peak VRAM, and quality drift against a baseline.",
    tech: ["Python", "LLM", "Benchmarking", "GPU"],
    category: "AI/ML",
    color: "violet",
    live: null,
    github: "https://github.com/TakbirZaman/llm-inference-optimizer",
    agensi: "https://www.agensi.io/skills/speed-up-ai-models-cut-gpu-memory",
    featured: false,
  },
  {
    title: "Infer-Bench: LLM Inference Benchmark Lab",
    description:
      "A reproducible lab for benchmarking LLM inference optimizations — Flash Attention/SDPA, INT8/NF4 quantization, and speculative decoding — against a frozen baseline with TTFT, inter-token latency, throughput, peak VRAM, and output-quality drift. Verified on a Colab Tesla T4: SDPA reached 33.8 tok/s vs a 31.1 tok/s baseline, speculative decoding matched the baseline exactly, and NF4 was rejected by the quality gate at 0.31 token agreement.",
    tech: ["Python", "PyTorch", "CUDA", "Quantization", "Flash Attention"],
    category: "AI/ML",
    color: "violet",
    live: null,
    github: "https://github.com/TakbirZaman/infer-bench",
    featured: false,
  },
  {
    title: "Hardware Blueprint Studio",
    description:
      "An agent skill that turns a plain-language hardware idea into a buildable package: feasibility verdict, sourced BOM, power budget, pin-level wiring diagram, build steps, and starter firmware.",
    tech: ["Python", "Agent Skills", "ESP32", "Arduino"],
    category: "Automation",
    color: "amber",
    live: null,
    github: "https://github.com/TakbirZaman/hw-blueprint-studio",
    featured: false,
  },
  {
    title: "Open Higgsfield Skills",
    description:
      "A redistributed pack of 46 agent skills that turn one prompt into a video using open-weights ComfyUI workflows, with attribution preserved.",
    tech: ["Python", "Agent Skills", "ComfyUI", "Open Weights"],
    category: "Automation",
    color: "amber",
    live: null,
    github: "https://github.com/TakbirZaman/open-higgsfield-skills",
    featured: false,
  },
  {
    title: "ShipReel: Product Launch Kit Skill",
    description:
      "An agent skill that turns any project — a GitHub repo, website, screenshots, or a plain description — into a complete launch kit: promo video in 16:9, 9:16, and 1:1, burned-in English and Bangla captions, a thumbnail, ready-to-post copy for X, Product Hunt, LinkedIn, and Facebook, and a QA report.",
    tech: ["Python", "HyperFrames", "Agent Skills", "Video"],
    category: "Automation",
    color: "amber",
    live: null,
    github: "https://github.com/TakbirZaman/ship-reels",
    agensi: "https://www.agensi.io/skills/ship-reel",
    featured: false,
  },
  {
    title: "BossApp: Personal AI Assistant Shell",
    description:
      "A native Android shell around a personal AI assistant PWA served from a Cloudflare Worker — chat, tasks, agents, and settings with history synced to Telegram memory and async job results. The APK is built by GitHub Actions with the access token injected at build time; the repo stays private because the installed app holds a personal credential.",
    tech: ["Android", "Java", "WebView", "PWA", "Cloudflare Workers"],
    category: "Automation",
    color: "amber",
    live: null,
    github: null,
    private: true,
    featured: false,
  },
  {
    title: "Web Scraper QA Studio",
    description:
      "An agent skill to build, harden, and verify web scrapers with evidence-gated QA. Covers Playwright-based scraping, failure handling, and verification checks.",
    tech: ["Python", "Playwright", "Automation", "QA"],
    category: "Automation",
    color: "amber",
    live: null,
    github: "https://github.com/TakbirZaman/web-scraper-qa-studio",
    agensi: "https://www.agensi.io/skills/web-scraper-qa-studio",
    private: true,
    featured: false,
  },
  {
    title: "SEO & AEO Growth Studio",
    description:
      "An agent skill for technical SEO, AEO/GEO optimization, conversion audits, and signal-based B2B outreach.",
    tech: ["Python", "SEO", "AEO", "Marketing"],
    category: "Automation",
    color: "amber",
    live: null,
    github: "https://github.com/TakbirZaman/seo-aeo-growth-studio",
    agensi: "https://www.agensi.io/skills/seo-aeo-growth-studio",
    private: true,
    featured: false,
  },
  {
    title: "Security Test & Review Studio",
    description:
      "An agent skill for security-focused code review, OWASP audit, and regression tests for every fix.",
    tech: ["Python", "OWASP", "Code Review", "Testing"],
    category: "Automation",
    color: "amber",
    live: null,
    github: "https://github.com/TakbirZaman/security-test-review-studio",
    agensi: "https://www.agensi.io/skills/security-test-review-studio",
    private: true,
    featured: false,
  },
  {
    title: "ML Audit & Eval Studio",
    description:
      "An agent skill that audits ML pipelines for data leakage and builds adversarial LLM evaluation suites.",
    tech: ["Python", "MLOps", "Data Leakage", "LLM Evaluation"],
    category: "AI/ML",
    color: "violet",
    live: null,
    github: "https://github.com/TakbirZaman/ml-audit-eval-studio",
    agensi: "https://www.agensi.io/skills/ml-audit-eval-studio",
    private: true,
    featured: false,
  },
  {
    title: "Docs, Slides & Sheets Studio",
    description:
      "An agent skill for executive-grade .docx, .pptx, and .xlsx deliverables with an automated pre-export lint gate.",
    tech: ["Python", "DOCX", "PPTX", "XLSX"],
    category: "Automation",
    color: "amber",
    live: null,
    github: "https://github.com/TakbirZaman/docs-slides-sheets-studio",
    agensi: "https://www.agensi.io/skills/docs-slides-sheets-studio",
    private: true,
    featured: false,
  },
  {
    title: "Developer Studio: Packaged Agent Skills",
    description:
      "A bundle of packaged agent skills including fullstack-studio, laravel-studio, and python-studio, with reusable workflows and references.",
    tech: ["Shell", "Agent Skills", "Laravel", "Next.js", "Python"],
    category: "Automation",
    color: "amber",
    live: null,
    github: "https://github.com/TakbirZaman/Devoloper-Studio",
    featured: false,
  },
  {
    title: "Fullstack Studio",
    description:
      "End-to-end MERN and PERN engineering as an agent skill: Next.js + TypeScript architecture, REST APIs with validation, security passes, code review, and conversion-focused landing pages.",
    tech: ["Next.js", "TypeScript", "REST APIs", "PostgreSQL"],
    category: "Full Stack",
    color: "indigo",
    live: null,
    github: null,
    agensi: "https://www.agensi.io/skills/fullstack-studio",
    featured: false,
  },
  {
    title: "Laravel Studio",
    description:
      "Senior Laravel engineering as an agent skill: Eloquent and migrations, API resources and form requests, Sanctum auth, queues, Livewire and Inertia, Cashier payments, and Pest testing.",
    tech: ["Laravel", "PHP", "Eloquent", "PostgreSQL"],
    category: "Full Stack",
    color: "indigo",
    live: null,
    github: null,
    agensi: "https://www.agensi.io/skills/laravel-studio",
    featured: false,
  },
  {
    title: "Python Studio",
    description:
      "Senior Python engineering as an agent skill: FastAPI, Django, and Flask backends with SQLAlchemy, Pydantic, pytest, Celery, packaging with uv, and Docker deployment.",
    tech: ["Python", "FastAPI", "SQLAlchemy", "Pydantic"],
    category: "Backend",
    color: "indigo",
    live: null,
    github: null,
    agensi: "https://www.agensi.io/skills/python-studio",
    featured: false,
  },
  {
    title: "Java Studio",
    description:
      "Senior Java engineering as an agent skill: clean OOP and SOLID design, Spring Boot and Spring Security services, JPA/Hibernate data access, JUnit testing, and JVM performance work.",
    tech: ["Java", "Spring Boot", "JPA", "JUnit"],
    category: "Backend",
    color: "indigo",
    live: null,
    github: null,
    agensi: "https://www.agensi.io/skills/java-studio",
    featured: false,
  },
  {
    title: "Cpp Studio",
    description:
      "Senior C++ and Rust engineering as an agent skill: memory safety, performance optimization, and modern build systems for systems code that does not crash.",
    tech: ["C++", "Rust", "Performance", "Build Systems"],
    category: "Systems",
    color: "indigo",
    live: null,
    github: null,
    agensi: "https://www.agensi.io/skills/cpp-studio",
    featured: false,
  },
  {
    title: "ASP.NET Core + React + SQL Full-Stack Studio",
    description:
      "Full-stack .NET engineering as an agent skill: ASP.NET Core and EF Core backends with SQL Server, paired with modern React TypeScript interfaces.",
    tech: ["ASP.NET Core", "EF Core", "React", "SQL Server"],
    category: "Full Stack",
    color: "indigo",
    live: null,
    github: null,
    agensi: "https://www.agensi.io/skills/asp-net-core-react-sql-full-stack-studio",
    featured: false,
  },
  {
    title: "n8n Automation Planner — Free Workflow Blueprint",
    description:
      "A free agent skill that turns an automation idea into a step-by-step n8n build plan: trigger, nodes, credentials, safety guards, and a test checklist before you build.",
    tech: ["n8n", "Automation", "Workflow Design"],
    category: "Automation",
    color: "amber",
    live: null,
    github: null,
    agensi: "https://www.agensi.io/skills/n8n-automation-planner-free-workflow-blueprint",
    featured: false,
  },
  {
    title: "SEO Audit Lite — Free Offline Page Checker",
    description:
      "A free agent skill that scores a saved web page for the SEO basics that block Google and AI search, and returns a prioritized fix list — no live crawl needed.",
    tech: ["SEO", "Technical Audit", "AI Search"],
    category: "Automation",
    color: "amber",
    live: null,
    github: null,
    agensi: "https://www.agensi.io/skills/seo-audit-lite-free-offline-page-checker",
    featured: false,
  },
  {
    title: "Gmail HR Recruitment Screening (n8n)",
    description:
      "An n8n workflow that turns application emails into an organized, scored candidate pipeline: an LLM extracts and scores candidates against the job description, logs them to Google Sheets, acknowledges applicants, and alerts on Telegram.",
    tech: ["n8n", "Gmail", "LLM", "Google Sheets"],
    category: "Automation",
    color: "amber",
    live: null,
    github: null,
    agensi: "https://www.agensi.io/skills/gmail-hr-recruitment-screening-n8n",
    featured: false,
  },
  {
    title: "Messenger + Comment Automation (n8n)",
    description:
      "An n8n workflow where a Gemini sales agent replies to Facebook Messenger messages and post comments from your own business data, logging every lead to a spreadsheet.",
    tech: ["n8n", "Facebook", "Gemini", "Automation"],
    category: "Automation",
    color: "amber",
    live: null,
    github: null,
    agensi: "https://www.agensi.io/skills/messenger-comment-automation-n8n",
    featured: false,
  },
  {
    title: "Messenger AI Agent (n8n)",
    description:
      "An n8n agent that automates Facebook Messenger replies using an AI agent that learns from your Google Sheets and logs every lead.",
    tech: ["n8n", "Messenger", "AI Agent", "Google Sheets"],
    category: "Automation",
    color: "amber",
    live: null,
    github: null,
    agensi: "https://www.agensi.io/skills/messenger-ai-agent-n8n",
    featured: false,
  },
  {
    title: "Job Alert Bot to Telegram (n8n)",
    description:
      "An n8n workflow that pulls fresh remote-job listings on a schedule, filters them by your keywords, logs matches to Google Sheets, and messages them to you on Telegram.",
    tech: ["n8n", "Telegram", "Automation", "Google Sheets"],
    category: "Automation",
    color: "amber",
    live: null,
    github: null,
    agensi: "https://www.agensi.io/skills/job-alert-bot-to-telegram-n8n",
    featured: false,
  },
  {
    title: "Cut Wright: Video Cleanup Skill",
    description:
      "An agent skill that cleans up videos for social media: removing silences, leveling audio, and adding professional captions with platform-specific reframing.",
    tech: ["Video Editing", "Captions", "Automation"],
    category: "Automation",
    color: "amber",
    live: null,
    github: null,
    agensi: "https://www.agensi.io/skills/cut-wright",
    featured: false,
  },
  {
    title: "Daily Cash: Expense Tracker",
    description:
      "A Flutter expense tracking app for recording daily cash flow, with a deployed web demo.",
    tech: ["Dart", "Flutter", "Web"],
    category: "Full Stack",
    color: "teal",
    live: "https://daily-cash-gamma.vercel.app",
    github: "https://github.com/TakbirZaman/Daily-Cash",
    store: "https://takbirzaman.gumroad.com/l/daily-cash",
    featured: false,
  },
  {
    title: "PulseCheck: URL Monitor",
    description:
      "A URL monitoring service built with Laravel that checks endpoints and sends email alerts when something goes down.",
    tech: ["Laravel", "PHP", "MySQL"],
    category: "Backend",
    color: "indigo",
    live: null,
    github: "https://github.com/TakbirZaman/PulseCheck",
    featured: false,
  },
  {
    title: "SocialNest: Social Network",
    description:
      "A social networking application built with a PHP backend and React front end.",
    tech: ["PHP", "React", "JavaScript"],
    category: "Full Stack",
    color: "teal",
    live: null,
    github: "https://github.com/TakbirZaman/SocialNest",
    private: true,
    featured: false,
  },
  {
    title: "ConnectHub: Social Platform",
    description:
      "A role-based social media platform built with an MVC architecture using PHP and MySQL.",
    tech: ["PHP", "MySQL", "MVC"],
    category: "Full Stack",
    color: "teal",
    live: null,
    github: "https://github.com/TakbirZaman/ConnectHub",
    featured: false,
  },
  {
    title: "Computer Vision & Pattern Recognition",
    description:
      "Coursework in computer vision and pattern recognition using OpenCV and PyTorch, covering detection and classification experiments.",
    tech: ["Python", "OpenCV", "PyTorch", "Jupyter"],
    category: "AI/ML",
    color: "violet",
    live: null,
    github: "https://github.com/TakbirZaman/Computer-Vision-Pattern-Reconization",
    featured: false,
  },
  {
    title: "Student Attendance Management",
    description:
      "A student attendance management system built with C# and .NET using a clean architecture layout.",
    tech: ["C#", ".NET", "Clean Architecture"],
    category: "Full Stack",
    color: "indigo",
    live: null,
    github: "https://github.com/TakbirZaman/Student_Attendance_Management",
    featured: false,
  },
  {
    title: "Face Recognition System",
    description:
      "A face detection and recognition system using YuNet for detection and SFace for recognition.",
    tech: ["Python", "OpenCV", "YuNet", "SFace"],
    category: "AI/ML",
    color: "violet",
    live: null,
    github: "https://github.com/TakbirZaman/face-recognition-system",
    featured: false,
  },
  {
    title: "Energy Anomaly Detection",
    description:
      "An energy consumption anomaly detection project using LSTM networks in PyTorch.",
    tech: ["Python", "PyTorch", "LSTM", "Anomaly Detection"],
    category: "AI/ML",
    color: "violet",
    live: null,
    github: "https://github.com/TakbirZaman/energy-anomaly-ml",
    featured: false,
  },
  {
    title: "Indoor Hospital Management",
    description:
      "A hospital management database for patients, doctors, admissions, and billing.",
    tech: ["SQL", "Database Design", "MySQL"],
    category: "Backend",
    color: "indigo",
    live: null,
    github: "https://github.com/TakbirZaman/Indoor-Hospital-Management",
    featured: false,
  },
  {
    title: "Online Job Management Portal",
    description:
      "A Java desktop application for job management, task assignment, and tracking.",
    tech: ["Java", "Desktop", "OOP"],
    category: "Systems",
    color: "indigo",
    live: null,
    github: "https://github.com/TakbirZaman/Online-Job-Management-Portal",
    featured: false,
  },
  {
    title: "Turf Football: 6v6 Browser Game",
    description:
      "A browser-based 6v6 football game built with HTML5 Canvas and JavaScript.",
    tech: ["JavaScript", "HTML5 Canvas", "Game Dev"],
    category: "Game Dev",
    color: "amber",
    live: null,
    github: "https://github.com/TakbirZaman/turf-football",
    featured: false,
  },
  {
    title: "AI Email Auto-Responder",
    description:
      "An AI-powered email assistant that uses OpenRouter LLMs to generate context-aware email replies.",
    tech: ["Python", "LLM", "OpenRouter", "Automation"],
    category: "Automation",
    color: "amber",
    live: null,
    github: "https://github.com/TakbirZaman/Email-auto-responder",
    agensi: "https://www.agensi.io/skills/ai-email-auto-responder-n8n",
    featured: false,
  },
  {
    title: "Interactive 3D Portfolio",
    description:
      "An interactive 3D portfolio website built with TypeScript, with a live deployment.",
    tech: ["TypeScript", "3D", "React"],
    category: "Front End",
    color: "teal",
    live: "https://takbir-3d-portfolio.vercel.app",
    github: "https://github.com/TakbirZaman/Takbir-3D-Portfolio",
    featured: false,
  },
  {
    title: "Phishing Link Detector",
    description:
      "A Python project for detecting phishing links.",
    tech: ["Python", "Security", "Machine Learning"],
    category: "AI/ML",
    color: "violet",
    live: null,
    github: "https://github.com/TakbirZaman/Phishing-link-detector",
    featured: false,
  },
  {
    title: "MR-KGAT Ablation Study: Drug Side-Effect Prediction",
    description:
      "Supplementary code for a journal manuscript: eight notebooks isolating each MR-KGAT innovation — K-Bins degree stratification, a 3-channel multi-relation graph, and relation-aware graph attention — in leave-one-out and single-innovation configurations for drug side-effect prediction on a knowledge graph. Dataset and code are public (CC0/MIT) with a Zenodo DOI.",
    tech: ["Python", "PyTorch", "Knowledge Graphs", "Graph Attention", "Jupyter"],
    category: "AI/ML",
    color: "violet",
    live: null,
    github: "https://github.com/TakbirZaman/mr-kgat-ablation-study",
    featured: false,
  },
];

export const research = [
  {
    title: "Sentiment-Based Product Grouping",
    description: "Cleaned and tokenised Amazon product reviews in R, built TF-IDF features, and reduced them with PCA. Compared K-means, hierarchical clustering, and DBSCAN, choosing DBSCAN for the final sentiment-based product groups.",
    tags: ["R", "NLP", "TF-IDF", "PCA", "DBSCAN", "K-means"],
    metrics: { language: "R", vectorizer: "TF-IDF", reduction: "PCA", method: "DBSCAN" },
    status: "Research Project",
    icon: "🛍️",
  },
  {
    title: "Explainable Osteoporosis Detection System",
    description: "Developed an osteoporosis detection model using DenseNet121 and SE attention. Used Grad-CAM to visualize the image regions contributing to each prediction.",
    tags: ["DenseNet121", "Grad-CAM", "XAI"],
    metrics: { architecture: "DenseNet121", explanation: "Grad-CAM" },
    status: "Research Project",
    icon: "🩻",
  },
  {
    title: "Waste Image Classification Using EfficientNet-B3",
    description: "Compared image classification architectures on a shared waste dataset using transfer learning with EfficientNet-B3.",
    tags: ["EfficientNet-B3", "Transfer Learning"],
    metrics: { architecture: "EfficientNet-B3", approach: "Transfer learning" },
    status: "Research Project",
    icon: "♻️",
  },
  {
    title: "Brain Tumor Segmentation & Classification",
    description: "Developed a deep learning model for brain tumor segmentation and classification in MRI scans.",
    tags: ["Deep Learning", "MRI"],
    metrics: { modality: "MRI", task: "Classification + segmentation" },
    status: "Research Project",
    icon: "🧠",
  },
  {
    title: "Heterogeneous Graph Attention Networks for Link Prediction",
    description: "Thesis research applying heterogeneous graph attention and BPR-based link prediction to a multi-relational drug knowledge graph, for adverse drug reaction discovery.",
    tags: ["Knowledge Graphs", "Link Prediction", "Graph Attention", "BPR"],
    metrics: { approach: "HGAT", task: "Link prediction" },
    status: "Thesis Research",
    icon: "🧬",
  },
];

export const achievements = [
  "Dean's Award (2×)",
  "Cisco IT Essentials Certification",
];
