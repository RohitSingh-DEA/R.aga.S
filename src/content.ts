/**
 * Single source of truth for all portfolio content.
 * Every claim and metric here mirrors Rohit's latest resume
 * (RohitSingh_FDE_Platform.pdf, Dec 2026). Do not add metrics that are not on the resume.
 */

export const SITE_URL = "https://rohit-ai-hub.vercel.app";
export const RESUME_PATH = "/Rohit-Singh-Resume.pdf";

export type Accent = "cyan" | "violet" | "lime" | "amber";

export const profile = {
  name: "Rohit Singh",
  firstName: "ROHIT",
  lastName: "SINGH",
  initials: "RS",
  headline:
    "AI Forward Deployed Engineer | Agentic AI & MCP | GenAI Platforms & Enterprise Integration",
  summary:
    "AI Forward Deployed Engineer with 6+ years turning ambiguous business problems into shipped data and AI products. Currently building production agentic AI in a customer-facing role, from stakeholder discovery and solution design to deployment: MCP tool access, agent workflows over Salesforce and ERP, CI-gated evaluations, guardrails and observability.",
  tags: [
    { label: "Agentic AI & MCP", accent: "cyan" as Accent },
    { label: "GenAI Platforms", accent: "violet" as Accent },
    { label: "Microsoft Fabric", accent: "lime" as Accent },
  ],
  location: "Bengaluru, India",
  phone: "+91-9211344608",
  phoneHref: "tel:+919211344608",
  email: "rowhit.singh99@gmail.com",
  linkedin: "https://www.linkedin.com/in/rohit-singh-6921b8422",
  linkedinLabel: "linkedin.com/in/rohit-singh-6921b8422",
  domains: [
    "Collections & Receivables",
    "B2B SaaS",
    "Retail & E-commerce",
    "Healthcare Claims",
    "Media",
  ],
};

