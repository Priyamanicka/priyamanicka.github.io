// Edit this file to update anything on the website.

export const profile = {
  name: 'Priyadharshini Manickam',
  firstName: 'Priyadharshini',
  role: 'Recruitment & Data Analyst',
  tagline: 'Turning people and business data into clear decisions.',
  location: 'Dubai, UAE',
  phone: '+971 58 939 1038',
  email: 'priyadharshini.m2k3@gmail.com',
  linkedin: 'https://www.linkedin.com/in/priyadharshini-manickam/',
  photo: `${import.meta.env.BASE_URL}profile.jpg`,
  cv: `${import.meta.env.BASE_URL}Priyadharshini_Manickam_CV.pdf`,
  summary:
    'Data Analyst with 3+ years of experience across FMCG, real estate, retail and HR, backed by a BSc in Statistics and an MSc in Data Analytics. I build SQL and Python data pipelines, ETL workflows and Power BI / Tableau dashboards that track sales performance, marketing ROI, profitability, workforce metrics and hiring KPIs. Currently at Masafi, I bring the same rigour to recruitment — giving leadership a live, accurate view of hiring across every division.',
};

export const stats = [
  { value: 3, suffix: '+', label: 'Years in analytics' },
  { value: 60, suffix: '%', label: 'Manual effort cut by automation' },
  { value: 4, suffix: '', label: 'Industries: FMCG, real estate, retail, HR' },
  { value: 20, suffix: '%', label: 'Fewer reporting errors' },
];

export const experience = [
  {
    role: 'Recruitment Analyst',
    company: 'Masafi (Hatan Group of Companies)',
    place: 'Dubai, UAE',
    period: 'Mar 2026 — Present',
    current: true,
    points: [
      'Build and automate weekly executive dashboards in Power BI and Excel tracking fulfilment rate, time-to-hire and weekly hiring progress for senior leadership.',
      'Maintain daily master data trackers and synchronise Darwinbox requisitions, giving full, accurate pipeline visibility across Sales, Logistics, Factory and Corporate divisions.',
      'Deliver hiring pipeline and workforce reporting for Logistics and Factory operations alongside Sales and Corporate divisions.',
    ],
  },
  {
    role: 'Data Analyst',
    company: 'Our Nest Real Estate LLC',
    place: 'Dubai, UAE',
    period: 'Sep 2025 — Feb 2026',
    points: [
      'Built Power BI and Tableau dashboards tracking sales performance, marketing ROI and profitability.',
      'Developed predictive models to forecast property demand, supporting sales and business planning.',
      'Analysed customer acquisition trends to improve lead-to-sale conversion rates.',
      'Automated recurring reports, reducing manual effort by 40%.',
    ],
  },
  {
    role: 'HR Data Analyst',
    company: 'Fourth Technologies',
    place: 'USA',
    period: 'Apr 2023 — Sep 2023',
    points: [
      'Designed HR dashboards covering turnover, headcount and core workforce metrics.',
      'Performed statistical analysis to support workforce planning and employee retention.',
      'Automated recurring HR reporting using Excel and Power BI; ran data audits and cleansing.',
    ],
  },
  {
    role: 'Data Analyst',
    company: 'PA Footwear Pvt Ltd',
    place: 'India',
    period: 'May 2021 — Apr 2023',
    points: [
      'Designed and maintained SQL and Python data pipelines, improving reporting efficiency by 30%.',
      'Built ETL workflows and PostgreSQL views to feed Power BI reporting.',
      'Created automation tools that cut manual processes by 60% and reduced reporting errors by 20%.',
    ],
  },
];

export const skills = [
  {
    group: 'Data & BI Tools',
    items: ['SQL (PostgreSQL)', 'Python', 'Power BI', 'Tableau', 'Advanced Excel', 'Microsoft Azure', 'Darwinbox (HRIS / ATS)', 'Jira', 'MS Office'],
  },
  {
    group: 'Analytics',
    items: ['Dashboard Development', 'KPI Reporting', 'ETL & Data Pipelines', 'Data Cleansing & Validation', 'Statistical Analysis', 'Demand Forecasting', 'Report Automation'],
  },
  {
    group: 'HR & Business',
    items: ['Recruitment Analytics', 'Time-to-Hire', 'Headcount & Turnover', 'Workforce Planning', 'Sales & Revenue Analytics', 'Marketing ROI', 'Customer Conversion'],
  },
  {
    group: 'Professional',
    items: ['Stakeholder Communication', 'Cross-functional Collaboration', 'Agile Methodology'],
  },
];

export const education = [
  { degree: 'Master of Science — Data Analytics', school: 'De Montfort University, Dubai', year: '2025' },
  { degree: 'Bachelor of Science — Statistics', school: 'University of Madras, India', year: '2023' },
];

export const certifications = [
  'Microsoft Certified: Azure Data Engineer Associate (DP-203)',
  'Data Analysis with Python — CognitiveClass',
  'Data Science with Python — Great Learning',
  'SQL & Relational Databases',
];

// Blog posts. These are starter drafts — rewrite them in your own words,
// or add new ones by copying an object below.
export const posts = [
  {
    slug: 'time-to-hire-dashboard',
    title: 'What a good time-to-hire dashboard actually shows',
    date: '2026-12-10',
    tag: 'Recruitment Analytics',
    readTime: '4 min read',
    excerpt:
      'Leaders rarely need more charts — they need the three numbers that tell them where hiring is stuck. Here is how I structure a weekly hiring view.',
    body: [
      'A weekly hiring dashboard has one job: show senior leadership, in under a minute, where the pipeline is healthy and where it is stuck.',
      'I start with three headline measures — fulfilment rate, average time-to-hire, and open requisitions by division. Everything else is a drill-down.',
      'The second layer breaks the pipeline into stages (sourced, screened, interviewed, offered, joined) so a bottleneck is visible as a gap, not a feeling.',
      'Finally, the data has to be trusted. A daily master tracker synchronised with the ATS keeps every number on the dashboard reconcilable to a real requisition.',
    ],
  },
  {
    slug: 'clean-hr-data',
    title: 'Clean HR data is a hiring advantage',
    date: '2026-11-22',
    tag: 'Data Quality',
    readTime: '3 min read',
    excerpt:
      'Duplicate requisitions, inconsistent job titles and missing dates quietly distort every HR metric. A few validation rules fix most of it.',
    body: [
      'Most HR reporting problems are data problems in disguise: the same role logged twice, a division spelled three ways, or a joining date that never got entered.',
      'Simple validation checks — unique requisition IDs, controlled lists for departments and titles, and mandatory stage dates — remove the majority of errors.',
      'In past roles, automated validation like this reduced reporting errors by around 20% and freed hours every week that used to go into manual fixes.',
    ],
  },
  {
    slug: 'statistics-to-people',
    title: 'From statistics to people analytics',
    date: '2026-10-30',
    tag: 'Career',
    readTime: '3 min read',
    excerpt:
      'A BSc in Statistics, an MSc in Data Analytics and roles across four industries — and why HR turned out to be the most interesting data of all.',
    body: [
      'I began with sales and operations data in manufacturing, moved through HR analytics and real-estate forecasting, and now work in recruitment at Masafi.',
      'The tools stayed similar — SQL, Python, Power BI — but people data is different. Every row is a person, and every metric changes a real decision about a team.',
      'That is what keeps me curious: using sound statistics to make hiring faster, fairer and easier to understand.',
    ],
  },
];
