export const projectCategories = [
  "All",
  "Data & Analysis",
  "Frontend",
  "ERP",
  "Odoo",
  "UI/UX",
  "Design",
  "Presentation",
];

export const projectsData = [
  // 1 - Graduation Project
  {
    id: 1,
    title: "Graduation Project - Smart System",
    subtitle: "University Final Year Project",
    category: "ERP",
    featured: true,
    accentColor: "emerald",
    shortDescription:
      "Full system integrating backend + frontend + database for real-world problem solving.",
    fullDescription:
      "A complete graduation project built to simulate a real enterprise system.\n\nIncludes authentication, dashboards, and full CRUD operations.",
    role: "Full Stack Developer",
    businessImpact:
      "Reduced manual process time by automating core operations.",
    tools: ["React", "Node.js", "MySQL", "REST API"],
    metrics: [
      { label: "Modules", value: "8+" },
      { label: "Users Simulated", value: "100+" },
      { label: "Performance", value: "+40%" },
    ],
    liveUrl: "https://your-live-site.com/graduation",
    externalLinks: [
      { label: "Live Demo", url: "https://your-live-site.com/graduation" },
    ],
  },

  // 2 - Data Analysis 1 (FIXED)
  {
    id: 2,
    title: "Sales Analysis Dashboard",
    subtitle: "Power BI Business Insights",
    category: "Data & Analysis",
    accentColor: "cyan",
    shortDescription:
      "Interactive dashboard analyzing sales performance and trends.",
    fullDescription:
      "Built Power BI dashboard for analyzing KPIs, revenue, and customer behavior.",
    role: "Data Analyst",
    businessImpact: "Improved decision making with visual insights.",
    tools: ["Power BI", "Excel", "DAX"],
    metrics: [
      { label: "KPIs", value: "12+" },
      { label: "Charts", value: "8" },
      { label: "Data Rows", value: "50K+" },
    ],
    liveUrl: "https://app.powerbi.com/your-report-link",
    externalLinks: [
      { label: "View Power BI Report", url: "https://app.powerbi.com/your-report-link" },
    ],
  },

  // 3 - Data Analysis 2 (FIXED)
  {
    id: 3,
    title: "HR Analytics Excel Project",
    subtitle: "Workforce Insights",
    category: "Data & Analysis",
    accentColor: "cyan",
    shortDescription:
      "Excel-based HR analytics with dashboards and pivot tables.",
    fullDescription:
      "Analyzed employee performance, attrition, and salary trends using Excel.",
    role: "Data Analyst",
    businessImpact: "Helped HR improve retention strategy.",
    tools: ["Excel", "Pivot Tables", "Charts"],
    metrics: [
      { label: "Sheets", value: "5" },
      { label: "KPIs", value: "10+" },
      { label: "Accuracy", value: "95%" },
    ],
    liveUrl: "https://drive.google.com/your-excel-file",
    externalLinks: [
      { label: "Download Excel", url: "https://drive.google.com/your-excel-file" },
    ],
  },

  // 4 - Data Analysis 3 (FIXED)
  {
    id: 4,
    title: "E-commerce Data Insights",
    subtitle: "Customer Behavior Analysis",
    category: "Data & Analysis",
    accentColor: "cyan",
    shortDescription:
      "Customer segmentation and purchase behavior analysis.",
    fullDescription:
      "Analyzed e-commerce dataset to extract customer segments and trends.",
    role: "Data Analyst",
    businessImpact: "Increased targeting efficiency.",
    tools: ["Python", "Pandas", "Matplotlib"],
    metrics: [
      { label: "Customers", value: "10K+" },
      { label: "Insights", value: "15+" },
      { label: "Accuracy", value: "92%" },
    ],
    liveUrl: "#",
    externalLinks: [],
  },

  // 5 - Frontend 1
  {
    id: 5,
    title: "E-commerce Frontend",
    subtitle: "React Shopping UI",
    category: "Frontend",
    accentColor: "indigo",
    shortDescription:
      "Modern UI for online store with cart and checkout.",
    fullDescription:
      "Responsive frontend with product listing, cart system, and authentication UI.",
    role: "Frontend Developer",
    businessImpact: "Improved UX and conversion flow.",
    tools: ["React", "Tailwind", "API Integration"],
    metrics: [
      { label: "Pages", value: "6+" },
      { label: "Components", value: "20+" },
      { label: "Speed", value: "Fast" },
    ],
    liveUrl: "https://your-store-site.com",
    externalLinks: [
      { label: "Live Site", url: "https://your-store-site.com" },
    ],
  },

  // 6 - Frontend 2
  {
    id: 6,
    title: "Portfolio Website UI",
    subtitle: "Personal Branding Site",
    category: "Frontend",
    accentColor: "indigo",
    shortDescription:
      "Clean personal portfolio with animations and modern UI.",
    fullDescription:
      "Built a responsive portfolio with smooth animations and sections.",
    role: "Frontend Developer",
    businessImpact: "Improved personal branding.",
    tools: ["React", "Framer Motion", "Tailwind"],
    metrics: [
      { label: "Sections", value: "5" },
      { label: "Animations", value: "10+" },
      { label: "Score", value: "A+" },
    ],
    liveUrl: "https://your-portfolio.com",
    externalLinks: [
      { label: "Visit Site", url: "https://your-portfolio.com" },
    ],
  },

  // 7 - Odoo Dev
  {
    id: 7,
    title: "Odoo ERP Custom Module",
    subtitle: "Business Workflow System",
    category: "Odoo",
    accentColor: "emerald",
    shortDescription:
      "Custom Odoo module for business operations.",
    fullDescription:
      "Developed ERP module for managing internal company workflows.",
    role: "Odoo Developer",
    businessImpact: "Automated internal operations.",
    tools: ["Odoo", "Python", "PostgreSQL"],
    metrics: [
      { label: "Modules", value: "3" },
      { label: "Automation", value: "80%" },
      { label: "Efficiency", value: "+50%" },
    ],
    liveUrl: "#",
    externalLinks: [],
  },

  // 8 - Odoo Function
  {
    id: 8,
    title: "Odoo Custom Functions",
    subtitle: "Backend Automation Logic",
    category: "Odoo",
    accentColor: "emerald",
    shortDescription:
      "Backend logic customization in Odoo system.",
    fullDescription:
      "Implemented business logic and automated workflows inside Odoo.",
    role: "Odoo Developer",
    businessImpact: "Reduced manual tasks significantly.",
    tools: ["Python", "Odoo ORM"],
    metrics: [
      { label: "Functions", value: "10+" },
      { label: "Automation", value: "70%" },
      { label: "Time Saved", value: "60%" },
    ],
    liveUrl: "#",
    externalLinks: [],
  },

  // 9 - Presentation Project
  {
    id: 9,
    title: "Company Presentation Project",
    subtitle: "Recycling Awareness Pitch",
    category: "Presentation",
    accentColor: "cyan",
    shortDescription:
      "Business presentation for recycling company.",
    fullDescription:
      "Created full presentation including storytelling and business pitch.",
    role: "Presenter & Designer",
    businessImpact: "Improved stakeholder communication.",
    tools: ["PowerPoint", "Research"],
    metrics: [
      { label: "Slides", value: "25+" },
      { label: "Audience", value: "Company" },
      { label: "Rating", value: "A" },
    ],
    liveUrl: "https://your-presentation-link.com",
    externalLinks: [
      { label: "View Slides", url: "https://your-presentation-link.com" },
    ],
  },

  // 10 - UI/UX
  {
    id: 10,
    title: "UI/UX Design Project",
    subtitle: "Figma Design System",
    category: "UI/UX",
    accentColor: "indigo",
    shortDescription:
      "Full UI/UX case study with wireframes and prototypes.",
    fullDescription:
      "Designed complete user journey from wireframe to prototype.",
    role: "UI/UX Designer",
    businessImpact: "Improved usability and engagement.",
    tools: ["Figma", "User Research"],
    metrics: [
      { label: "Screens", value: "15+" },
      { label: "Prototypes", value: "5" },
      { label: "UX Score", value: "90%" },
    ],
    liveUrl: "https://figma.com/your-project",
    externalLinks: [
      { label: "View Figma", url: "https://figma.com/your-project" },
    ],
  },

  // 11 - Photoshop
  {
    id: 11,
    title: "Graphic Design Work",
    subtitle: "Photoshop Branding Projects",
    category: "Design",
    accentColor: "emerald",
    shortDescription:
      "Posters, branding and social media designs.",
    fullDescription:
      "Created visual identity and marketing materials.",
    role: "Graphic Designer",
    businessImpact: "Improved brand visibility.",
    tools: ["Photoshop", "Illustrator"],
    metrics: [
      { label: "Designs", value: "20+" },
      { label: "Clients", value: "5" },
      { label: "Engagement", value: "+35%" },
    ],
    liveUrl: "#",
    externalLinks: [],
  },

  // 12 - Automation Dashboard (FIXED)
  {
    id: 12,
    title: "Automation Dashboard",
    subtitle: "Business Workflow Tracker",
    category: "Data & Analysis",
    accentColor: "cyan",
    shortDescription:
      "Dashboard for automating business tracking.",
    fullDescription:
      "Combined analytics + automation in one dashboard system.",
    role: "Developer & Analyst",
    businessImpact: "Saved manual reporting time.",
    tools: ["Power BI", "Python", "APIs"],
    metrics: [
      { label: "Processes", value: "5+" },
      { label: "Time Saved", value: "70%" },
      { label: "Accuracy", value: "95%" },
    ],
    liveUrl: "https://your-dashboard.com",
    externalLinks: [
      { label: "Open Dashboard", url: "https://your-dashboard.com" },
    ],
  },
];