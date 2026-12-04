/**
 * CENTRALIZED PORTFOLIO DATA STORE
 * Primary Source of Truth: Ravichandra H — Uploaded Resume PDF
 *
 * Edit this file to update personal information, bio, technical skills,
 * academic timeline, featured projects, certifications, achievements,
 * or contact links across the entire application.
 */

export interface SkillItem {
  name: string;
  context: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: SkillItem[];
}

export interface ExpenseSampleRecord {
  id: string;
  date: string;
  category:
    | 'Food & Dining'
    | 'Academic & Books'
    | 'Transportation'
    | 'Utilities & Bills'
    | 'Housing & Hostel'
    | 'Health & Fitness'
    | 'Personal & Misc';
  description: string;
  amount: number;
}

export interface MonthlyHistoricalSpend {
  monthIndex: number;
  monthLabel: string;
  actualSpend: number;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  date: string;
  domain: string;
  technologies: string[];
  problemStatement: string;
  proposedSolution: string;
  description: string;
  individualContribution: string;
  keyFeatures: {
    title: string;
    detail: string;
  }[];
  challengesAndImplementation: {
    challenge: string;
    implementation: string;
  }[];
  architectureModules: {
    step: string;
    moduleName: string;
    stack: string;
    specification: string;
  }[];
  githubUrl: string;
  liveDemoUrl?: string;
  hasInteractiveSimulation?: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  specialization?: string;
  boardOrDepartment: string;
  period: string;
  status: string;
  location: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  focusArea: string;
  verifiedSkills: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  role: string;
  description: string;
  keyTakeaways: string[];
}

export interface ExperiencestatusConfig {
  seekingTitle: string;
  availabilityWindow: string;
  targetRoles: string[];
  statement: string;
  editableInternshipPlaceholderNote: string;
}

