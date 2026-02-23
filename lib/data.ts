export const siteConfig = {
  name: "Sandeep Kumar",
  title: "AI-Native HR Tech Architect",
  tagline: "Engineering the AI Layer of Enterprise HR",
  description:
    "HR Tech Product Leader with 16+ years architecting multi-platform HRMS ecosystems, deploying AI agents, and driving enterprise transformation at scale across global organizations.",
  email: "sandeep.kumar2600@gmail.com",
  phone: "+91 9911495149",
  location: "Gurgaon, India",
  linkedin: "https://linkedin.com/in/hrsandeepk",
  url: "https://sandeepkumar.tech",
};

export const positioningStatement =
  "16+ years engineering the invisible infrastructure that connects people systems at scale — from orchestrating 10-platform HRMS ecosystems across continents to deploying multi-agent AI architectures with local LLMs. Operating at the intersection of enterprise transformation, intelligent automation, and human-centered system design.";

export const brandPillars = [
  {
    title: "Multi-System Orchestration",
    description:
      "Architecting unified HR tech ecosystems across 7–10 concurrent platforms, enabling seamless data flow across borders and business units for organizations of 1,000–5,000+ employees.",
    metric: "7–10 Platforms",
    icon: "layers" as const,
  },
  {
    title: "AI-First Automation",
    description:
      "Deploying AI agents, LLM-powered workflows, N8N automation, and MCP server integrations that eliminate manual HR operations and deliver 24/7 intelligent employee experiences.",
    metric: "24/7 AI-Powered",
    icon: "brain" as const,
  },
  {
    title: "Enterprise Transformation at Scale",
    description:
      "Driving measurable outcomes with 95%+ system adoption in 120 days, 60% reduction in hiring TAT, and governance frameworks across multi-country implementations.",
    metric: "95%+ Adoption",
    icon: "trending-up" as const,
  },
];

