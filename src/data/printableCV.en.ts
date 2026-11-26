import type { PrintableCVData } from '../types/printableCV';

export const printableCVDataEN: PrintableCVData = {
  personal: {
    fullName: "Piotr Deręgowski",
    title: "FMCG | Sales Management | Key Account & Business Development",
    location: "Warsaw, Poland",
    phonePlaceholder: "+48 500 000 000",
    emailPlaceholder: "piotr.deregowski@email.com",
    linkedIn: "linkedin.com/in/piotr-deregowski",
    photoUrl: "/images/cv-image.png",
  },
  summary: {
    title: "Professional Summary",
    paragraphs: [
      "I bring over 18 years of sales and business development experience in the FMCG sector. My professional career spans every operational tier — from frontline sales representation and managing a 12-person regional sales team to high-stakes key account partnerships.",
      "I have operated across diverse commercial channels: Traditional Trade, HoReCa, B2B, and modern retail networks, cultivating long-term partnerships with retail clients and wholesale distributors alike.",
      "I combine advanced commercial negotiations and relationship building with rigorous sales analysis, marketing budget governance, and ambitious revenue target delivery.",
      "I emphasize autonomy, collaborative partnership, and continuous learning. I augment proven commercial expertise with practical knowledge of AI and modern digital solutions to optimize real-world business workflows."
    ],
  },
  experience: {
    title: "Professional Experience",
    subtitle: "Chronological Order · Years Only",
    items: [
      {
        id: "exp-05",
        role: "Junior Key Account Manager",
        company: "North Coast S.A.",
        period: "2023–2024",
        location: "Warsaw, Poland",
        scope: "Modern retail networks: Auchan, Carrefour, Duka | Spirits, Wine, Non-Alcoholic",
        highlights: [
          "Managed commercial relationships and conducted annual negotiations with retail chains across spirits, wine, and non-alcoholic beverage categories.",
          "Established and successfully implemented direct supplier cooperation with Carrefour in the non-alcoholic beverages segment.",
          "Doubled the number of listed wine SKUs at Auchan within two years through assortment optimization and category management.",
          "Co-developed and executed annual sales plans, promotional campaigns, In&Out initiatives, and participation in wine fairs and festivals.",
          "Worked closely with Trade Marketing, Finance, and Logistics to protect margins and profitability while ensuring timely supply chain execution.",
        ],
      },
      {
        id: "exp-04",
        role: "Key Account Manager, B2B",
        company: "CEDC International",
        period: "2017–2020",
        location: "Warsaw, Poland",
        scope: "B2B Clients, Specialty Liquor Stores & Regional Distributors",
        highlights: [
          "Developed sales across a territory covering approximately half of Poland, working with B2B clients, specialist liquor stores, and local distributors.",
          "Actively acquired new customers and expanded the customer base, increasing the number of active accounts from approximately 10 to 100 within 18 months.",
          "Sold, introduced, and developed premium and super-premium product portfolios, including new product launches and limited editions.",
          "Delivered sales and value targets, managed margins and profitability, monitored the marketing budget, and planned and implemented promotional activities.",
          "Collaborated with Trade Marketing, Marketing, Brand Managers, Finance, and Logistics to drive sales growth, marketing initiatives, and business objectives."
        ]
      },
      {
        id: "exp-03",
        role: "Regional Sales Manager",
        company: "Eurocash S.A. – Premium Distributors",
        period: "2015–2017",
        location: "Warsaw, Poland",
        scope: "Regional Sales Management | Direct Leadership of a 12-Person Sales Team",
        highlights: [
          "Managed a team of 12 Sales Representatives and held responsibility for sales performance across the Warsaw–Radom–Płock region.",
          "Developed monthly sales plans and targets for the team, covering sales value, margins, active customer development, and new product implementation, while monitoring and driving target achievement.",
          "Conducted direct commercial negotiations with key customers, distributors, and local retail chains to drive sales growth and build long-term business relationships.",
          "Built and maintained relationships with manufacturers across spirits and beer categories, developing and implementing region-specific promotional activities beyond nationwide campaigns.",
          "Managed the promotional budget and collaborated with Marketing, Trade Marketing, Finance, and Logistics departments to plan and execute sales-supporting initiatives."
        ]
      },
      {
        id: "exp-02",
        role: "Sales Representative, HoReCa",
        company: "Carey Agri / CEDC / Eurocash S.A.",
        period: "2006–2015",
        location: "Warsaw, Poland",
        scope: "Gastronomic sector: hotels, restaurants, nightclubs, catering",
        highlights: [
          "Negotiated commercial contracts, pricing structures, and payment terms across an extensive HoReCa client portfolio.",
          "Expanded active SKU distribution and market share, introducing premium brand portfolios to premier gastronomy venues.",
          "Managed customer inventory stock levels, order delivery coordination, and long-term client retention.",
        ],
      },
    ],
  },
  education: {
    title: "Education",
    items: [
      {
        id: "edu-01",
        institution: "Studium Hotelarsko-Gastronomiczne",
        details: "Food Service Technology"
      },
    ],
  },
  training: {
    title: "Professional Training",
    items: [
      {
        id: "tr-01",
        title: "Umiejętności Jutra AI",
        provider: "Google & SGH (Warsaw School of Economics)",
        details: "Practical applications of artificial intelligence, prompt engineering, and automated business workflows.",
      },
      {
        id: "tr-02",
        title: "Front-end Developer Bootcamp",
        provider: "Kodilla",
        details: "Modern web technologies: HTML, CSS, JavaScript, ES6, React, Git, and software development fundamentals.",
      },
      {
        id: "tr-03",
        title: "Microsoft Excel — Intermediate & Advanced",
        provider: "Expose",
        details: "Advanced commercial calculation, data analysis, lookup functions, pivot tables, and sales reporting models.",
      },
      {
        id: "tr-04",
        title: "Sales Team Management Training",
        provider: "Eurocash Internal Leadership Program",
        details: "Sales team leadership, recruitment of sales representatives, target setting, coaching, and performance management.",
      },
    ],
  },
  skills: {
    title: "Professional Skills",
    subtitle: "Core Functional & Strategic Competencies",
    categories: [
      {
        title: "Commercial & Key Account Management",
        skills: [
          "Key Account Management (KAM)",
          "Annual commercial terms negotiation",
          "Joint customer business plans (JBP)",
          "Margin, revenue & profitability governance",
          "B2B contractual agreements & terms",
        ],
      },
      {
        title: "Distribution & Channel Strategy",
        skills: [
          "Modern retail networks (Carrefour, Auchan, Selgros)",
          "Traditional Trade & independent retail",
          "HoReCa channel execution",
          "Wholesale & regional distributor cooperation",
          "Brand portfolio & category expansion",
        ],
      },
      {
        title: "Leadership & Team Management",
        skills: [
          "12-person regional sales team leadership",
          "Sales representative recruitment & onboarding",
          "Target setting & territory planning",
          "Coaching, motivation & performance review",
          "Cross-departmental collaboration (Trade Marketing, Finance, Logistics)",
        ],
      },
      {
        title: "Commercial Analysis & Planning",
        skills: [
          "Sales volume & margin data analysis",
          "Trade marketing budget governance",
          "Market trend & competitor benchmarking",
          "Demand forecasting & stock alignment",
        ],
      },
      {
        title: "Digital Tools & Applied AI",
        skills: [
          "AI practical business applications (Google & SGH)",
          "Microsoft Excel (commercial modeling & reporting)",
          "Modern web technologies (JavaScript, React, Git)",
          "Sales CRM business applications",
        ],
      },
    ],
  },
  languages: {
    title: "Languages",
    items: [
      { language: "Polish", level: "Native proficiency" },
      { language: "English", level: "B1/B2 (Ongoing learning)" },
    ],
  },
  achievements: {
    title: "Selected Commercial Impact",
    items: [
      {
        client: "Auchan",
        description: "Doubled wine SKU listings within 2 years through category management and targeted portfolio expansion.",
      },
      {
        client: "Carrefour",
        description: "Secured direct supplier listing in the non-alcoholic beverages category, creating a long-term commercial platform.",
      },
      {
        client: "In&Out",
        description: "Introduced spirits, wine, and non-alcoholic categories, expanding product range and basket value.",
      },
      {
        client: "Regional Sales Leadership",
        description: "Led and developed a 12-person regional sales team, consistently meeting territory sales and margin targets.",
      },
    ],
  },
  interests: {
    title: "Interests & Continuous Learning",
    items: [
      "Artificial Intelligence & practical digital workflow automation in business",
      "Web application development using modern JavaScript and React",
      "Author cinema — particularly works of David Lynch, Jim Jarmusch, and Quentin Tarantino",
      "European football — avid follower of Spanish La Liga",
    ],
  },
  gdprClause: "I hereby consent to my personal data being processed for the purposes of the recruitment process in accordance with Regulation (EU) 2016/679 of the European Parliament and of the Council (GDPR).",
  ui: {
    backToPortfolio: "Back to Portfolio",
    printOrSavePdf: "Print / Save as PDF",
    printHint: "Print dialog: Select \"Save as PDF\" & enable \"Background graphics\"",
    previewBadge: "Printable CV (A4 · 2 Pages)",
    pageLabel: "Page",
    ofLabel: "of",
    credentialsHeaderRight: "Education, Skills & Credentials",
  },
};

export const printableCVData = printableCVDataEN;