export const nav = [
  { id: "llm", label: "LLM Integration" },
  { id: "agentic", label: "Agentic & MCP" },
  { id: "fabric", label: "Fabric & BI" },
  { id: "outcomes", label: "Outcomes" },
  { id: "experience", label: "Experience" },
  { id: "tech", label: "Tech Map" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

export const llmPlatform = {
  eyebrow: "Enterprise LLM Integration",
  title: "Governed LLM platform work",
  intro:
    "Enterprise LLM integration, gateway patterns, guardrails, and evaluation — the four surfaces behind every deployment.",
  blocks: [
    {
      title: "Enterprise LLM Integration",
      accent: "cyan" as Accent,
      items: [
        "Agent workflows over Salesforce and ERP data through governed MCP tool access",
        "Production FastMCP server (streamable HTTP, token-verified auth) across Outlook, Teams, Jira and SharePoint via Microsoft Graph",
        "Teams natural-language-to-SQL assistant (OpenAI, FastAPI)",
        "MCP over Fabric REST APIs with Azure Service Principal auth",
      ],
    },
    {
      title: "LLM Gateway Patterns",
      accent: "violet" as Accent,
      items: [
        "Auth",
        "Rate limiting",
        "Routing",
        "Self-serve data observability workspace built in Aptean App Central (LLM gateway)",
      ],
    },
    {
      title: "Guardrails & Governed Tool Access",
      accent: "lime" as Accent,
      items: [
        "Guardrails and governed tool access for agent tooling",
        "Microsoft Entra ID, Service Principals, Managed Identities, OAuth",
        "PII & data privacy controls, GxP / SOX compliance",
        "Row-Level Security on governed semantic models",
      ],
    },
    {
      title: "Observability & Evaluation",
      accent: "amber" as Accent,
      items: [
        "Reusable CI-gated evaluation and observability harness (synthetic data, DuckDB, RAGAS)",
        "Agent quality gates standardized across engagements",
        "Post-deployment monitoring",
        "Data observability: refresh cadence, missed refreshes, row-count checks",
      ],
    },
  ],
};

export const agentic = {
  eyebrow: "Agentic Workflows & MCP",
  title: "Agents wired into real systems",
  intro:
    "MCP servers and agentic workflows deployed against Salesforce CRM, ERP, Microsoft Graph and Microsoft Fabric.",
  projects: [
    {
      org: "Aptean",
      title: "Collections Insights Agent",
      body: "Saved collectors 2 hours of repetitive manual work a day by automating collector digests and leadership reporting with agent workflows over Salesforce and ERP data (governed MCP tool access).",
    },
    {
      org: "Aptean",
      title: "Voice-to-action MCP server",
      body: "Shipped a production FastMCP server (streamable HTTP, token-verified authentication) that turns voice requests into actions across Outlook, Teams, Jira and SharePoint via Microsoft Graph.",
    },
    {
      org: "Aptean",
      title: "UDP Atlas — data observability",
      body: "Self-serve monitoring workspace in Aptean App Central (LLM gateway) showing refresh cadence, last refresh, missed refreshes and row-count checks, so tech and business users verify data without relying on platform engineering.",
    },
    {
      org: "Aptean",
      title: "Teams NL-to-SQL assistant",
      body: "Conversational data access: a Teams natural-language-to-SQL assistant (OpenAI, FastAPI) with Azure Bicep IaC and automated GitHub Actions CI/CD deployment.",
    },
    {
      org: "Aptean",
      title: "CI-gated evaluation & observability harness",
      body: "Standardized agent quality gates and post-deployment monitoring across engagements with a reusable harness (synthetic data, DuckDB, RAGAS).",
    },
    {
      org: "M-Files",
      title: "MCP server on Fabric REST APIs",
      body: "Piloted an MCP server (FastMCP over Fabric REST APIs, Azure Service Principal auth) connecting Claude to the data platform for AI-assisted SQL, pipeline automation and anomaly detection.",
    },
  ],
};

export const fabric = {
  eyebrow: "Microsoft Fabric & Power BI",
  title: "Certified data platforms at scale",
  intro:
    "Lakehouse medallion architecture, Direct Lake semantic models, and BI adoption across the business.",
  cards: [
    {
      title: "Fabric Lakehouse Medallion Architecture",
      body: "Unified fragmented reporting into one certified dataset with Git-integrated Dev-Test-Prod CI/CD, cutting dashboard build time ~60% and eliminating cross-report discrepancies.",
    },
    {
      title: "316-measure Direct Lake DAX model",
      body: "Governed semantic model with Row-Level Security powering a central KPI Hub for sales forecasting.",
    },
    {
      title: "AI on governed data",
      body: "MCP server pilot connecting Claude to the Fabric data platform for AI-assisted SQL, pipeline automation and anomaly detection.",
    },
    {
      title: "Real-time e-commerce ELT pipeline",
      body: "Python, SQL and REST APIs feeding dashboards adopted by 20+ stakeholders, cutting manual reporting 80%.",
    },
  ],
};

export const outcomes = {
  eyebrow: "Outcomes",
  title: "Measured business impact",
  stats: [
    { value: "2 hrs", label: "Daily manual work saved for collectors" },
    { value: "~60%", label: "Faster dashboard builds" },
    { value: "80%", label: "Less manual reporting" },
    { value: "22%", label: "Conversion lift (cohort / A-B testing)" },
    { value: "~12%", label: "Returns reduced via PDP/bundling fixes" },
    { value: "~15%", label: "Units-per-transaction increase" },
    { value: "40%", label: "Reporting cycles cut across SaaS/retail/media" },
    { value: "~10%", label: "Monthly logo churn cut" },
    { value: "20%", label: "Claims turnaround & patient wait times cut" },
    { value: "~15%", label: "Denial / resubmission reduction" },
  ],
};

export type Bullet = { lead?: string; text: string };

export const experience = {
  eyebrow: "Experience",
  title: "Five roles, one throughline",
  roles: [
    {
      title: "AI Forward Deployed Engineer",
      org: "Aptean (via ConnectiQ Technology Solutions)",
      dates: "Jun 2026 – Present",
      bullets: [
        {
          lead: "Business & design ownership:",
          text: "Lead a 0-to-1 agentic AI framework for a collections program spanning tens of millions in overdue invoices; ran stakeholder discovery to set scope, guardrails and success metrics, owning solution design through production deployment.",
        },
        {
          lead: "Collections Insights Agent:",
          text: "Saved collectors 2 hours of repetitive manual work a day by automating collector digests and leadership reporting with agent workflows over Salesforce and ERP data (governed MCP tool access), redirecting analyst time to grey-area accounts and the highest-value invoices, where follow-up moves the most cash.",
        },
        {
          lead: "UDP Atlas (data observability):",
          text: "Built a self-serve monitoring workspace in Aptean App Central (LLM gateway) for pipelines, notebooks and tables, showing refresh cadence, last refresh, missed refreshes and row-count checks.",
        },
        {
          lead: "Tool integration (MCP):",
          text: "Shipped a production FastMCP server (streamable HTTP, token-verified authentication) that turns voice requests into actions across Outlook, Teams, Jira and SharePoint via Microsoft Graph.",
        },
        {
          lead: "Conversational data access:",
          text: "Built a Teams natural-language-to-SQL assistant (OpenAI, FastAPI) with Azure Bicep IaC and automated GitHub Actions CI/CD deployment.",
        },
        {
          lead: "Evaluations & observability:",
          text: "Standardized agent quality gates and post-deployment monitoring across engagements with a reusable, CI-gated evaluation and observability harness (synthetic data, DuckDB, RAGAS).",
        },
      ] as Bullet[],
    },
    {
      title: "Analytics Engineer",
      org: "M-Files (Metadata Development & Services India LLP)",
      dates: "Nov 2025 – Apr 2026",
      bullets: [
        {
          lead: "Platform foundation:",
          text: "Cut dashboard build time ~60% and eliminated cross-report discrepancies by unifying fragmented reporting into one certified dataset on a Fabric Lakehouse (Medallion, Git-integrated Dev-Test-Prod CI/CD).",
        },
        {
          lead: "Decision layer:",
          text: "Delivered a governed semantic model (316-measure Direct Lake DAX, Row-Level Security) powering a central KPI Hub for sales forecasting.",
        },
        {
          lead: "AI on governed data:",
          text: "Piloted an MCP server (FastMCP over Fabric REST APIs, Azure Service Principal auth) connecting Claude to the data platform for AI-assisted SQL, pipeline automation and anomaly detection.",
        },
      ] as Bullet[],
    },
    {
      title: "Manager – Data Analytics",
      org: "Nicobar Design Pvt. Ltd",
      dates: "Apr 2024 – Mar 2025",
      bullets: [
        { text: "Cut manual reporting 80% with a real-time e-commerce ELT pipeline (Python, SQL, REST APIs) and dashboards adopted by 20+ stakeholders." },
        { text: "Lifted conversion 22% by fixing checkout friction found through cohort analysis and A/B testing." },
        { text: "Cut returns ~12% and raised units per transaction ~15% through returns and basket analytics driving PDP and bundling fixes." },
      ] as Bullet[],
    },
    {
      title: "Analytics Consultant",
      org: "Upwork (Remote, Global Clients)",
      dates: "Mar 2023 – Mar 2024",
      bullets: [
        { text: "Cut reporting cycles 40% by scoping and delivering attribution, churn and ARPU analytics directly with SaaS, retail and media clients." },
        { text: "Reduced a SaaS client's monthly logo churn ~10% with early-warning segmentation that also surfaced upsell cohorts and lifted expansion revenue." },
      ] as Bullet[],
    },
    {
      title: "Power BI Developer",
      org: "Oxania Healthcare Pvt. Ltd",
      dates: "Jan 2019 – Feb 2023",
      bullets: [
        { text: "Cut claims turnaround and patient wait times 20% each with 10+ BI dashboards across claims and ED operations." },
        { text: "Cut denial/resubmission rates ~15% and recovered billing revenue leakage through claims-denial analytics." },
      ] as Bullet[],
    },
  ],
};

export const techMap = {
  eyebrow: "Tech Map",
  title: "Skills across the stack",
  groups: [
    {
      title: "Agentic AI & Protocols",
      accent: "cyan" as Accent,
      skills: ["AI Agents", "Agent Orchestration", "MCP (Model Context Protocol)", "FastMCP", "Tool/Function Calling", "RAG", "Prompt Engineering", "Claude / Anthropic API", "OpenAI API", "Azure AI Foundry"],
    },
    {
      title: "Evaluation, Governance & Identity",
      accent: "violet" as Accent,
      skills: ["Agent Evaluation (RAGAS)", "CI-Gated Evals", "Guardrails", "Observability & Monitoring", "PII & Data Privacy Controls", "GxP/SOX Compliance", "Microsoft Entra ID", "Service Principals", "Managed Identities", "OAuth"],
    },
    {
      title: "Data & Integration",
      accent: "lime" as Accent,
      skills: ["Microsoft Fabric", "Lakehouse", "OneLake", "Direct Lake", "Medallion Architecture", "Delta Lake", "DuckDB", "Power BI", "DAX", "Row-Level Security", "Salesforce", "ERP", "Microsoft Graph"],
    },
    {
      title: "Cloud & Platform",
      accent: "amber" as Accent,
      skills: ["AWS (Lambda, S3, DynamoDB)", "Azure Data Factory", "Azure Bicep IaC", "LLM Gateway Patterns", "GitHub Actions CI/CD", "Git", "Vercel"],
    },
    {
      title: "Languages & APIs",
      accent: "cyan" as Accent,
      skills: ["Python", "FastAPI", "PySpark", "Pandas", "Advanced SQL / T-SQL", "REST APIs"],
    },
    {
      title: "Delivery",
      accent: "violet" as Accent,
      skills: ["Customer-Facing Delivery", "Stakeholder Discovery", "Scoping", "Solution Design", "Pilot-to-Production", "A/B Testing", "Funnel & Cohort Analytics"],
    },
  ],
  familiar: {
    title: "Familiar with",
    skills: ["Amazon Bedrock & Guardrails", "AgentCore", "ECS", "EKS", "API Gateway", "LiteLLM", "Strands", "LangChain", "LangGraph", "A2A"],
  },
};

export type Credential = {
  title: string;
  issuer: string;
  detail: string;
  link?: { href: string; label: string };
};

export const credentials = {
  eyebrow: "Credentials",
  title: "Certifications & education",
  intro: "Expand each credential for detail.",
  items: [
    {
      title: "AI Fluency & Claude Certification",
      issuer: "Anthropic — certified",
      detail: "AI Fluency & Claude certification issued by Anthropic.",
    },
    {
      title: "micro1 Certified — AI Interview",
      issuer: "micro1 — December 10, 2026",
      detail: "Certified for an outstanding performance during micro1's AI interview.",
      link: { href: "/certs/micro1-certificate.jpg", label: "View certificate" },
    },
    {
      title: "DP-600 Microsoft Fabric Analytics Engineer Associate",
      issuer: "Course completed / exam scheduled",
      detail: "Microsoft Fabric Analytics Engineer Associate certification track. Course completed, exam scheduled.",
    },
    {
      title: "B.Tech Computer Science",
      issuer: "Noida International University, 2018",
      detail: "Bachelor of Technology in Computer Science.",
    },
  ] as Credential[],
};

export const contact = {
  titleStart: "Let’s build ",
  titleAccent: "governed AI",
  titleEnd: " that ships",
};