export const portfolioData = {
  personal: {
    fullName: 'Ravichandra H',
    monogram: 'RH',
    professionalTitle: 'AI & Machine Learning Undergraduate · Python & Data Science Developer',
    shortHeadline:
      'Architecting structured data pipelines, statistical reporting engines, and applied machine learning software in Python.',
    academicStanding: '3rd-Semester B.Tech in Artificial Intelligence & Machine Learning',
    university: 'REVA University',
    location: 'Bengaluru, Karnataka, India',
    githubUrl: 'https://github.com/ravichandra656788-debug',
    githubHandle: 'github.com/ravichandra656788-debug',
    linkedinUrl: 'https://www.linkedin.com/in/ravichandra-h-o07',
    linkedinHandle: 'www.linkedin.com/in/ravichandra-h-o07',
    // Set profileImageUrl to a path in /public/images/profile.jpg when you want to display a photograph
    profileImageUrl: '' as string,
  },

  summary: {
    careerObjective:
      '3rd-semester B.Tech undergraduate specializing in Artificial Intelligence and Machine Learning at REVA University with a strong foundation in core programming fundamentals, data structures, and applied machine learning. Experienced in building Python-based data analysis, visualization, and predictive modeling applications using Pandas, Matplotlib, and Scikit-Learn, seeking Software Engineering and AI/ML internships to translate foundational computer science concepts into intelligent, scalable software.',
    aboutParagraphs: [
      'I am currently pursuing my Bachelor of Technology in Artificial Intelligence and Machine Learning at REVA University, Bengaluru (Expected July 2029). My academic focus centers on bridging core computer science fundamentals—Data Structures & Algorithms, Object-Oriented Programming, and Database Management Systems—with practical, data-driven software engineering.',
      'In my hands-on engineering work, I focus on writing clean, modular Python 3.x applications that transform raw transactional data into structured statistical insights and predictive projections. Using libraries such as Pandas for structured persistence and tabular aggregation, Matplotlib for visual trend distribution, and Scikit-Learn for regression modeling, I enjoy designing end-to-end pipelines that are deterministic, verifiable, and practical.',
      'Beyond coursework, I actively sharpen my problem-solving through national technical certifications (NPTEL and IBM) and collaborative engineering sprints such as the Smart India Hackathon (SIH) Internal Hackathon at REVA University. I am currently seeking Software Engineering and AI/ML internship opportunities where I can contribute to production codebases and applied machine learning workflows.',
    ],
    corePillars: [
      {
        index: '01',
        title: 'Applied Data Analysis & Manipulation',
        description:
          'Structuring raw datasets into validated schemas using Python 3.x and Pandas for automated statistical aggregation and clean tabular views.',
      },
      {
        index: '02',
        title: 'Predictive Modeling & Regression',
        description:
          'Implementing supervised machine learning models—starting with Scikit-Learn Linear Regression—to forecast trends from historical time-series records.',
      },
      {
        index: '03',
        title: 'Core Computer Science Rigor',
        description:
          'Grounded in C and Python programming fundamentals, Data Structures & Algorithms (DSA), Object-Oriented Design (OOP), and relational database queries (SQL / MySQL).',
      },
    ],
  },

  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      summary: 'Core systems, algorithmic scripting, relational querying, and semantic web markup.',
      skills: [
        {
          name: 'Python 3.x',
          context: 'Primary language for CLI software, data pipelines, DSA, and machine learning.',
        },
        {
          name: 'C',
          context: 'Foundational systems programming, memory discipline, and procedural problem solving.',
        },
        {
          name: 'SQL',
          context: 'Declarative relational data querying, schema definition, and data manipulation.',
        },
        {
          name: 'HTML5',
          context: 'Semantic document structure and accessible web presentation.',
        },
        {
          name: 'CSS3',
          context: 'Responsive layout styling and visual formatting.',
        },
      ],
    },
    {
      id: 'ai-ml',
      title: 'AI / Machine Learning & Data Science',
      summary: 'Python scientific computing stack for tabular manipulation, visualization, and predictive forecasting.',
      skills: [
        {
          name: 'Pandas',
          context: 'DataFrame transformations, structured CSV persistence, grouping, and statistical reporting.',
        },
        {
          name: 'Scikit-Learn (Linear Regression)',
          context: 'Supervised predictive modeling to analyze historical monthly expenditure trends and forecast spend.',
        },
        {
          name: 'Matplotlib',
          context: 'Automated generation of category-level distribution pie charts and financial visual summaries.',
        },
      ],
    },
    {
      id: 'databases',
      title: 'Databases & Data Storage',
      summary: 'Relational database engines and structured flat-file data persistence.',
      skills: [
        {
          name: 'MySQL',
          context: 'Relational database management, table normalization, and structured query execution.',
        },
        {
          name: 'Structured CSV Persistence',
          context: 'Schema-validated local file storage integrated with Pandas I/O pipelines.',
        },
      ],
    },
    {
      id: 'tools',
      title: 'Developer Tools',
      summary: 'Version control, collaborative source management, and development environments.',
      skills: [
        {
          name: 'Git',
          context: 'Distributed version control, branching workflows, and commit hygiene.',
        },
        {
          name: 'GitHub',
          context: 'Remote repository hosting, documentation, and team sprint collaboration.',
        },
        {
          name: 'VS Code',
          context: 'Primary integrated development environment for Python, C, and SQL workflows.',
        },
      ],
    },
    {
      id: 'cs-concepts',
      title: 'Core CS & AI Concepts',
      summary: 'Foundational theoretical and architectural principles from B.Tech AI & ML curriculum and NPTEL training.',
      skills: [
        {
          name: 'Data Structures & Algorithms (DSA)',
          context: 'Algorithmic efficiency, data organization, and problem-solving in Python and C.',
        },
        {
          name: 'Object-Oriented Programming (OOP)',
          context: 'Encapsulation, modular class hierarchy, and maintainable software design.',
        },
        {
          name: 'Database Management Systems (DBMS)',
          context: 'Relational modeling, data integrity constraints, and transaction fundamentals.',
        },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'smart-expense-tracker',
      index: '01',
      title: 'Smart Expense Tracker',
      subtitle: 'Python Financial Analytics Pipeline & Linear Regression Forecasting Engine',
      date: 'Dec 2026',
      domain: 'Applied Machine Learning & Personal Finance CLI',
      technologies: ['Python 3.x', 'Pandas', 'Matplotlib', 'Scikit-Learn', 'CSV'],
      problemStatement:
        'Manual personal expense tracking often lacks structured categorization, immediate statistical visibility, and forward-looking budget forecasts—leaving users with raw transaction logs instead of actionable spending intelligence.',
      proposedSolution:
        'Engineered a menu-driven command-line personal finance system in Python 3.x that combines structured Pandas CSV persistence across 7 expense categories with automated statistical reporting, Matplotlib distribution charts, and a Scikit-Learn Linear Regression forecasting engine.',
      description:
        'Smart Expense Tracker is an end-to-end Python application built to record, categorize, analyze, and forecast personal financial transactions. Using a structured CSV datastore (expenses.csv) managed via Pandas DataFrames, the system computes real-time statistical summaries, renders category-level expenditure pie charts through Matplotlib, and fits a linear regression trend model via Scikit-Learn to predict upcoming monthly spending.',
      individualContribution:
        'Sole author and developer. Architected the CLI interaction loop, designed the 7-category CSV data schema, implemented the Pandas statistical aggregation engine, built the Matplotlib pie-chart generator, and integrated the Scikit-Learn Linear Regression forecasting pipeline.',
      keyFeatures: [
        {
          title: 'Menu-Driven CLI & 7-Category CSV Persistence',
          detail:
            'Interactive command-line workflow in Python 3.x to record, categorize, and retrieve daily transactions across 7 distinct expense categories with persistent storage in expenses.csv via Pandas.',
        },
        {
          title: 'Automated Statistical Reporting Module',
          detail:
            'Computes total cumulative spending, mean transaction cost, highest single expense outlier, and category-wise expenditure breakdowns formatted in clean tabular views.',
        },
        {
          title: 'Matplotlib Visual Distribution Pipeline',
          detail:
            'Transforms aggregated category totals into proportional pie charts using Matplotlib so users can visually inspect dominant spending categories and financial trends.',
        },
        {
          title: 'AI Expense Forecasting via Linear Regression',
          detail:
            'Applies Scikit-Learn’s Linear Regression algorithm over historical monthly expenditure aggregates to model spending velocity and predict upcoming monthly expenditure.',
        },
      ],
      challengesAndImplementation: [
        {
          challenge: 'Maintaining Schema Consistency in Flat-File CSV Storage',
          implementation:
            'Enforced strict input validation across the 7 predefined expense categories and numeric amounts before appending records to expenses.csv through Pandas DataFrame I/O operations.',
        },
        {
          challenge: 'Translating Transaction Logs into Time-Series Regression Features',
          implementation:
            'Aggregated daily records by sequential month indices using Pandas groupby routines, shaping the resulting series into 2D feature matrices compatible with Scikit-Learn’s LinearRegression estimator.',
        },
        {
          challenge: 'Zero-Division & Empty-Category Edge Cases in Statistical & Visual Outputs',
          implementation:
            'Added defensive checks in both the tabular statistical summary and Matplotlib pie-chart pipeline so categories with zero spend or sparse initial records degrade gracefully.',
        },
      ],
      architectureModules: [
        {
          step: 'Stage 01',
          moduleName: 'CLI Ingestion & Validation Layer',
          stack: 'Python 3.x Standard I/O',
          specification: 'Menu-driven loop capturing date, amount, description, and strict 7-category selection.',
        },
        {
          step: 'Stage 02',
          moduleName: 'Structured Persistence & Aggregation',
          stack: 'Pandas DataFrame · expenses.csv',
          specification: 'Reads/writes structured CSV records and computes sum, mean, max, and groupby category totals.',
        },
        {
          step: 'Stage 03',
          moduleName: 'Visual Distribution Renderer',
          stack: 'Matplotlib Pyplot',
          specification: 'Generates category-level expenditure distribution pie charts with percentage labels.',
        },
        {
          step: 'Stage 04',
          moduleName: 'Predictive Forecasting Engine',
          stack: 'Scikit-Learn LinearRegression',
          specification: 'Fits ordinary least squares regression over monthly historical totals to forecast Month N+1 spend.',
        },
      ],
      githubUrl: 'https://github.com/ravichandra656788-debug',
      hasInteractiveSimulation: true,
    },
  ] as ProjectItem[],

  // Sample dataset powering the interactive Smart Expense Tracker simulation in the browser
  expenseTrackerSimulationData: {
    categories: [
      'Food & Dining',
      'Academic & Books',
      'Transportation',
      'Utilities & Bills',
      'Housing & Hostel',
      'Health & Fitness',
      'Personal & Misc',
    ] as const,
    initialTransactions: [
      {
        id: 'TXN-101',
        date: '2026-12-01',
        category: 'Housing & Hostel',
        description: 'Monthly accommodation & maintenance fee',
        amount: 6500,
      },
      {
        id: 'TXN-102',
        date: '2026-12-03',
        category: 'Academic & Books',
        description: 'AI/ML reference textbook & lab manual',
        amount: 1450,
      },
      {
        id: 'TXN-103',
        date: '2026-12-05',
        category: 'Food & Dining',
        description: 'Weekly campus mess & nutrition plan',
        amount: 2800,
      },
      {
        id: 'TXN-104',
        date: '2026-12-08',
        category: 'Transportation',
        description: 'Bengaluru metro card & commute pass',
        amount: 950,
      },
      {
        id: 'TXN-105',
        date: '2026-12-11',
        category: 'Utilities & Bills',
        description: 'High-speed fiber internet & mobile data',
        amount: 799,
      },
      {
        id: 'TXN-106',
        date: '2026-12-14',
        category: 'Health & Fitness',
        description: 'Sports complex membership & essentials',
        amount: 600,
      },
      {
        id: 'TXN-107',
        date: '2026-12-18',
        category: 'Personal & Misc',
        description: 'Hackathon stationery & hardware adapters',
        amount: 550,
      },
    ] as ExpenseSampleRecord[],
    historicalMonthlySeries: [
      { monthIndex: 1, monthLabel: 'Jul 2026', actualSpend: 11200 },
      { monthIndex: 2, monthLabel: 'Aug 2026', actualSpend: 11850 },
      { monthIndex: 3, monthLabel: 'Sep 2026', actualSpend: 12100 },
      { monthIndex: 4, monthLabel: 'Oct 2026', actualSpend: 12750 },
      { monthIndex: 5, monthLabel: 'Nov 2026', actualSpend: 13150 },
    ] as MonthlyHistoricalSpend[],
  },

  education: [
    {
      id: 'btech-reva',
      institution: 'REVA University',
      degree: 'Bachelor of Technology (B.Tech)',
      specialization: 'Artificial Intelligence & Machine Learning',
      boardOrDepartment: 'School of Computer Science & Engineering (AI & ML)',
      period: 'Expected July 2029',
      status: 'Currently in 3rd Semester',
      location: 'Bengaluru, Karnataka',
      highlights: [
        'Specializing in Artificial Intelligence and Machine Learning with emphasis on core programming fundamentals and applied data science.',
        'Key coursework: Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), Database Management Systems (DBMS), Python Programming, and C.',
        'Active participant in university technical sprints including the Smart India Hackathon (SIH) Internal Hackathon.',
      ],
    },
    {
      id: 'class-xii',
      institution: 'Higher Secondary Education (Class XII — Science)',
      degree: 'Pre-University / Senior Secondary Certificate',
      specialization: 'Science Stream',
      boardOrDepartment: 'Karnataka State Board (Department of Pre-University Education)',
      period: 'Completed 2025',
      status: 'Graduated',
      location: 'Karnataka, India',
      highlights: [
        'Completed pre-university science curriculum under the Department of Pre-University Education, Karnataka State Board.',
        'Developed analytical foundations in mathematics, scientific computing principles, and quantitative reasoning.',
      ],
    },
    {
      id: 'class-x',
      institution: 'Secondary School Education (Class X)',
      degree: 'Secondary School Leaving Certificate (SSLC)',
      boardOrDepartment: 'Karnataka State Board (KSEAB)',
      period: 'Completed 2023',
      status: 'Graduated',
      location: 'Karnataka, India',
      highlights: [
        'Completed secondary education under the Karnataka School Examination and Assessment Board (KSEAB).',
      ],
    },
  ] as EducationItem[],

  certifications: [
    {
      id: 'ibm-python-ds',
      title: 'IBM Python for Data Science',
      issuer: 'IBM',
      year: '2026',
      focusArea: 'Data Science & Scientific Computing in Python',
      verifiedSkills: ['Python 3.x', 'Pandas DataFrames', 'Data Manipulation', 'Numerical Analysis'],
    },
    {
      id: 'nptel-dsa-python',
      title: 'NPTEL Programming, Data Structure and Algorithms using Python',
      issuer: 'NPTEL',
      year: '2026',
      focusArea: 'Algorithmic Problem Solving & Data Structures',
      verifiedSkills: ['Data Structures & Algorithms', 'Python Programming', 'Algorithmic Complexity'],
    },
  ] as CertificationItem[],

  experienceStatus: {
    seekingTitle: 'Open to Software Engineering & AI/ML Internships',
    availabilityWindow: 'Available for Summer / Semester Internships & Collaborative Technical Projects',
    targetRoles: [
      'AI / Machine Learning Intern',
      'Python Software Engineering Intern',
      'Data Science & Analytics Intern',
    ],
    statement:
      'As a 3rd-semester B.Tech AI & ML undergraduate at REVA University, I am actively seeking my first industry internship to apply my foundation in Python 3.x, Data Structures & Algorithms, Pandas, and Scikit-Learn to real-world engineering challenges.',
    editableInternshipPlaceholderNote:
      'To add formal work experience or internships in the future, append items to the experience entries in src/data/portfolio.ts.',
  } as ExperiencestatusConfig,

  achievements: [
    {
      id: 'sih-2026',
      title: 'SIH Internal Hackathon Participant',
      organization: 'REVA University',
      year: '2026',
      role: 'Team Sprint Developer & Presenter',
      description:
        'Collaborated in an intensive team engineering sprint at REVA University to architect, build, and pitch a working software prototype under Smart India Hackathon (SIH) evaluation criteria.',
      keyTakeaways: [
        'Rapid problem decomposition and software architecture design under strict hackathon time constraints.',
        'Collaborative Git/GitHub workflow and modular task execution within a cross-functional student team.',
        'Technical pitching and live software demonstration to faculty and evaluation panelists.',
      ],
    },
  ] as AchievementItem[],
};
