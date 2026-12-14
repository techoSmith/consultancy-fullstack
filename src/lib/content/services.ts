export type Service = {
  slug: string;
  title: string;
  icon: string;
  category: "Technology" | "Business hiring" | "Workforce" | "Advisory";
  summary: string;
  overview: string;
  provides: string[];
  audience: string[];
  approach: { title: string; text: string }[];
  benefits: string[];
  metaTitle: string;
  metaDescription: string;
};

/**
 * Service content is intentionally written around process and scope rather
 * than proof points. No volume, timeline or success-rate claims are made
 * until the company supplies verified figures.
 */
export const services: Service[] = [
  {
    slug: "it-recruitment",
    title: "IT Recruitment",
    icon: "Code2",
    category: "Technology",
    summary:
      "Specialist hiring for engineering, product, data, cloud and security roles.",
    overview:
      "Technology hiring rewards precision. We work with engineering leaders to understand the systems a candidate will actually touch, the depth expected in each area, and the trade-offs the team can live with. That brief becomes a practical screening standard rather than a keyword list.",
    provides: [
      "Role briefing built around your stack, team structure and delivery model",
      "Technical screening against agreed competency areas",
      "Shortlists with clear notes on strengths and open questions",
      "Coordination of interviews, feedback and offer conversations",
    ],
    audience: [
      "Product and SaaS companies building engineering teams",
      "IT services firms staffing client projects",
      "Enterprises modernising legacy platforms",
      "Startups hiring their first senior technologists",
    ],
    approach: [
      {
        title: "Understand the system, not just the stack",
        text: "We map the team, the architecture and the expectations for the role before sourcing begins.",
      },
      {
        title: "Screen for evidence",
        text: "Candidates are assessed on what they have built, owned and debugged, with gaps flagged honestly.",
      },
      {
        title: "Keep the loop short",
        text: "Structured feedback, consolidated interview scheduling and clear candidate communication.",
      },
    ],
    benefits: [
      "Shortlists that reflect real technical fit, not resume keywords",
      "Less interviewer time lost to unsuitable profiles",
      "Better candidate experience during a competitive search",
      "A documented hiring standard you can reuse for the next role",
    ],
    metaTitle: "IT Recruitment Services in India",
    metaDescription:
      "Technology recruitment for engineering, product, data, cloud and security roles. Structured screening and shortlists built around your stack and team.",
  },
  {
    slug: "non-it-recruitment",
    title: "Non-IT Recruitment",
    icon: "Briefcase",
    category: "Business hiring",
    summary:
      "Hiring support for finance, operations, sales, HR, admin and support functions.",
    overview:
      "Business functions keep an organisation running, yet these roles are often briefed in a hurry. We take the time to define what good performance looks like in the position, then look for people whose experience and working style match the reality of the team.",
    provides: [
      "Function-specific role briefs across finance, operations, sales and HR",
      "Market mapping of relevant candidates by city and industry",
      "Structured screening for skills, stability and role fit",
      "Interview coordination and offer follow-through",
    ],
    audience: [
      "Growing businesses adding their first specialist functions",
      "Enterprises filling replacement and expansion roles",
      "Shared services and back-office teams",
      "Sales organisations scaling regional coverage",
    ],
    approach: [
      {
        title: "Define performance, not just duties",
        text: "We agree on the outcomes the hire must deliver in the first six to twelve months.",
      },
      {
        title: "Screen for context",
        text: "Industry, team size, reporting structure and pace are all part of the fit assessment.",
      },
      {
        title: "Support the decision",
        text: "We help compare candidates on a consistent basis instead of gut feel alone.",
      },
    ],
    benefits: [
      "A clear, comparable view of candidates for similar-sounding roles",
      "Reduced time spent on profiles that do not match the working environment",
      "Consistent communication that protects your employer reputation",
      "Reusable role frameworks for repeat hiring",
    ],
    metaTitle: "Non-IT Recruitment Services in India",
    metaDescription:
      "Recruitment support for finance, operations, sales, HR, administration and customer-facing roles across Indian businesses.",
  },
  {
    slug: "executive-search",
    title: "Executive Search",
    icon: "Search",
    category: "Advisory",
    summary:
      "Confidential, research-led search for leadership and specialist senior roles.",
    overview:
      "Senior hires carry disproportionate risk. Executive search here means careful mapping of the market, discreet conversations with people who are not actively looking, and an honest assessment of every candidate against the mandate — including the ones you decide not to pursue.",
    provides: [
      "Mandate definition with the board or hiring sponsor",
      "Market mapping and confidential approach to passive candidates",
      "Leadership competency and motivation assessment",
      "Structured referencing and offer advisory",
    ],
    audience: [
      "Promoters and boards appointing functional heads",
      "Companies entering a new market or business line",
      "Organisations replacing a critical senior role",
      "Founders hiring their leadership team",
    ],
    approach: [
      {
        title: "Agree the mandate",
        text: "Scope, reporting line, decision rights and non-negotiables are documented before the search opens.",
      },
      {
        title: "Map the market",
        text: "We identify the organisations and individuals most relevant to the brief, not just the available pool.",
      },
      {
        title: "Assess and advise",
        text: "Candidates are presented with context, risks and a clear recommendation.",
      },
      {
        title: "Stay through the offer",
        text: "We support negotiation, notice-period planning and early integration conversations.",
      },
    ],
    benefits: [
      "Discreet handling of sensitive leadership mandates",
      "Access to candidates who are not on job boards",
      "A documented, defensible selection rationale",
      "Fewer late-stage surprises during notice and joining",
    ],
    metaTitle: "Executive Search Consultancy in India",
    metaDescription:
      "Confidential executive search for leadership and specialist senior roles, with market mapping, assessment and offer advisory.",
  },
  {
    slug: "permanent-staffing",
    title: "Permanent Staffing",
    icon: "UserCheck",
    category: "Workforce",
    summary:
      "Full-time hires placed with a focus on fit, stability and long-term contribution.",
    overview:
      "A permanent hire is a multi-year decision. Our permanent staffing work is designed around retention as much as filling the seat: realistic role briefs, honest conversations with candidates and a joining process that does not lose people at the final stage.",
    provides: [
      "Intake discussion and role calibration",
      "Sourcing across active and passive candidate channels",
      "Screening, shortlisting and interview coordination",
      "Offer management and joining follow-up",
    ],
    audience: [
      "Companies hiring for long-term headcount",
      "Teams replacing a departure at short notice",
      "Businesses expanding into a new location",
      "Organisations formalising their hiring process",
    ],
    approach: [
      {
        title: "Calibrate the role",
        text: "We align on must-haves, trainable gaps and realistic compensation before sourcing.",
      },
      {
        title: "Present the whole picture",
        text: "Candidates hear about the role, the team and the challenges, not just the highlights.",
      },
      {
        title: "Protect the joining",
        text: "Regular contact between offer and start date keeps both sides aligned.",
      },
    ],
    benefits: [
      "Better retention through honest expectation setting",
      "A shorter path from shortlist to accepted offer",
      "Consistent candidate communication under your brand",
      "Clear reporting on pipeline and outcomes",
    ],
    metaTitle: "Permanent Staffing Services in India",
    metaDescription:
      "Permanent recruitment and full-time staffing support focused on role fit, joining success and long-term retention.",
  },
  {
    slug: "contract-staffing",
    title: "Contract Staffing",
    icon: "FileClock",
    category: "Workforce",
    summary:
      "Project and fixed-term hiring for defined deliverables and time-bound needs.",
    overview:
      "Contract hiring works best when the assignment is clearly scoped and the commercial model is transparent. We help define the engagement, identify people who are comfortable working on contract terms, and keep the paperwork and communication moving so the project does not wait.",
    provides: [
      "Assignment scoping with duration and deliverable clarity",
      "Sourcing of contract-ready professionals",
      "Documentation coordination and compliance support",
      "Extension, conversion and exit planning",
    ],
    audience: [
      "Project-based technology and engineering teams",
      "Companies covering parental or medical leave",
      "Businesses testing a new function before committing headcount",
      "Organisations with seasonal or cyclical workload",
    ],
    approach: [
      {
        title: "Scope the assignment",
        text: "Deliverables, duration, working model and reporting are agreed in writing.",
      },
      {
        title: "Match to contract reality",
        text: "We are explicit about tenure, pay structure and conversion possibilities.",
      },
      {
        title: "Manage the lifecycle",
        text: "Extensions, performance conversations and exits are handled proactively.",
      },
    ],
    benefits: [
      "Workforce flexibility without long-term headcount commitment",
      "Faster mobilisation for time-critical projects",
      "Clear terms for both the client and the professional",
      "A single point of coordination for the engagement",
    ],
    metaTitle: "Contract Staffing Services in India",
    metaDescription:
      "Contract and fixed-term staffing for project-based, interim and leave-coverage hiring needs, with transparent engagement terms.",
  },
  {
    slug: "temporary-staffing",
    title: "Temporary Staffing",
    icon: "Clock",
    category: "Workforce",
    summary:
      "Short-term workforce support for peaks, events and seasonal demand.",
    overview:
      "Temporary staffing is a logistics problem as much as a recruitment one. We focus on availability, attendance reliability and quick onboarding so that temporary hires contribute from their first week rather than their third.",
    provides: [
      "Rapid sourcing for short-notice requirements",
      "Basic verification and documentation checks",
      "Onboarding and attendance coordination",
      "Replacement support if a placement does not work out",
    ],
    audience: [
      "Retail and e-commerce peak seasons",
      "Events, exhibitions and activations",
      "Warehouse and logistics operations",
      "Support functions with short-term backlogs",
    ],
    approach: [
      {
        title: "Confirm the shift reality",
        text: "Timings, location, transport and physical requirements are clarified upfront.",
      },
      {
        title: "Build an available pool",
        text: "We maintain contact with candidates who want short-term work in the target location.",
      },
      {
        title: "Keep attendance visible",
        text: "Daily coordination reduces no-shows and surfaces issues early.",
      },
    ],
    benefits: [
      "Faster coverage for short-notice requirements",
      "Reduced administrative load on your HR team",
      "Clear accountability for attendance and replacement",
      "Ability to scale the team up and down with demand",
    ],
    metaTitle: "Temporary Staffing Services in India",
    metaDescription:
      "Short-term and seasonal staffing support for retail, events, logistics and support operations, with fast mobilisation and coordination.",
  },
  {
    slug: "bulk-volume-hiring",
    title: "Bulk & Volume Hiring",
    icon: "Users",
    category: "Workforce",
    summary:
      "Structured hiring drives for large intakes without losing quality control.",
    overview:
      "Volume hiring fails when process design is treated as an afterthought. We build a drive plan around your location, language requirements and shift structure, then run sourcing, screening and scheduling as a single coordinated operation with daily visibility on progress.",
    provides: [
      "Drive planning, location strategy and timeline design",
      "High-volume sourcing and screening",
      "Group assessment and interview day coordination",
      "Offer, documentation and joining tracking",
    ],
    audience: [
      "Companies opening a new delivery centre",
      "BPO, support and field sales operations",
      "Retail chains preparing for peak season",
      "Manufacturing and logistics expansions",
    ],
    approach: [
      {
        title: "Design the drive",
        text: "We agree the intake number, screening criteria, assessment format and daily targets.",
      },
      {
        title: "Run a coordinated funnel",
        text: "Sourcing, screening and scheduling operate in parallel with shared tracking.",
      },
      {
        title: "Track joining, not just offers",
        text: "Daily reporting covers offers released, acceptances and confirmed joiners.",
      },
    ],
    benefits: [
      "A predictable plan for large intakes",
      "Consistent screening quality at volume",
      "Daily visibility for HR and business stakeholders",
      "Reduced drop-off between offer and joining",
    ],
    metaTitle: "Bulk & Volume Hiring Services in India",
    metaDescription:
      "Managed volume hiring drives for large intakes, including sourcing, screening, assessment coordination and joining tracking.",
  },
  {
    slug: "campus-recruitment",
    title: "Campus Recruitment",
    icon: "GraduationCap",
    category: "Workforce",
    summary:
      "Campus hiring programmes that connect you with early-career talent.",
    overview:
      "Campus hiring works best as a structured programme rather than a one-off visit. We help you plan institution selection, assessment content and offer management, and we keep candidates engaged between the offer and their joining date — the stage where most campus offers are lost.",
    provides: [
      "Campus and institution selection support",
      "Coordination of pre-placement talks and drives",
      "Aptitude and technical screening coordination",
      "Offer roll-out and pre-joining engagement",
    ],
    audience: [
      "Technology firms hiring graduate engineers",
      "Businesses building a trainee pipeline",
      "Shared services hiring for entry-level functions",
      "Organisations with structured management trainee programmes",
    ],
    approach: [
      {
        title: "Plan the calendar",
        text: "We align institution timelines with your joining dates and training plan.",
      },
      {
        title: "Standardise assessment",
        text: "Screening criteria are documented so every campus is evaluated consistently.",
      },
      {
        title: "Engage until joining",
        text: "Regular contact and clear onboarding information reduce offer drop-off.",
      },
    ],
    benefits: [
      "A steadier early-career pipeline",
      "Consistent evaluation across institutions",
      "Better conversion from offer to joining",
      "A programme that can scale in the next academic cycle",
    ],
    metaTitle: "Campus Recruitment Services in India",
    metaDescription:
      "Campus hiring programmes for graduate and trainee intakes, covering institution selection, assessment coordination and offer engagement.",
  },
  {
    slug: "talent-acquisition",
    title: "Talent Acquisition",
    icon: "Target",
    category: "Advisory",
    summary:
      "Embedded recruitment support that works as an extension of your HR team.",
    overview:
      "Sometimes the need is not a single hire but a repeatable capability. We work alongside your internal team on sourcing strategy, candidate messaging and pipeline health, with shared trackers so ownership is always clear.",
    provides: [
      "Hiring plan and priority mapping",
      "Sourcing strategy across channels",
      "Candidate messaging and employer brand support",
      "Pipeline reporting and process improvement",
    ],
    audience: [
      "HR teams juggling multiple open roles",
      "Companies without an in-house recruiter",
      "Businesses scaling a specific function",
      "Organisations formalising their hiring operations",
    ],
    approach: [
      {
        title: "Audit the current funnel",
        text: "We identify where candidates are dropping out before adding more sourcing volume.",
      },
      {
        title: "Agree ownership",
        text: "Each stage has a named owner on your side and ours.",
      },
      {
        title: "Improve, then scale",
        text: "Once the process holds, we increase sourcing capacity.",
      },
    ],
    benefits: [
      "Additional recruitment capacity without permanent headcount",
      "Clearer data on where hiring time is being lost",
      "Consistent candidate experience across roles",
      "A process your internal team can own afterwards",
    ],
    metaTitle: "Talent Acquisition Solutions in India",
    metaDescription:
      "Embedded talent acquisition support for sourcing strategy, pipeline management and recruitment process improvement.",
  },
  {
    slug: "recruitment-process-outsourcing",
    title: "Recruitment Process Outsourcing (RPO)",
    icon: "Workflow",
    category: "Advisory",
    summary:
      "End-to-end management of recruitment operations under agreed service levels.",
    overview:
      "RPO is a commitment to run recruitment as a process, with defined service levels, reporting and a single accountable team. We scope the volume, the roles and the internal dependencies first — because an RPO engagement only works when hiring managers participate.",
    provides: [
      "Recruitment operations scoping and service-level design",
      "Dedicated sourcing and coordination capacity",
      "Applicant tracking and candidate communication",
      "Monthly reporting on pipeline, timelines and joinings",
    ],
    audience: [
      "Companies with continuous, high-volume hiring",
      "Multi-location operations needing one process",
      "Businesses consolidating multiple vendors",
      "Organisations without a formal recruitment function",
    ],
    approach: [
      {
        title: "Scope honestly",
        text: "We model realistic capacity against your volumes and hiring manager availability.",
      },
      {
        title: "Set the service levels",
        text: "Response times, shortlist turnaround and reporting cadence are agreed in writing.",
      },
      {
        title: "Operate and review",
        text: "Monthly reviews address bottlenecks and adjust priorities.",
      },
    ],
    benefits: [
      "One accountable team instead of scattered vendors",
      "Predictable turnaround against agreed service levels",
      "Consistent candidate communication at scale",
      "Reporting that leadership can actually use",
    ],
    metaTitle: "Recruitment Process Outsourcing (RPO) in India",
    metaDescription:
      "End-to-end RPO services for high-volume and continuous hiring, with defined service levels, dedicated capacity and monthly reporting.",
  },
  {
    slug: "hr-consulting",
    title: "HR Consulting & Support",
    icon: "ShieldCheck",
    category: "Advisory",
    summary:
      "Practical HR guidance on structure, policy and people processes.",
    overview:
      "Many growing businesses reach a point where informal people practices stop scaling. We help put structure around the essentials — organisation design, role documentation, policy and performance conversations — without importing a heavy corporate framework.",
    provides: [
      "Organisation structure and role clarity",
      "HR policy and handbook drafting support",
      "Compensation benchmarking guidance",
      "Performance and feedback process design",
    ],
    audience: [
      "Growing businesses formalising HR for the first time",
      "Companies preparing for a scale-up or funding round",
      "Founders resolving role overlap or structure gaps",
      "Organisations reviewing retention challenges",
    ],
    approach: [
      {
        title: "Understand the business first",
        text: "People processes must follow the operating model, not the other way around.",
      },
      {
        title: "Prioritise the essentials",
        text: "We address the two or three issues creating the most friction before adding more policy.",
      },
      {
        title: "Leave it usable",
        text: "Deliverables are written for managers, not for a filing cabinet.",
      },
    ],
    benefits: [
      "Clearer roles and reporting lines",
      "Policy that managers can apply consistently",
      "A fairer, documented performance conversation",
      "Reduced reliance on ad-hoc decisions",
    ],
    metaTitle: "HR Consulting Services in India",
    metaDescription:
      "HR consulting support for organisation structure, policy, compensation guidance and performance process design.",
  },
  {
    slug: "custom-recruitment-solutions",
    title: "Customized Recruitment Solutions",
    icon: "Settings2",
    category: "Advisory",
    summary:
      "A hiring model built around your volume, locations and timelines.",
    overview:
      "Not every hiring need fits a standard service line. If you are opening a new location, hiring for a niche skill or managing a mixed permanent and contract requirement, we design a model around the actual constraints rather than forcing the brief into a template.",
    provides: [
      "Requirement diagnostic and hiring model design",
      "Blended permanent, contract and project support",
      "Multi-location coordination",
      "Custom reporting and review cadence",
    ],
    audience: [
      "Companies entering a new city or region",
      "Niche skill requirements with a thin talent pool",
      "Mixed workforce plans across employment types",
      "Hiring programmes with fixed go-live dates",
    ],
    approach: [
      {
        title: "Diagnose the constraint",
        text: "Is the bottleneck sourcing, screening, compensation or decision speed?",
      },
      {
        title: "Design the model",
        text: "We propose the mix of channels, capacity and process that fits the constraint.",
      },
      {
        title: "Review as we go",
        text: "Short review cycles allow the approach to change as market response becomes clear.",
      },
    ],
    benefits: [
      "A model matched to your actual hiring constraint",
      "Flexibility across permanent, contract and project work",
      "One coordination point across multiple locations",
      "Reporting shaped around your decision-making",
    ],
    metaTitle: "Customized Recruitment Solutions in India",
    metaDescription:
      "Tailored recruitment and staffing models for niche skills, multi-location hiring and mixed permanent-contract workforce plans.",
  },
];

export const serviceCategories = [
  "All",
  "Technology",
  "Business hiring",
  "Workforce",
  "Advisory",
] as const;

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
