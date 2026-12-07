export const personalDetails = {
  name: "Udayanga Weerakoon",
  title: "Associate AI Engineer",
  tagline: "I build applied AI systems end to end: RAG pipelines, fine-tuned models, multi-agent apps and the evaluation needed to trust them.",
  location: "Kandy, Sri Lanka (open to Colombo)",
  status: "Open to Associate AI Engineer roles in Colombo or Kandy",
  email: "udayangaweerakoon212@gmail.com",
  github: "https://github.com/UdayangaWeearakoon",
  linkedin: "https://www.linkedin.com/in/udayanga-weerakoon-0b77a1269/",
  phone: "94764143047",
  about: [
    "Final-year BSc (Hons) IT undergraduate specialising in Data Science at SLIIT, with six months of industry experience at Sri Lanka Telecom building an LLM pipeline that classifies customer-care calls.",
    "I now work at FineBase Labs shipping a live Android app and Facebook game for a US client. I ship AI work as Python services with FastAPI, SQL databases and React / Next.js front ends.",
    "Seeking an Associate AI Engineer role. Available for full-time work in Colombo or Kandy.",
  ],
};

export const education = {
  degree: "BSc (Hons) in Information Technology",
  specialisation: "Specialising in Data Science",
  school: "SLIIT, Kandy Uni",
  years: "2023 – 2027 (expected)",
  grade: "CGPA 3.47, Dean's List twice",
};

export const experience = [
  {
    role: "Software Engineer",
    company: "FineBase Labs (Pvt) Ltd",
    period: "Oct 2026 – Present",
    stack: ["Flutter", "Next.js", "TypeScript", "Firebase", "Facebook Instant Games"],
    uses: ["Flutter", "Next.js", "TypeScript", "Firebase", "Cucumber (BDD)"],
    points: [
      "Two-person team that built The Speed Test, a daily automotive trivia game with prizes for AAMCO (USA), now live on Google Play and Facebook.",
      "Built most of the Next.js web version and the Facebook Instant Game, with server-side checks of Meta's signed player info and prize claim codes.",
      "Added Cloud Functions for Facebook sign-in, prize claims, email verification and password reset, and took the app through Google Play and Meta review to approval.",
      "Wrote BDD scenarios and end-to-end UI tests that run against Firebase emulators.",
    ],
  },
  {
    role: "AI Engineering Intern",
    company: "Sri Lanka Telecom PLC (SLT-MOBITEL)",
    period: "Mar 2026 – Sep 2026",
    stack: ["Python", "Gemini 2.5 Flash", "MySQL", "SQLAlchemy", "Pydantic"],
    uses: ["Python", "Gemini", "OpenRouter", "MySQL", "Structured outputs", "SQL"],
    points: [
      "Built an LLM pipeline that sorts customer-care call transcripts (English, Sinhala and Singlish) into 6 business-intent categories with a confidence score.",
      "Made it reliable: SHA-256 de-duplication, a MySQL job queue with row-level locks for parallel workers, and a dead-letter folder for failing transcripts.",
      "Validated every model reply against a Pydantic schema, retried malformed JSON with a stricter prompt, and used exponential backoff on API errors.",
      "Batched up to 5 transcripts per request and tracked token cost per call for the team's FastAPI + React dashboard.",
    ],
  },
];

export const research = {
  title: "FineBrain: Company Brain for AI Agents",
  label: "Final-year research · 2026 – Present",
  demo: "https://finebrain.vercel.app",
  results: [{
    caption: "Test cases the agent got right in all 8 tries (p = 0.0006)",
    rows: [
      { name: "With the skill", value: 100, display: "100%", tone: "pass" },
      { name: "Without it", value: 62.5, display: "62.5%", tone: "fail" },
    ],
    max: 100,
  }, {
    caption: "Recall on outdated skills, 131 skills from the ABCD dataset",
    rows: [
      { name: "Policy-version links", value: 1, display: "1.00", tone: "signal" },
      { name: "SKILLGUARD-style checks", value: 0, display: "0.00", tone: "muted" },
    ],
    max: 1,
  }],
  stack: ["Python", "FastAPI", "Next.js", "Claude API", "PostgreSQL", "Kafka", "Temporal", "AWS"],
  uses: ["Python", "FastAPI", "Next.js", "Claude", "Tool calling", "PostgreSQL", "AWS", "pass^k", "Bootstrap confidence intervals"],
  points: [
    "Group research platform that turns a company's documents, policies and agent runs into governed memory and runnable skills for AI agents. I own the Skills component.",
    "With an authored skill the agent passed all 8 runs per case (pass^8 = 1.0) against 0.625 without it, a gain of 37.5 points (p = 0.0006).",
    "Skillify: when a person marks an agent run as wrong, Claude drafts one minimal fix through tool calling, which a human must approve.",
    "Preregistered experiment over 131 skills from the ABCD dataset: linking skills to policy versions caught outdated skills with recall 1.00 vs 0.00 for SKILLGUARD-style checks.",
  ],
};

