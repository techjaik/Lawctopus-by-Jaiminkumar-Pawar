import { 
  ShieldCheck, 
  FileText, 
  Briefcase, 
  Code, 
  Cpu, 
  Users, 
  Zap, 
  Search, 
  Lock, 
  Scale, 
  BookOpen, 
  Percent 
} from "lucide-react";
import { 
  StatItem, 
  CourseMonth, 
  ContractCard, 
  FacultyMember, 
  FAQItem, 
  TestimonialItem, 
  AssignmentItem, 
  CareerMilestone 
} from "../types";

export const STATS: StatItem[] = [
  { number: 20000, suffix: "+", label: "Students Enrolled", mono: true },
  { number: 54,    suffix: "",  label: "Live Sessions",      mono: true },
  { number: 24,    suffix: "+", label: "Contracts Covered",  mono: true },
  { value: "∞",               label: "Lifetime Access",      mono: false },
];

export const WHY_CHOOSE_COURSE = [
  {
    title: "Bridging the Academia Gap",
    description: "Traditional law schools teach case law and academic theory. They do not teach how to draft. We focus entirely on transactional architecture — showing you how to translate business deals into airtight clauses.",
    metric: "100% Practical"
  },
  {
    title: "The Legal Freelancing Blueprint",
    description: "Drafting skills are useless if you cannot find clients. We dedicate a full module to building your online presence, creating high-converting Upwork proposals, setting hourly rates, and securing international clients.",
    metric: "Global Reach"
  },
  {
    title: "Line-by-Line Redlining Feedback",
    description: "Stop learning in a vacuum. Every assignment you submit is reviewed by practicing corporate lawyers. You receive detailed markup, redlines, and explanations on how your draft would perform in real negotiations.",
    metric: "Expert Redlines"
  }
];

export const MONTHS: CourseMonth[] = [
  {
    month: "Month 1",
    title: "Foundations & Structural Anatomy",
    focus: "Principles of the Indian Contract Act, structuring parties, defining terms, recitals, and drafting core operational clauses.",
    output: "Draft: Mutual Non-Disclosure Agreement & Letter of Intent"
  },
  {
    month: "Month 2",
    title: "Commercial & Business Agreements",
    focus: "Drafting Master Service Agreements (MSAs), Statements of Work (SOWs), payment terms, timelines, and deliverables.",
    output: "Draft: Master Service Agreement (MSA)"
  },
  {
    month: "Month 3",
    title: "Employment & HR Contracts",
    focus: "Drafting employment offers, executive agreements, non-compete covenants, intellectual property assignment, and termination clauses.",
    output: "Draft: Executive Employment Agreement with IP Assignment"
  },
  {
    month: "Month 4",
    title: "Technology & E-commerce Contracts",
    focus: "Structuring Software-as-a-Service (SaaS) agreements, service level agreements (SLAs), privacy policies, and terms of use.",
    output: "Draft: B2B SaaS Agreement with SLA Credits"
  },
  {
    month: "Month 5",
    title: "Boilerplates, Liability & Disputes",
    focus: "Deep dive into high-stakes clauses: Indemnification, Limitation of Liability, Force Majeure, and Dispute Resolution (Arbitration).",
    output: "Draft: Comprehensive Settlement & Mutual Release Agreement"
  },
  {
    month: "Month 6",
    title: "The Legal Freelancing Blueprint",
    focus: "Setting up Upwork, Fiverr, and Contra profiles. Finding international clients, writing proposals, pricing services, and invoicing.",
    output: "Draft: Complete Professional Client Proposal & Portfolio"
  }
];

export const CONTRACT_CARDS = [
  {
    icon: ShieldCheck,
    title: "Mutual Non-Disclosure Agreement",
    category: "Confidentiality",
    description: "Drafting terms to protect trade secrets, proprietary technology, and sensitive business discussions."
  },
  {
    icon: FileText,
    title: "Master Service Agreement (MSA)",
    category: "Commercial Operations",
    description: "The baseline contract governing long-term supplier-client relationships with variable statements of work."
  },
  {
    icon: Code,
    title: "B2B SaaS Agreement",
    category: "Technology Law",
    description: "Specifying data ownership, subscription rights, system availability, support SLAs, and usage limitations."
  },
  {
    icon: Cpu,
    title: "Intellectual Property Assignment",
    category: "Intellectual Property",
    description: "Ensuring clean, irrevocable transfer of code, designs, and inventions from developers to founders."
  },
  {
    icon: Users,
    title: "Shareholders Agreement (SHA)",
    category: "Corporate Finance",
    description: "Drafting drag-along, tag-along, pre-emptive rights, and board representation rules for equity rounds."
  },
  {
    icon: Briefcase,
    title: "Founder's Agreement",
    category: "Startup Law",
    description: "Addressing equity vesting, roles, intellectual property transfer, and dispute resolution for co-founders."
  },
  {
    icon: Scale,
    title: "Consultancy Agreement",
    category: "Employment Law",
    description: "Differentiating independent contractors from full-time employees to avoid severe misclassification penalties."
  },
  {
    icon: Lock,
    title: "Terms of Service & Privacy Policy",
    category: "E-Commerce",
    description: "Creating user agreements that comply with GDPR, CCPA, and regional data protection standards."
  }
];