export const experiences = [
  {
    role: "Consultant – People Tech & AI Agents",
    company: "Independent | HouseEazy | Univest",
    period: "Aug 2025 – Present",
    type: "current" as const,
    summary:
      "Building next-generation HR AI infrastructure — multi-agent recruitment systems, voice AI hiring, and Human+AI orchestration models.",
    highlights: [
      "Architecting OpenClaw AI Agent for recruitment using multi-agent orchestration with Ollama + Kimi K2.5 LLM running locally",
      "Launched AI-powered Voice Agent for bulk hiring — reduced hiring TAT by 60%",
      "Built N8N workflow automation agents for end-to-end HR process optimization",
      "Integrating MCP servers with HRIS systems for ChatGPT ↔ HR platform connectivity",
      "Designed Human + AI orchestration model for 24/7 HR support delivery",
      "Implemented Zimyo HRMS end-to-end for Univest — live in 4 months",
    ],
    metrics: ["60% TAT Reduction", "Multi-Agent Architecture", "4-Month Go-Live"],
    platforms: ["Ollama", "N8N", "MCP", "ChatGPT API", "GreytHR", "Zimyo", "Hunar.ai", "Vapi AI"],
  },
  {
    role: "AVP - Human Resources (HR Tech & Operations)",
    company: "Otipy (Crofarm Agritech)",
    period: "Jan 2022 – Aug 2025",
    type: "leadership" as const,
    summary:
      "Led full-stack HR tech transformation for 1,000+ employees — multi-system integrations, real-time analytics, and AI-driven automation.",
    highlights: [
      "Implemented Flexiele HRMS for 1,000+ employees with RazorpayX payroll, ESSL biometric, and BI integrations",
      "Built real-time analytics dashboards — 'Insight Series' & 'Know Your Metrics' — for strategic decision-making",
      "Deployed AI onboarding chatbot reducing new-hire query resolution by 40%",
      "Achieved 95% system adoption within 120 days through structured change management",
      "Automated HR workflows (offer letters, F&F, compliance) reducing manual effort by 30%",
      "Designed data-driven HRBP Scorecard for performance benchmarking",
    ],
    metrics: ["1,000+ Employees", "95% Adoption in 120 Days", "40% Query Reduction", "30% Effort Reduction"],
    platforms: ["Flexiele", "RazorpayX", "ESSL", "Google Analytics", "Captia ESOP"],
  },
  {
    role: "Associate Director - HR (HR Tech Transformation Lead)",
    company: "WhiteHat Jr (Byju's Group)",
    period: "Apr 2021 – Jan 2022",
    type: "global" as const,
    summary:
      "Led multi-country HR tech transformation across India, Brazil, and Mexico — deploying Darwinbox, AI chatbots, and global data pipelines.",
    highlights: [
      "Implemented Darwinbox HRMS across 3 countries for 1,500+ employees in GBS model",
      "Built AI-Powered Self-Service Chatbot (Leena AI) integrated with Darwinbox API, payroll, and recruitment",
      "Created WhatsApp bot for exit employees — payslips, Form 16, experience letters",
      "Built Slack bot for channel-based HR information and policy guidance",
      "Deployed global data pipeline with automated validation — 85% reduction in discrepancies",
      "Launched Amber AI-powered Pulse tool for sentiment analysis and risk identification",
    ],
    metrics: ["3 Countries", "1,500+ Employees", "85% Fewer Discrepancies", "6-Member Tech Ops Team"],
    platforms: ["Darwinbox", "Leena AI", "Amber AI", "ADP", "Slack", "WhatsApp API"],
  },
  {
    role: "Country HR Manager (HR Tech Setup & Migration Lead)",
    company: "Majid Al Futtaim (Carrefour Tech Centre)",
    period: "Dec 2019 – Mar 2021",
    type: "enterprise" as const,
    summary:
      "Established GCC from ground zero — led SuccessFactors implementation and cross-border integration architecture connecting India and Dubai systems.",
    highlights: [
      "Set up Carrefour's GCC in India from scratch — HRIS migration from Dubai",
      "Implemented SAP SuccessFactors (Employee Central, Performance, Compensation) for 200+ employees",
      "Designed integration architecture connecting SuccessFactors with Dubai payroll, ERP, and compliance platforms",
      "Partnered with Dubai HR/IT for API development and cross-border data pipeline deployment",
      "Established governance framework with SLAs, KPIs, quarterly audits, and security protocols",
    ],
    metrics: ["GCC Setup from Zero", "Cross-Border Integration", "UAE + India Compliance"],
    platforms: ["SAP SuccessFactors", "HONO.ai", "ERP Systems"],
  },
  {
    role: "Associate Director - HR (HRIS Implementation Lead)",
    company: "ShopClues.com",
    period: "Jun 2015 – Dec 2019",
    type: "scale" as const,
    summary:
      "Architected and deployed Keka HRMS for 2,000+ employees — built data integration layers, predictive models, and managed M&A tech integration.",
    highlights: [
      "Led end-to-end Keka HRMS implementation for 2,000+ employees across 10+ teams",
      "Architected data integration layer connecting HRMS with payroll, attendance, and analytics",
      "Built predictive models for headcount planning and attrition forecasting",
      "Automated HR workflows reducing processing time by 40%",
      "Managed seamless HR tech during M&A integration",
      "Achieved system adoption within 90 days",
    ],
    metrics: ["2,000+ Employees", "10+ Teams", "40% Faster Processing", "M&A Integration"],
    platforms: ["Keka", "Analytics Tools", "Payroll Systems"],
  },
  {
    role: "Senior Executive - HR",
    company: "Videocon Telecom",
    period: "Aug 2014 – Jun 2015",
    type: "foundation" as const,
    summary: "Managed SAP-based HRIS operations for 5,000+ employees — payroll, compliance, and system automation.",
    highlights: [
      "Supported payroll and compliance for 5,000+ employees on SAP",
      "Delivered HR automation for leave management and file systems",
    ],
    metrics: ["5,000+ Employees", "SAP HRIS"],
    platforms: ["SAP"],
  },
  {
    role: "HR Business Partner",
    company: "Tech Mahindra (vCustomer)",
    period: "Mar 2010 – Aug 2014",
    type: "foundation" as const,
    summary: "Managed PeopleSoft HRMS for 2,000+ employees — led system migration and analytics-driven retention.",
    highlights: [
      "Managed PeopleSoft Oracle HRMS for 2,000+ employees",
      "Led migration from in-house system (Ramp) to PeopleSoft",
      "Developed analytics-driven retention strategies — 10% attrition reduction",
    ],
    metrics: ["2,000+ Employees", "10% Attrition Reduction"],
    platforms: ["PeopleSoft Oracle"],
  },
];