export const projects = [
  {
    title: "Real Estate Intelligence: Advanced RAG",
    description: "RAG over listings gathered by an async web crawler, comparing 5 chunking strategies. Corrective RAG plus a semantic cache answers repeat questions in under 500 ms instead of about 4 s.",
    tags: ["LangChain", "OpenAI", "Qdrant", "Playwright"],
    github: "https://github.com/UdayangaWeearakoon/Real-estate-intelligence-Context-Engineering",
    id: "real-estate-rag",
    steps: ["Crawl listings", "Chunk 5 ways", "Store in Qdrant", "Retrieve", "Grade the evidence", "Answer or serve from cache"],
    uses: ["LangChain", "RAG and Corrective RAG", "Qdrant", "Python"],
    result: {
      caption: "Time to answer a paraphrased repeat question",
      rows: [
        { name: "No cache", value: 4, display: "about 4 s", tone: "muted" },
        { name: "Semantic cache", value: 0.5, display: "under 0.5 s", tone: "signal" },
      ],
      max: 4,
    },
  },
  {
    title: "Operation Ledger Mind: RAG vs Fine-Tuning",
    description: "Compared hybrid-search RAG with a QLoRA fine-tuned Llama-3-8B on Uber's 10-K. Evaluation harness with ROUGE-L and LLM-as-a-Judge scored 4.5/5 on factual accuracy.",
    tags: ["LlamaIndex", "Weaviate", "Llama 3 QLoRA", "GPT-4o-mini"],
    github: "https://github.com/UdayangaWeearakoon/Operation-Ledger-Mind-RAG-System",
    id: "ledger-mind",
    steps: ["Parse the 10-K", "BM25 + vector search", "Fuse with RRF", "Re-rank", "Answer", "Judge vs fine-tuned Llama 3"],
    uses: ["LlamaIndex", "RAG and Corrective RAG", "QLoRA fine-tuning", "Llama 3", "Weaviate", "LLM-as-a-Judge", "ROUGE-L", "Python"],
    result: {
      caption: "Factual accuracy, LLM-as-a-Judge",
      rows: [{ name: "Score", value: 4.5, display: "4.5 / 5", tone: "signal" }],
      max: 5,
    },
  },
  {
    title: "Carbon Buy Window",
    description: "CodeFest Datathon 2026 finalist. Tested six business claims on carbon-price data, then built on what held up: a conformal prediction band with 86% out-of-sample coverage.",
    tags: ["scikit-learn", "FastAPI", "Next.js", "Statistics"],
    github: "https://github.com/UdayangaWeearakoon/Datathon-2026-FInecoders",
    id: "carbon-buy-window",
    steps: ["Test 6 business claims", "Drop what failed", "Fit a conformal band", "Serve in a web app"],
    uses: ["scikit-learn", "FastAPI", "Next.js", "Python"],
    result: {
      caption: "Out-of-sample coverage of the prediction band",
      rows: [
        { name: "Achieved", value: 86, display: "86%", tone: "signal" },
        { name: "Target", value: 80, display: "80%", tone: "muted" },
      ],
      max: 100,
    },
  },
  {
    title: "Agentic Fashion Trend Prediction",
    description: "Multi-agent system (GPT-4o and Gemini) over 10k+ social-media posts from the Meta Graph API, with an async FastAPI backend and real-time trend alerts over Server-Sent Events.",
    tags: ["FastAPI", "PostgreSQL", "GPT-4o", "Gemini"],
    github: "https://github.com/UdayangaWeearakoon/fashion-backend",
    id: "fashion-trends",
    steps: ["Pull posts from Meta", "Store in PostgreSQL", "Agents analyse trends", "Check for bias", "Stream alerts"],
    uses: ["Multi-agent systems", "GPT-4o", "Gemini", "FastAPI", "PostgreSQL", "Python"],
  },
  {
    title: "Sinhala Call Analyzer",
    description: "Classifies Sinhala customer-care call transcripts by category and sentiment using XLM-RoBERTa embeddings and XGBoost, served through a FastAPI API with a React dashboard.",
    tags: ["XLM-RoBERTa", "XGBoost", "FastAPI", "React"],
    github: "https://github.com/UdayangaWeearakoon/sinhala_call_analyzer",
    id: "sinhala-call-analyzer",
    steps: ["Call transcript", "XLM-RoBERTa embeddings", "XGBoost classifier", "Category and sentiment", "Dashboard"],
    uses: ["FastAPI", "React", "Python"],
  },
  {
    title: "Sign Language Number Recognition",
    description: "Real-time recognition of hand signs for 1 to 5 from a webcam using MediaPipe landmarks and an SVM. 92.5% test accuracy, CPU only.",
    tags: ["MediaPipe", "scikit-learn", "Computer Vision"],
    github: "https://github.com/UdayangaWeearakoon/Hand-Guess",
    id: "sign-language",
    steps: ["Webcam frame", "MediaPipe hand landmarks", "Normalise", "SVM classifier", "Number 1 to 5"],
    uses: ["scikit-learn", "Python"],
    result: {
      caption: "Accuracy on a held-out test set",
      rows: [{ name: "Test accuracy", value: 92.5, display: "92.5%", tone: "signal" }],
      max: 100,
    },
  },
  {
    title: "ASCII Art Generator",
    description: "Overall winner, Synth Art Synergy 2024. A live webcam feed converted into ASCII art in real time in the browser.",
    tags: ["JavaScript", "HTML Canvas", "Real-time"],
    github: "https://github.com/UdayangaWeearakoon/AsciiArt",
    id: "ascii-art",
    steps: ["Webcam frame", "Shrink to a grid", "Brightness to characters", "Draw on canvas"],
    uses: ["JavaScript"],
    demo: "https://udayangaweearakoon.github.io/AsciiArt/",
  },
];