export const ASSIGNMENTS: AssignmentItem[] = [
  {
    id: "assign-1",
    title: "NDA Redline Battle",
    description: "Analyze a heavily buyer-favored Non-Disclosure Agreement on behalf of a startup client. Redline the document to balance the obligations and limit the liability scope.",
    skillsAcquired: ["Redlining", "Issue spotting", "Liability limitation"],
    deliverable: "Word Document containing track-changes negotiation redlines"
  },
  {
    id: "assign-2",
    title: "MSA Payment Term Restructure",
    description: "Draft a complex milestone-based payment structure for a technology vendor, including cure periods, interest on late payments, and dispute mechanisms.",
    skillsAcquired: ["Commercial structures", "Payment protections", "Dispute mitigation"],
    deliverable: "Clean draft of MSA Article 4 (Fees & Payment)"
  },
  {
    id: "assign-3",
    title: "SaaS Uptime SLA Construction",
    description: "Structure a Service Level Agreement for a critical enterprise software tool. Draft the uptime metrics, reporting criteria, and service credit calculations.",
    skillsAcquired: ["Technical drafting", "Performance SLAs", "Client representation"],
    deliverable: "Schedule B (Service Levels) of a SaaS contract"
  },
  {
    id: "assign-4",
    title: "The International Upwork Proposal",
    description: "Review a live freelance contract post from an American startup looking for drafting support. Write a professional pitch, set pricing, and draft the engagement letter.",
    skillsAcquired: ["Freelance negotiation", "Client onboarding", "Pricing strategies"],
    deliverable: "Tailored cover letter, proposal structure, and retainer draft"
  }
];

export const FACULTY: FacultyMember[] = [
  {
    name: "Tanuja Shekhawat",
    photo: "/images/faculty/tanuja_v2.jpg",
    role: "Partner, Corporate & Tech Practice",
    experience: "11 years · Ex-Trilegal · Tech M&A & General Corporate",
    credential: "NALSAR Hyderabad · LL.M. Columbia Law School",
    bio: "Tanuja advises growth-stage startups and multinational technology firms on cross-border licensing, IP transfers, and corporate structuring. She regularizes commercial contracts for legal-tech enterprises."
  },
  {
    name: "Aditya Shrivastava",
    photo: "/images/faculty/aditya_v2.jpg",
    role: "Co-Founder, Lawctopus & Legal-Tech Instructor",
    experience: "9 years · Corporate Law Specialist",
    credential: "NUJS Kolkata · Certified Mediator",
    bio: "Aditya has trained over 5,000 legal professionals in practical contract drafting and commercial negotiations. He oversees Lawctopus' curriculum development, focusing on actionable career support."
  }
];


export const CAREER_SUPPORT: CareerMilestone[] = [
  {
    step: "Step 01",
    title: "Bespoke Portfolio Creation",
    description: "Compile your course drafting assignments into a digital portfolio. Prove your capability to prospective clients and law firms with clean, structured proof-of-work.",
    outcome: "Polished Drafting Portfolio"
  },
  {
    step: "Step 02",
    title: "Upwork & Freelance Optimization",
    description: "Step-by-step setup of your freelance profiles. Optimize your profile copy, list relevant legal tags, and establish a framework to attract premium, overseas contracts.",
    outcome: "Approved & Optimized Upwork Profile"
  },
  {
    step: "Step 03",
    title: "Client Acquisition System",
    description: "Learn client search tactics on LinkedIn, Twitter, and cold emailing. Draft compelling proposals that command fees of $50–$150/hour for specialized drafting.",
    outcome: "Client Outreach Strategy"
  },
  {
    step: "Step 04",
    title: "Lawctopus Placement Network",
    description: "Gain direct access to recruitment opportunities at Lawctopus' partner law firms, tech startups, and remote legal outsourcing firms.",
    outcome: "Exclusive Job Opportunities"
  }
];