export const aiProjects = [
  {
    title: "OpenClaw AI Agent",
    category: "Multi-Agent Recruitment",
    description:
      "Multi-agent AI system for HR recruitment using module-wise orchestration. Each agent handles a specific phase of the hiring pipeline — sourcing, screening, evaluation, and scheduling — coordinated through a central orchestration layer.",
    techStack: ["Ollama", "Kimi K2.5 LLM", "Multi-Agent Architecture", "Python"],
    impact: "Fully autonomous recruitment pipeline running locally without cloud dependency",
    status: "In Development",
    icon: "bot" as const,
  },
  {
    title: "Voice AI Hiring Agent",
    category: "Conversational AI",
    description:
      "AI-powered voice agent deployed for bulk sales hiring at HouseEazy. Conducts initial screening calls at scale, validates candidate interest, and performs basic eligibility assessment — all through natural voice conversation.",
    techStack: ["Hunar.ai", "Vapi AI", "ElevenLabs", "WhatsApp API"],
    impact: "60% reduction in hiring TAT, processing hundreds of candidates simultaneously",
    status: "Production",
    icon: "mic" as const,
  },
  {
    title: "Human + AI Orchestration Model",
    category: "Hybrid Intelligence",
    description:
      "A 24/7 HR support architecture that intelligently routes employee queries between AI agents and human experts based on complexity, sentiment, and context. AI handles 80% of routine queries; humans handle edge cases.",
    techStack: ["ChatGPT API", "N8N", "MCP Protocol", "HRIS Integration"],
    impact: "24/7 employee support with intelligent escalation and zero manual triage",
    status: "Active",
    icon: "users" as const,
  },
  {
    title: "N8N Workflow Automation Suite",
    category: "Process Automation",
    description:
      "Collection of automated HR workflow agents built on N8N — handling onboarding sequences, document generation, compliance checks, and cross-system data sync across the employee lifecycle.",
    techStack: ["N8N", "Webhooks", "API Integrations", "HRIS Connectors"],
    impact: "End-to-end automation of repetitive HR operations across multiple systems",
    status: "Production",
    icon: "workflow" as const,
  },
  {
    title: "MCP Server Integration Layer",
    category: "System Connectivity",
    description:
      "Integration of MCP (Model Context Protocol) servers with HRIS and internal systems, enabling direct ChatGPT connectivity to HR platforms — making HR data conversationally accessible to leadership.",
    techStack: ["MCP Protocol", "ChatGPT", "HRIS APIs", "Darwinbox", "GreytHR"],
    impact: "Natural language access to HR data and operations across platforms",
    status: "Active",
    icon: "plug" as const,
  },
  {
    title: "Leena AI Enterprise Chatbot",
    category: "Employee Self-Service",
    description:
      "Enterprise-wide AI chatbot integrated with Darwinbox API Studio, recruitment platforms, and payroll systems. Delivered unified self-service for 1,500+ employees across India, Brazil, and Mexico.",
    techStack: ["Leena AI", "Darwinbox API", "ADP Payroll", "Multi-language"],
    impact: "Unified self-service across 3 countries with automated query resolution",
    status: "Deployed",
    icon: "message-square" as const,
  },
];