export const skills = [
  { category: "AI / LLM engineering", items: ["LangChain", "LlamaIndex", "RAG and Corrective RAG", "Multi-agent systems", "Tool calling", "Structured outputs", "QLoRA fine-tuning"] },
  { category: "Models and vector stores", items: ["GPT-4o", "Claude", "Gemini", "OpenRouter", "Llama 3", "Qdrant", "Weaviate"] },
  { category: "Evaluation and ML", items: ["LLM-as-a-Judge", "ROUGE-L", "pass^k", "Bootstrap confidence intervals", "scikit-learn", "LightGBM", "Pandas", "Power BI"] },
  { category: "Languages", items: ["Python", "SQL", "TypeScript", "JavaScript", "Java", "Kotlin", "R"] },
  { category: "Backend and web", items: ["FastAPI", "Next.js", "React", "Node.js", "Flutter", "PostgreSQL", "MySQL", "Supabase"] },
  { category: "Cloud and testing", items: ["AWS", "Firebase", "Vercel", "Docker", "Git", "pytest", "Vitest", "Cucumber (BDD)"] },
];

export const certifications = [
  { title: "Finalist (Top 10), CODEFEST AI Innovation Challenge 2026", issuer: "SLIIT", type: "Achievement" },
  { title: "Finalist (Top 8), CODEFEST Datathon 2026", issuer: "SLIIT", type: "Achievement" },
  { title: "Ranked 14th, SLIIT Xtreme 4.0", issuer: "IEEE Xtreme hackathon 2025", type: "Achievement" },
  { title: "Overall Winner, Synth Art Synergy 2024", issuer: "SLIIT Kandy Uni", type: "Achievement" },
  { title: "Dean's List (Y1S1 and Y2S1)", issuer: "SLIIT", type: "Achievement" },
  { title: "Qdrant Essentials", issuer: "Qdrant", type: "Certification" },
  { title: "Data Engineering on AWS: Foundations", issuer: "Amazon Web Services", type: "Certification" },
  { title: "AWS Cloud Practitioner (SimuLearn)", issuer: "Amazon Web Services", type: "Certification" },
  { title: "Python for Beginners", issuer: "University of Moratuwa", type: "Certification" },
];