export const AI_FEATURES = [
  {
    title: "Prism AI Platform",
    description: "Access our proprietary, legal-focused AI assistant that runs within your editor. It analyzes your draft in real-time, pointing out potential liability loops and recommending counter-drafts."
  },
  {
    title: "AI-Powered Drafting Live Workshop",
    description: "Learn how to write precise prompts to review, summarize, and outline contracts. We show you how to co-draft with Claude and ChatGPT without leaking confidential client data."
  },
  {
    title: "Exclusive Prompt Library",
    description: "Receive a library of 150+ pre-tested prompts tailored specifically for corporate law, nondisclosure agreements, commercial contracts, and freelance management."
  },
  {
    title: "Responsible AI & Ethics",
    description: "Understand the professional ethics of AI usage. Learn the legal boundaries of automated drafting, how to handle client confidentiality, and how to verify AI outputs."
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote: "The line-by-line feedback was a game-changer. I went from being unsure about boilerplate clauses to drafting a Series A investment agreement for a client. The instructors don't just point out errors; they explain the commercial rationale behind every change.",
    author: "Aditya Sen",
    designation: "In-House Counsel, Zephyr Tech",
    cohort: "Cohort 5 Graduate"
  },
  {
    quote: "I set up my Upwork profile during Month 6 and landed a retainer client from Delaware in two weeks. The freelancing blueprint gives you a systematic strategy that actually works in the real world. This course paid for itself before I even graduated.",
    author: "Shreya Deshmukh",
    designation: "Independent Legal Consultant",
    cohort: "Cohort 6 Graduate"
  },
  {
    quote: "Unlike university courses that focus heavily on theory, Lawctopus taught me how to write contracts. My portfolio helped me land an associate position at a top-tier corporate firm, beating out candidates with more senior academic degrees.",
    author: "Rohan Kapoor",
    designation: "Associate, Corporate Practice",
    cohort: "Cohort 4 Graduate"
  }
];

export const PRICING_DETAILS = {
  originalPrice: 24999,
  currentPrice: 14999,
  savings: 10000,
  features: [
    "54 Live Interactive Sessions",
    "6 Comprehensive Modular Portfolios",
    "Line-by-Line Redline Assignment Feedback",
    "24+ Commercial Contract Templates",
    "Prism AI Legal Editor Access (1 Year)",
    "Freelance Business Masterclass",
    "Job Placement & Partner Referrals",
    "Verified Digital Certificate of Mastery",
    "Lifetime Community Forum Membership"
  ]
};

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Do I need to be a qualified lawyer to join this course?",
    answer: "No. While the course is highly beneficial for practicing lawyers and law students, it is also designed to be accessible to startup founders, business operators, procurement professionals, and freelance contract managers who regularly handle commercial agreements."
  },
  {
    question: "How do the live sessions work? What if I miss one?",
    answer: "Live sessions are conducted every Saturday and Sunday. They focus on interactive drafting exercises, review of assignments, and guest lectures from industry partners. All sessions are recorded and uploaded to the student portal within 2 hours, with lifetime access."
  },
  {
    question: "What is the workload of the course?",
    answer: "You should expect to dedicate 6 to 8 hours per week. This includes attending or watching the weekly live sessions (3 hours) and completing the practical drafting assignments (3-5 hours)."
  },
  {
    question: "Who evaluates my assignments?",
    answer: "Your assignments are graded by practicing corporate lawyers and senior legal consultants who are part of Lawctopus' evaluative network. They use industry-standard redlines and track changes to provide comprehensive, granular feedback."
  },
  {
    question: "Is there a money-back guarantee?",
    answer: "Yes, we offer a 30-day money-back guarantee. If you attend the live sessions and submit the first month's assignment but feel the course doesn't match your goals, email us within 30 days of cohort start for a full refund."
  },
  {
    question: "Will I learn how to draft contracts under international laws?",
    answer: "The course covers universal contract structure and common law drafting principles (applicable in India, UK, USA, Canada, and Singapore). Month 6 specifically focuses on international freelance contracts, NDA structures, and SaaS agreements commonly used in cross-border tech transactions."
  },
  {
    question: "How does the placement support function?",
    answer: "We offer CV audits, LinkedIn optimization workshops, and mock interviews. We also share CV booklets of top graduates with our network of over 120 partner law firms, companies, and startups recruiting for legal and contracting roles."
  },
  {
    question: "Can I pay the fee in installments?",
    answer: "Yes, during checkout, you can select interest-free EMI options (3-month or 6-month installments) through our payment gateway partners using credit cards or select debit cards."
  },
  {
    question: "What is the Prism AI Platform?",
    answer: "Prism AI is our custom-trained legal drafting co-pilot. It is integrated into the web-based drafting environment you will use during the course. It helps you search definitions, check boilerplate consistency, and generate client-favorable or vendor-favorable alternatives."
  },
  {
    question: "When does the next cohort begin?",
    answer: "The upcoming cohort begins on August 15, 2026. Enrollment is capped at 120 participants to ensure quality review and line-by-line feedback for every student."
  }
];