export const architectureCapabilities = [
  {
    title: "Multi-Agent Orchestration",
    description:
      "Designing agent systems where specialized AI modules handle discrete tasks — sourcing, screening, scheduling, onboarding — coordinated through an intelligent orchestration layer that manages context, state, and handoffs.",
    elements: ["Agent Routing", "State Management", "Context Passing", "Fallback Chains"],
  },
  {
    title: "API Governance & Integration",
    description:
      "Building integration architectures that connect 7–10 HR platforms simultaneously — HRMS, payroll, ATS, biometric, compliance — with standardized API contracts, rate limiting, and error handling.",
    elements: ["API Contracts", "Rate Limiting", "Error Handling", "Data Validation"],
  },
  {
    title: "Data Pipeline Architecture",
    description:
      "Designing cross-border data pipelines that consolidate global HR data — recruitment, performance, compensation, compliance — with automated validation that reduced discrepancies by 85%.",
    elements: ["ETL Pipelines", "Cross-Border Sync", "Automated Validation", "Real-Time Dashboards"],
  },
  {
    title: "LLM Operationalization",
    description:
      "Running local LLMs (Ollama + Kimi K2.5) for HR use cases — maintaining data privacy, reducing cloud costs, and enabling rapid iteration on domain-specific models without vendor lock-in.",
    elements: ["Local LLM Deployment", "Prompt Engineering", "Fine-Tuning Pipelines", "Privacy Controls"],
  },
];

export const operatingModel = [
  {
    title: "Human in the Loop",
    description:
      "AI handles routine operations while humans govern exceptions, strategy, and empathy-requiring interactions. Every automation has a human escalation path.",
    metric: "80/20 AI-to-Human ratio",
  },
  {
    title: "Automation-First Design",
    description:
      "Every HR process is designed with automation as the default state. Manual intervention is the exception, not the rule. Systems are built to be self-healing.",
    metric: "30-40% effort reduction",
  },
  {
    title: "System Governance",
    description:
      "SLAs, KPIs, quarterly audits, vendor management, access controls, and security protocols ensuring every platform operates within defined boundaries.",
    metric: "< 5% error rate at go-live",
  },
  {
    title: "Measurable Adoption",
    description:
      "Structured change management with training programs, stakeholder workshops, and governance frameworks. Adoption isn't optional — it's engineered.",
    metric: "95% adoption in 120 days",
  },
];

export const recognition = [
  {
    title: "Leader of the Month",
    organization: "Otipy",
    year: "2024",
    description: "Recognized for driving HR tech transformation and operational excellence.",
  },
  {
    title: "People Matters SME HR Award",
    organization: "People Matters",
    year: "2023",
    description: "Awarded for HR tech automation innovation — building AI-driven systems that redefined SME HR operations.",
  },
  {
    title: "Top HR Minds India",
    organization: "World HRD Congress",
    year: "2019",
    description: "Featured among India's top HR technology leaders for systems thinking and enterprise-scale implementations.",
  },
];

export const technicalSkills = {
  "HRMS Platforms": [
    "SAP SuccessFactors",
    "Darwinbox",
    "Keka",
    "Flexiele",
    "PeopleSoft Oracle",
    "GreytHR",
    "Zimyo",
  ],
  "AI & LLM": ["ChatGPT API", "Ollama", "Vapi AI", "ElevenLabs", "Perplexity", "Google Gemini", "MCP Protocol"],
  "Integration & Automation": ["N8N", "API Integration", "Webhooks", "WhatsApp API", "Slack Bots", "Biometrics"],
  "Data & Analytics": ["SQL", "Python", "Power BI", "Tableau", "Metabase", "Google Analytics"],
};

export const education = [
  {
    degree: "Post Graduate in Human Resource Management",
    institution: "XLRI Jamshedpur",
  },
  {
    degree: "Bachelor of Commerce (B.Com)",
    institution: "Bhagalpur University",
  },
];

export const navItems = [
  { label: "About", href: "#about" },
  { label: "AI Lab", href: "#ai-lab" },
  { label: "Transformations", href: "#transformations" },
  { label: "Architecture", href: "#architecture" },
  { label: "Recognition", href: "#recognition" },
  { label: "Contact", href: "#contact" },
];
