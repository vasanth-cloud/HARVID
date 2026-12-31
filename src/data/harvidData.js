export const companyDetails = {
  name: "HARVID(India)",
  tagline: "AI agents that get work done",
  description: "HARVID(India) builds AI agents, MCP integrations and agentic workflows for businesses, along with the websites and software around them.",
  contact: {
    email: "harvidtech@gmail.com",
    phone: "+916381901759",
    displayPhone: "+91 6381901759",
    whatsappNumber: "916381901759",
    whatsappLink: "https://wa.me/916381901759",
    address: "HARVID Tech Studio",
  }
};

// Web3Forms access key: delivers website enquiries to the inbox it was created for.
// It is meant to be used in the browser, so it is not a secret.
export const enquiryFormKey = "9f527487-5d44-4f4f-a785-0fd253f51737";

// Scripted scenarios for the hero demo. No real customer data.
export const agentScenarios = [
  {
    id: "support",
    label: "Support",
    request: "A customer says their order arrived damaged and wants a replacement.",
    steps: [
      { tool: "WhatsApp", text: "Read the message and the photo" },
      { tool: "Orders", text: "Found the order, delivered yesterday" },
      { tool: "Policy docs", text: "Damaged items qualify for a free replacement" },
      { tool: "Inventory", text: "Same item is in stock" }
    ],
    approval: "Send a replacement and reply to the customer?",
    result: "Replacement booked. Customer notified on WhatsApp."
  },
  {
    id: "sales",
    label: "Sales",
    request: "A new enquiry came in from the website overnight.",
    steps: [
      { tool: "Website", text: "Read the enquiry and requirements" },
      { tool: "CRM", text: "New contact, no earlier conversations" },
      { tool: "Price list", text: "Matched the request to two packages" },
      { tool: "Calendar", text: "Found a free slot tomorrow at 11:00" }
    ],
    approval: "Send the quote and offer the 11:00 call?",
    result: "Quote sent. Call offered and lead saved to the CRM."
  },
  {
    id: "accounts",
    label: "Accounts",
    request: "A supplier emailed an invoice that needs to be paid this week.",
    steps: [
      { tool: "Email", text: "Opened the attached PDF invoice" },
      { tool: "Purchase orders", text: "Items and quantities match the order" },
      { tool: "Tax check", text: "GST number and totals are consistent" },
      { tool: "Accounting", text: "Draft entry prepared" }
    ],
    approval: "Post the entry and schedule the payment?",
    result: "Entry posted. Payment scheduled for Friday."
  }
];

export const aiServicesData = [
  {
    id: "ai-agents",
    title: "AI agents",
    desc: "Agents that finish a task instead of only answering a question. They read the request, plan the steps, use your tools and report back.",
    example: "Handle support requests, follow up leads, process invoices"
  },
  {
    id: "mcp",
    title: "MCP servers",
    desc: "We connect AI to the systems you already run, using the open standard built for the job.",
    example: "Your CRM, database or ERP, usable by any agent"
  },
  {
    id: "agentic-workflows",
    title: "Agentic workflows",
    desc: "Several agents, each with one job, passing work between them. People step in where a decision matters.",
    example: "Research, draft, check, then ask for approval"
  },
  {
    id: "ai-engineering",
    title: "AI engineering",
    desc: "Already have a product? Our engineers add AI to it: assistants, search across your documents, and model integrations that are tested before your customers see them.",
    example: "An assistant inside your app that knows your own documents"
  }
];

export const mcpSystems = [
  "WhatsApp and email",
  "CRM and sales",
  "Billing and ERP",
  "Databases",
  "Files and documents",
  "Your own software"
];

export const softwareServicesData = [
  {
    id: "websites",
    title: "Websites",
    desc: "Fast, modern sites that explain what you do and bring in enquiries."
  },
  {
    id: "web-mobile-apps",
    title: "Web and mobile apps",
    desc: "Customer portals, dashboards and apps for iOS and Android."
  },
  {
    id: "business-software",
    title: "Business software",
    desc: "Billing, inventory, staff and operations tools shaped around how you work."
  },
  {
    id: "cloud-integration",
    title: "Cloud and integrations",
    desc: "Hosting, deployment and APIs that keep your systems talking to each other."
  }
];

