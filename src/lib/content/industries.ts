export type Industry = {
  slug: string;
  name: string;
  icon: string;
  summary: string;
  intro: string;
  hiringFocus: string[];
  typicalRoles: string[];
  solutions: string[];
  metaTitle: string;
  metaDescription: string;
};

export const industries: Industry[] = [
  {
    slug: "information-technology",
    name: "Information Technology",
    icon: "MonitorSmartphone",
    summary: "Engineering, product, data, cloud and security hiring.",
    intro:
      "Technology teams hire on evidence of capability, and the market moves quickly for strong candidates. We build technical briefs around the systems your team actually runs, then screen for depth rather than keyword coverage so interview panels spend their time on serious contenders.",
    hiringFocus: [
      "Application engineering across modern and legacy stacks",
      "Data engineering, analytics and machine learning",
      "Cloud, DevOps and platform reliability",
      "Security, quality engineering and technical architecture",
    ],
    typicalRoles: [
      "Software Engineer",
      "Senior Backend Engineer",
      "Data Engineer",
      "DevOps Engineer",
      "QA Automation Engineer",
      "Product Manager",
      "Engineering Manager",
    ],
    solutions: [
      "IT Recruitment with competency-based screening",
      "Contract Staffing for project-based delivery teams",
      "Executive Search for engineering leadership",
    ],
    metaTitle: "IT Recruitment for Technology Companies in India",
    metaDescription:
      "Technology recruitment for engineering, data, cloud, security and product roles, with structured technical screening.",
  },
  {
    slug: "it-enabled-services",
    name: "IT Enabled Services (ITES)",
    icon: "Headphones",
    summary: "Delivery, operations and support roles for ITES organisations.",
    intro:
      "ITES operations depend on reliable attendance, process discipline and the ability to scale a team without diluting quality. We plan intake volumes around shift patterns and language requirements, and we keep joining rates visible throughout the drive.",
    hiringFocus: [
      "Service delivery and process operations",
      "Technical and application support",
      "Quality, training and process excellence",
      "Team leadership and shift supervision",
    ],
    typicalRoles: [
      "Process Associate",
      "Senior Process Executive",
      "Team Leader",
      "Quality Analyst",
      "Process Trainer",
      "Service Delivery Manager",
    ],
    solutions: [
      "Bulk & Volume Hiring for planned intakes",
      "Non-IT Recruitment for support functions",
      "Temporary Staffing for seasonal peaks",
    ],
    metaTitle: "ITES Recruitment and Staffing in India",
    metaDescription:
      "Hiring support for ITES and business process operations, including volume intakes, team leadership and quality roles.",
  },
  {
    slug: "banking-financial-services",
    name: "Banking & Financial Services",
    icon: "Landmark",
    summary: "Hiring for banking operations, lending, risk and compliance.",
    intro:
      "Financial services hiring carries regulatory and integrity considerations that general recruitment processes often overlook. We screen for domain knowledge, documentation discipline and the ability to work within a controlled environment.",
    hiringFocus: [
      "Retail and corporate banking operations",
      "Credit, lending and collections",
      "Risk, audit and regulatory compliance",
      "Wealth, insurance and relationship management",
    ],
    typicalRoles: [
      "Relationship Manager",
      "Credit Analyst",
      "Operations Executive",
      "Risk Analyst",
      "Compliance Officer",
      "Branch Manager",
    ],
    solutions: [
      "Non-IT Recruitment with domain screening",
      "Executive Search for functional leadership",
      "Permanent Staffing for branch and operations teams",
    ],
    metaTitle: "Banking and Financial Services Recruitment in India",
    metaDescription:
      "Recruitment for banking, lending, risk, compliance and relationship roles with domain-aware screening.",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: "HeartPulse",
    summary: "Clinical, administrative and support hiring for healthcare providers.",
    intro:
      "Healthcare hiring affects patient experience directly, so role clarity and credential checks matter. We work with providers on realistic shift expectations and verify the qualifications relevant to each position before shortlisting.",
    hiringFocus: [
      "Clinical and para-clinical roles",
      "Hospital administration and front office",
      "Diagnostics, pharmacy and laboratory support",
      "Healthcare IT, billing and medical coding",
    ],
    typicalRoles: [
      "Staff Nurse",
      "Medical Officer",
      "Lab Technician",
      "Hospital Administrator",
      "Medical Coder",
      "Front Office Executive",
    ],
    solutions: [
      "Permanent Staffing for clinical and support roles",
      "Temporary Staffing for leave and peak coverage",
      "Non-IT Recruitment for administration",
    ],
    metaTitle: "Healthcare Recruitment Services in India",
    metaDescription:
      "Recruitment support for hospitals and healthcare providers across clinical, administrative and support roles.",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    icon: "Factory",
    summary: "Plant, production, quality and maintenance hiring.",
    intro:
      "Manufacturing hiring is shaped by shift rosters, plant locations and safety expectations. We clarify these realities early in the conversation so candidates understand the working environment before they accept an offer.",
    hiringFocus: [
      "Production and shop-floor operations",
      "Quality assurance and quality control",
      "Maintenance and plant engineering",
      "Supply chain, stores and dispatch",
    ],
    typicalRoles: [
      "Production Supervisor",
      "Quality Engineer",
      "Maintenance Engineer",
      "Plant Head",
      "Store Keeper",
      "Safety Officer",
    ],
    solutions: [
      "Bulk & Volume Hiring for plant intakes",
      "Permanent Staffing for technical roles",
      "Temporary Staffing for seasonal production",
    ],
    metaTitle: "Manufacturing Recruitment Services in India",
    metaDescription:
      "Plant and manufacturing recruitment for production, quality, maintenance and supply chain roles across Indian sites.",
  },
  {
    slug: "engineering-construction",
    name: "Engineering & Construction",
    icon: "HardHat",
    summary: "Project, site and design engineering talent for built environment work.",
    intro:
      "Construction and engineering projects are hired against a delivery schedule, often across multiple sites. We map experience by project type and scale, then confirm willingness to relocate or work on site before presenting candidates.",
    hiringFocus: [
      "Civil, structural and MEP engineering",
      "Project management and site supervision",
      "Design, drafting and BIM support",
      "Procurement and contract management",
    ],
    typicalRoles: [
      "Site Engineer",
      "Project Manager",
      "Structural Engineer",
      "MEP Engineer",
      "Quantity Surveyor",
      "Planning Engineer",
    ],
    solutions: [
      "Permanent Staffing for project teams",
      "Contract Staffing for fixed-term projects",
      "Executive Search for project leadership",
    ],
    metaTitle: "Engineering and Construction Recruitment in India",
    metaDescription:
      "Recruitment for engineering and construction projects, including site, design, planning and project management roles.",
  },
  {
    slug: "education",
    name: "Education",
    icon: "GraduationCap",
    summary: "Faculty, academic administration and EdTech hiring.",
    intro:
      "Education hiring balances subject expertise with the ability to teach and work with students. We look at both, and we help institutions communicate their academic culture clearly during the process.",
    hiringFocus: [
      "Faculty and academic leadership",
      "Admissions, counselling and student services",
      "Academic administration and coordination",
      "EdTech content, delivery and product roles",
    ],
    typicalRoles: [
      "Faculty Member",
      "Academic Coordinator",
      "Admissions Counsellor",
      "Principal",
      "Instructional Designer",
      "Center Head",
    ],
    solutions: [
      "Non-IT Recruitment for academic and administrative roles",
      "Permanent Staffing for faculty positions",
      "Campus Recruitment support for institutions",
    ],
    metaTitle: "Education Sector Recruitment in India",
    metaDescription:
      "Recruitment support for schools, colleges and EdTech organisations across faculty, admissions and academic administration.",
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    icon: "ShoppingCart",
    summary: "Store, warehouse, category and digital commerce hiring.",
    intro:
      "Retail and e-commerce hiring is driven by demand cycles. We plan intakes around peak calendars, prepare a candidate pool in advance of store openings, and coordinate attendance closely during high-volume periods.",
    hiringFocus: [
      "Store operations and customer experience",
      "Warehouse, fulfilment and last-mile operations",
      "Category, merchandising and buying",
      "Digital marketing and marketplace operations",
    ],
    typicalRoles: [
      "Store Manager",
      "Retail Sales Associate",
      "Warehouse Supervisor",
      "Category Manager",
      "E-commerce Executive",
      "Customer Experience Lead",
    ],
    solutions: [
      "Temporary Staffing for peak seasons",
      "Bulk & Volume Hiring for new stores",
      "Non-IT Recruitment for category and operations",
    ],
    metaTitle: "Retail and E-commerce Recruitment in India",
    metaDescription:
      "Hiring for retail stores, warehouses and e-commerce teams, including seasonal staffing and volume intake support.",
  },
  {
    slug: "telecommunications",
    name: "Telecommunications",
    icon: "RadioTower",
    summary: "Network, field operations and telecom support hiring.",
    intro:
      "Telecom hiring spans field operations, network engineering and customer support, each with different working conditions. We clarify travel, on-call and technical requirements before shortlisting to avoid early attrition.",
    hiringFocus: [
      "Network planning, optimisation and operations",
      "Field engineering and infrastructure",
      "Customer support and service assurance",
      "Sales and channel management",
    ],
    typicalRoles: [
      "Network Engineer",
      "RF Engineer",
      "Field Technician",
      "NOC Engineer",
      "Customer Support Executive",
      "Territory Sales Manager",
    ],
    solutions: [
      "Permanent Staffing for technical roles",
      "Contract Staffing for rollout projects",
      "Bulk & Volume Hiring for support teams",
    ],
    metaTitle: "Telecommunications Recruitment in India",
    metaDescription:
      "Recruitment for telecom network, field operations, customer support and sales roles across India.",
  },
  {
    slug: "logistics-supply-chain",
    name: "Logistics & Supply Chain",
    icon: "Truck",
    summary: "Warehousing, transportation and supply chain planning roles.",
    intro:
      "Supply chain hiring is operational by nature. We focus on shift availability, location and systems knowledge, and we keep replacement pipelines warm so that warehouse and dispatch operations are not left waiting.",
    hiringFocus: [
      "Warehouse and inventory operations",
      "Transportation and fleet coordination",
      "Supply chain planning and procurement",
      "Customs, EXIM and compliance",
    ],
    typicalRoles: [
      "Warehouse Manager",
      "Logistics Coordinator",
      "Supply Chain Analyst",
      "Fleet Supervisor",
      "Procurement Executive",
      "EXIM Executive",
    ],
    solutions: [
      "Bulk & Volume Hiring for warehouse teams",
      "Temporary Staffing for peak volume",
      "Permanent Staffing for planning roles",
    ],
    metaTitle: "Logistics and Supply Chain Recruitment in India",
    metaDescription:
      "Recruitment for warehousing, transportation and supply chain planning roles, with fast cover for operational teams.",
  },
  {
    slug: "bpo-customer-support",
    name: "BPO & Customer Support",
    icon: "MessagesSquare",
    summary: "Voice, non-voice and support operations hiring at scale.",
    intro:
      "Contact centre hiring is measured in attendance and retention as much as speed. We build candidate pools by location and language, explain shift structures clearly, and track joining closely so that intake targets are met.",
    hiringFocus: [
      "Inbound and outbound voice support",
      "Email, chat and back-office processing",
      "Team leadership and quality",
      "Workforce planning and training",
    ],
    typicalRoles: [
      "Customer Support Executive",
      "Technical Support Associate",
      "Team Leader",
      "Quality Analyst",
      "Workforce Analyst",
      "Operations Manager",
    ],
    solutions: [
      "Bulk & Volume Hiring for intake drives",
      "Temporary Staffing for seasonal demand",
      "RPO for continuous hiring operations",
    ],
    metaTitle: "BPO and Customer Support Recruitment in India",
    metaDescription:
      "Volume hiring for contact centres and customer support operations, including voice, non-voice and leadership roles.",
  },
  {
    slug: "sales-marketing",
    name: "Sales & Marketing",
    icon: "TrendingUp",
    summary: "Revenue, growth and brand roles across B2B and B2C businesses.",
    intro:
      "Sales hiring is often decided on confidence rather than evidence. We structure the conversation around territory, targets, deal cycles and past performance, so that shortlists reflect people likely to succeed in your specific market.",
    hiringFocus: [
      "Field, inside and channel sales",
      "Key account and enterprise sales",
      "Digital marketing and demand generation",
      "Product marketing and brand management",
    ],
    typicalRoles: [
      "Sales Manager",
      "Business Development Executive",
      "Key Account Manager",
      "Digital Marketing Specialist",
      "Brand Manager",
      "Head of Sales",
    ],
    solutions: [
      "Non-IT Recruitment for revenue roles",
      "Executive Search for sales leadership",
      "Bulk & Volume Hiring for field teams",
    ],
    metaTitle: "Sales and Marketing Recruitment in India",
    metaDescription:
      "Hiring for sales, business development, digital marketing and brand roles across B2B and B2C organisations.",
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    icon: "UtensilsCrossed",
    summary: "Hotels, restaurants, travel and guest experience hiring.",
    intro:
      "Hospitality teams are hired for attitude and reliability as much as experience. We assess guest-facing communication, shift flexibility and location feasibility before presenting candidates to your team.",
    hiringFocus: [
      "Front office and guest relations",
      "Food and beverage service",
      "Housekeeping and facility support",
      "Travel operations and reservations",
    ],
    typicalRoles: [
      "Front Office Executive",
      "F&B Server",
      "Housekeeping Supervisor",
      "Guest Relations Manager",
      "Travel Consultant",
      "Restaurant Manager",
    ],
    solutions: [
      "Temporary Staffing for seasonal occupancy",
      "Permanent Staffing for core teams",
      "Bulk & Volume Hiring for new properties",
    ],
    metaTitle: "Hospitality Recruitment Services in India",
    metaDescription:
      "Recruitment for hotels, restaurants and travel businesses across guest relations, food and beverage and housekeeping roles.",
  },
];

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}
