export const defaultCategories = [
  { slug: "cybersecurity", name: "Cybersecurity", displayOrder: 1 },
  { slug: "website-development", name: "Website Development", displayOrder: 2 },
  { slug: "pos-systems", name: "POS Systems", displayOrder: 3 },
  { slug: "custom-software", name: "Custom Software", displayOrder: 4 },
  { slug: "medical-store-software", name: "Medical Store Software", displayOrder: 5 },
  { slug: "mobile-app-security", name: "Mobile App Security", displayOrder: 6 },
  { slug: "ui-ux-design", name: "UI/UX Design", displayOrder: 7 },
  { slug: "other-projects", name: "Other Projects", displayOrder: 8 },
];

export const defaultServices = [
  {
    slug: "web-application-penetration-testing",
    title: "Web Application Penetration Testing",
    shortDescription:
      "Identify vulnerabilities in your web applications through authorized, in-depth security testing and clear remediation guidance.",
    description:
      "Professional security assessment of web applications to identify potential vulnerabilities and security weaknesses. Our authorized testing engagements help organizations understand risk exposure and strengthen their security posture with actionable reporting.",
    features: [
      "Vulnerability Assessment",
      "Security Testing",
      "Risk Analysis",
      "Security Reporting",
      "Remediation Recommendations",
    ],
    icon: "ShieldCheck",
    displayOrder: 1,
  },
  {
    slug: "website-design-development",
    title: "Website Design & Development",
    shortDescription:
      "Modern, responsive websites crafted to represent your brand, engage users, and support business growth.",
    description:
      "We design and develop high-performance websites tailored to your goals—from corporate presence to e-commerce experiences—built with modern technologies and a focus on usability, speed, and reliability.",
    features: [
      "Business Websites",
      "Corporate Websites",
      "E-commerce Websites",
      "Landing Pages",
      "Responsive Website Development",
    ],
    icon: "Globe",
    displayOrder: 2,
  },
  {
    slug: "pos-system-development",
    title: "POS (Point of Sale) System Development",
    shortDescription:
      "Streamlined point-of-sale solutions to manage sales, inventory, and customers with confidence.",
    description:
      "Custom POS systems designed around your operations, helping you process transactions efficiently while gaining visibility into inventory, customers, and performance through practical reporting.",
    features: [
      "Sales & Billing Management",
      "Inventory Management",
      "Stock Tracking",
      "Customer Management",
      "Reports & Analytics",
    ],
    icon: "ScanBarcode",
    displayOrder: 3,
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortDescription:
      "Tailored software solutions engineered to fit your workflows, scale with your needs, and solve real business challenges.",
    description:
      "We build custom applications and systems aligned to your processes—whether web-based or desktop—so your team can work smarter with reliable, maintainable software.",
    features: [
      "Business Management Software",
      "Custom Workflow Systems",
      "Desktop & Web-Based Software",
      "Database Management Solutions",
      "Industry-Specific Applications",
    ],
    icon: "Code2",
    displayOrder: 4,
  },
  {
    slug: "medical-store-management-software",
    title: "Medical Store Management Software",
    shortDescription:
      "Purpose-built tools for pharmacies and medical stores to manage inventory, billing, suppliers, and compliance-critical stock details.",
    description:
      "A focused management solution for medical stores that helps track medicines, monitor expiry dates, streamline billing, and maintain clear business records for day-to-day operations.",
    features: [
      "Medicine Inventory",
      "Sales & Billing",
      "Stock Management",
      "Expiry Date Tracking",
      "Supplier Management",
      "Business Reports",
    ],
    icon: "Pill",
    displayOrder: 5,
  },
  {
    slug: "mobile-application-penetration-testing",
    title: "Mobile Application Penetration Testing",
    shortDescription:
      "Authorized security assessments for mobile apps to uncover risks and provide actionable findings before attackers do.",
    description:
      "Comprehensive mobile application security assessments performed with appropriate client permission. We identify vulnerabilities, analyze risk, and deliver detailed reports to support effective remediation.",
    features: [
      "Mobile Application Security Assessment",
      "Vulnerability Identification",
      "Security Testing",
      "Risk Analysis",
      "Detailed Security Reports",
    ],
    icon: "Smartphone",
    displayOrder: 6,
  },
];

export const defaultPageContent: Record<string, Record<string, unknown>> = {
  hero: {
    headline: "Secure Digital Solutions. Smarter Business.",
    subheadline:
      "We build secure digital experiences, intelligent software solutions, and modern applications that help businesses grow.",
    primaryCtaText: "Explore Our Services",
    primaryCtaHref: "/services",
    secondaryCtaText: "Start a Project",
    secondaryCtaHref: "/contact",
  },
  trust: {
    headline: "Technology That Moves Your Business Forward.",
    items: [
      { title: "Cybersecurity", description: "Proactive, authorized security assessments to identify risks and strengthen resilience." },
      { title: "Software Engineering", description: "Custom-built systems designed for reliability, scalability, and real-world workflows." },
      { title: "Digital Solutions", description: "Modern web and business applications that help organizations operate and grow." },
    ],
  },
  whyChoose: {
    headline: "Why Choose SENVORA?",
    items: [
      { title: "Security-Focused Approach", description: "Security considerations are embedded into how we assess, design, and deliver solutions." },
      { title: "Custom-Built Solutions", description: "Every engagement is tailored to your goals, processes, and operational needs." },
      { title: "Modern Technologies", description: "We use proven, modern tools to build performant and maintainable products." },
      { title: "Business-Oriented Development", description: "Solutions are designed to create practical value and support measurable outcomes." },
      { title: "Professional Support", description: "Clear communication and dependable support throughout delivery and beyond." },
    ],
  },
  process: {
    headline: "Our Working Process",
    steps: [
      { title: "Discovery & Consultation", description: "We understand your objectives, challenges, and requirements." },
      { title: "Planning & Strategy", description: "We define scope, approach, and a clear roadmap for delivery." },
      { title: "Design & Development", description: "We craft and build solutions with quality and usability in mind." },
      { title: "Testing & Quality Assurance", description: "We validate functionality, performance, and security considerations." },
      { title: "Delivery & Support", description: "We launch with care and provide ongoing professional support." },
    ],
  },
  finalCta: {
    headline: "Have an Idea? Let's Build Something Powerful.",
    buttonText: "Let's Talk About Your Project",
    buttonHref: "/contact",
  },
  about: {
    intro:
      "SENVORA Technologies delivers modern cybersecurity and software development solutions designed to help businesses operate securely, efficiently, and confidently in the digital world.",
    mission:
      "To empower businesses with secure, reliable, and innovative digital solutions that solve real challenges and enable sustainable growth.",
    vision:
      "To be a trusted technology partner known for security-first thinking, quality engineering, and impactful digital innovation.",
    values: [
      "Security & Trust",
      "Quality & Craftsmanship",
      "Innovation with Purpose",
      "Transparency & Integrity",
      "Client-Centered Partnership",
    ],
    expertise: [
      "Web Application Security Testing",
      "Website & Web App Development",
      "Business Software & POS Systems",
      "Custom Workflow Solutions",
    ],
    whyTrust:
      "We combine a security-focused mindset with modern engineering practices to deliver solutions that are thoughtful, dependable, and aligned with your business goals.",
  },
};