export const processSteps = [
  {
    title: "Pick one job",
    desc: "We find a repetitive task that costs your team real time, and agree what a good result looks like."
  },
  {
    title: "Connect your tools",
    desc: "The agent gets access only to the systems it needs for that job."
  },
  {
    title: "Run with approval",
    desc: "It does the work, and your team approves each action before it goes out."
  },
  {
    title: "Give it more room",
    desc: "Once you trust the results, routine cases run on their own. Unusual ones still come to you."
  }
];

export const enquiryTopics = [
  "AI agent",
  "MCP integration",
  "Agentic workflow",
  "AI in my existing product",
  "Website",
  "Web or mobile app",
  "Business software",
  "Not sure yet"
];

export const teamData = [
  {
    name: "A. Vasanth",
    role: "Founder & AI Engineer",
    bio: "Leads engineering at HARVID, from AI agents and MCP integrations to the software and cloud systems behind them."
  },
  {
    name: "T. S. Padmesh",
    role: "Founder",
    focus: "Marketing & Growth Strategy",
    bio: "Leads marketing, business development and client relations, and is your first point of contact for a new project."
  },
  {
    name: "S. K. Surendar Ram",
    role: "AI Developer"
  }
];

export const caseStudiesData = [
  {
    id: "ai-automation-hub",
    title: "Enterprise AI Business Automation Engine",
    clientCategory: "Cloud SaaS & Corporate Operations",
    badge: "AI Platform",
    problem: "Corporate operations teams waste hundreds of manual hours extracting data from physical documents, routing customer requests, and compiling multi-department reports.",
    solution: "Created a multi-tenant AI automation hub featuring automated document OCR extraction, intelligent inquiry routing, and predictive executive reporting dashboards.",
    technologies: ["Python", "PyTorch / LLM", "FastAPI", "Docker", "PostgreSQL"],
    result: "10x faster document processing & 40% labor reduction",
    highlights: [
      "Automated Document Data OCR",
      "Predictive Revenue Forecasting",
      "Automated Workflow Triggers",
      "Sub-20ms Analytics Endpoints"
    ]
  },
  {
    id: "bar-club-os",
    title: "Bar & Club Operating System (Bar OS™)",
    clientCategory: "Hospitality & Nightlife Enterprise",
    badge: "Featured System",
    problem: "Nightclubs and high-volume bars suffer from stock inventory leakage, unverified VIP gate entry, and manual end-of-day peg/bottle sales reconciliation.",
    solution: "Engineered an integrated venue OS featuring VIP photo entry verification, real-time beverage stock receipt tracking, and automated POS closing sales peg/bottle tallying.",
    technologies: ["React", "FastAPI", "Python", "OpenCV / Face AI", "PostgreSQL"],
    result: "99.8% inventory accuracy & zero unauthorized entry",
    highlights: [
      "VIP Photo Entry Verification",
      "Peg & Bottle Stock Telemetry",
      "Daily POS Sales Tallying",
      "Staff Attendance & Advance Log"
    ]
  },
  {
    id: "gold-jewellery-os",
    title: "Gold & Jewellery Management System (Gold OS™)",
    clientCategory: "Jewellery Retail & Bullion Enterprise",
    badge: "Production System",
    problem: "Jewellery retailers struggle with complex karat/gram weight calculations, manual daily gold market rate updates, GST bill audits, and customer old-gold exchange tracking.",
    solution: "Developed a specialized retail management platform with automated live bullion rate sync, RFID tag barcode scanning, instant karat purity calculation, and GST invoice generation.",
    technologies: ["React", "Node.js", "Python", "PostgreSQL", "Thermal Print SDK"],
    result: "75% faster checkout billing & 100% audit accuracy",
    highlights: [
      "Live Bullion Rate Sync",
      "Karat & Gram Auto-Calculation",
      "RFID Barcode Billing",
      "GST Compliant Invoice Engine"
    ]
  }
];
