// Single source of truth for the multi-page portfolio content.
// Only facts supplied by Sijan (or pulled from the public Tableau profile) live here —
// nothing is invented. Fields marked TODO are waiting on CV details.

export const contact = {
  name: 'Sijan Kasalawat',
  role: 'Full-Stack Developer & Data Analyst',
  email: 'sijankasalawat333@gmail.com',
  phone: '+977 9840208294',
  phoneHref: 'tel:+9779840208294',
  location: 'Bhaktapur, Nepal',
  linkedin: 'https://www.linkedin.com/in/sijan-kasalawat-617817221/',
  github: 'https://github.com/sijankasalawat',
  tableau: 'https://public.tableau.com/app/profile/sijan.kasalawat/vizzes',
  instagram: 'https://www.instagram.com/justclick3339/',
  cv: '/Sijan-Kasalawat-CV.pdf',
};

export type ExperienceItem = {
  role: string;
  company: string;
  start: string;
  end: string; // 'Present' for the current role
  link?: string;
  // TODO: fill these from the CV — sections are hidden while empty.
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: 'Project Manager',
    company: 'Riders Choice Nepal',
    start: 'June 2026', // TODO: confirm start month (joined after Little Puma)
    end: 'Present',
    link: 'https://riderschoicenepal.com.np/',
    responsibilities: [
      'Managing various projects, including the Riders Choice Nepal e-commerce platform (riderschoicenepal.com.np).',
    ],
    technologies: [],
    achievements: [],
  },
  {
    role: 'Full-Stack Developer & Data Analyst',
    company: 'Little Puma',
    start: 'October 2025',
    end: 'May 2026',
    responsibilities: [],
    technologies: [],
    achievements: [],
  },
  {
    role: 'Full-Stack Developer',
    company: 'Green Mantis',
    start: 'February 2024',
    end: 'October 2025',
    responsibilities: [],
    technologies: [],
    achievements: [],
  },
  {
    role: 'Intern',
    company: 'Uranus Tech Nepal',
    start: 'June 2023',
    end: 'December 2023',
    responsibilities: [],
    technologies: [],
    achievements: [],
  },
];

export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  { id: 'programming', title: 'Programming', description: 'Languages I write and analyse data with.', skills: ['Python', 'R', 'SQL'] },
  { id: 'frameworks', title: 'Frameworks', description: 'Building full-stack web applications.', skills: ['React', 'Next.js', 'Node.js', 'Express.js', 'MERN Stack'] },
  { id: 'database', title: 'Database', description: 'Storing and querying application data.', skills: ['MongoDB', 'SQL'] },
  { id: 'analytics', title: 'Data Analytics', description: 'Turning raw data into decisions.', skills: ['Power BI', 'Tableau', 'Excel', 'Tableau Prep'] },
  { id: 'tools', title: 'Tools', description: 'Day-to-day development and delivery.', skills: ['Git', 'GitHub', 'VS Code', 'AWS', 'Airflow', 'WordPress'] },
  { id: 'design', title: 'Design', description: 'Interfaces and visual assets.', skills: ['Figma', 'Canva'] },
  { id: 'methodologies', title: 'Methodologies', description: 'How I plan and ship work with teams.', skills: ['Agile', 'Scrum', 'Trello'] },
];

export type AnalyticsCapability = { title: string; description: string; icon: 'powerbi' | 'tableau' | 'sql' | 'python' | 'bi' | 'business' };

export const analyticsCapabilities: AnalyticsCapability[] = [
  { icon: 'powerbi', title: 'Power BI Dashboards', description: 'Interactive dashboards and reports that put key metrics in front of decision makers.' },
  { icon: 'tableau', title: 'Tableau Visualizations', description: 'Visual analysis published on Tableau Public — KPIs, clustering, cohorts, forecasting and more.' },
  { icon: 'sql', title: 'SQL Data Analysis', description: 'Querying, joining and aggregating relational data to answer business questions.' },
  { icon: 'python', title: 'Python Data Analysis', description: 'Cleaning, exploring and analysing datasets with Python.' },
  { icon: 'bi', title: 'Business Intelligence & Reporting', description: 'Recurring reports and KPI tracking that stay consistent and easy to read.' },
  { icon: 'business', title: 'Sales, Customer & Product Analysis', description: 'Sales trends, customer behaviour and product performance analysis.' },
];

// Pulled from https://public.tableau.com/app/profile/sijan.kasalawat/vizzes
export type TableauViz = { title: string; workbook: string; view: string; tags: string[] };

export const tableauVizzes: TableauViz[] = [
  { title: 'Year over Year Sales (Trend Analysis)', workbook: 'YearoveryearsalesTrendAnalysis', view: 'YearOverYearSalesTrendAnalysis', tags: ['Sales'] },
  { title: 'Performance Analysis', workbook: 'PerformanceAnalisis', view: 'QuadrantAnalysis', tags: ['Product'] },
  { title: 'Cohort', workbook: 'Cohort_17071564806320', view: 'Cohort', tags: ['Customer'] },
  { title: 'Market Basket', workbook: 'MarketBasket_17071571473180', view: 'Sheet12', tags: ['Customer', 'Product'] },
  { title: 'Pareto', workbook: 'Pareto_17071559910000', view: 'ParetoDashboard', tags: ['Product', 'Sales'] },
  { title: 'Forecasting', workbook: 'Forecasting_17071561586580', view: 'Forecasting', tags: ['Sales'] },
  { title: 'Football Analysis', workbook: 'footballanalysis_17175539629200', view: 'Gameanalysisofliverpoolandtottenham', tags: ['Sports'] },
  { title: 'Cluster Analysis by Profit and Sales', workbook: 'clusteranalysisaccordingtoprofitandsales', view: 'ClusterAnalysis', tags: ['Sales'] },
  { title: 'Cluster of Discount and Sales', workbook: 'clusterofdiscountandsales', view: 'Sheet2', tags: ['Sales'] },
  { title: 'K-Means Cluster (Map)', workbook: 'KmeansCusterMap', view: 'KmeansCLUSTER', tags: ['Clustering'] },
  { title: 'Top N and Bottom N', workbook: 'TopNandBottomN_17071578311290', view: 'TopNandBottomN', tags: ['Product'] },
  { title: 'Advanced What-If Analysis', workbook: 'AdvamceWhatifanalysis', view: 'Dashboard4', tags: ['Scenario'] },
  { title: 'What-If Analysis', workbook: 'Whatifanalysis_17071612489050', view: 'Dashboard3', tags: ['Scenario'] },
  { title: 'KPI Next to Bar over Year', workbook: 'KPInexttobaroveryear', view: 'KPINEXTTOBAR', tags: ['KPI'] },
  { title: 'KPI Next to Bar', workbook: 'KPInexttobar_17071563113730', view: 'Sheet1', tags: ['KPI'] },
  { title: 'KPI Donut', workbook: 'kpidonut_17071589316390', view: 'KPIDONUT', tags: ['KPI'] },
  { title: 'Map Layer Donut', workbook: 'Maplayerdonut', view: 'MapLayer', tags: ['Geo'] },
  { title: "Benford's Law", workbook: 'Benfordslaw_17071627923410', view: 'Benfordslaw', tags: ['Statistics'] },
  { title: 'Panel Chart', workbook: 'Panelchart_17071630327340', view: 'PanelChart', tags: ['Chart'] },
  { title: 'Bar Code', workbook: 'BarCode_17071596629370', view: 'Dashboard2', tags: ['Chart'] },
  { title: 'Calendar', workbook: 'Calender_17071642872540', view: 'Dashboard5', tags: ['Chart'] },
  { title: 'Word Cloud', workbook: 'wordcloud_17071557665490', view: 'Wordcloud', tags: ['Text'] },
];

// Static PNG render of the viz (use with referrerPolicy="no-referrer" — Tableau serves a placeholder to hotlinked requests)
export const tableauThumb = (v: TableauViz) =>
  `https://public.tableau.com/views/${v.workbook}/${v.view}.png?:display_static_image=y&:showVizHome=n`;
export const tableauEmbed = (v: TableauViz) =>
  `https://public.tableau.com/views/${v.workbook}/${v.view}?:showVizHome=no&:embed=true&:toolbar=yes&:tabs=no`;
export const tableauPage = (v: TableauViz) => `https://public.tableau.com/app/profile/sijan.kasalawat/viz/${v.workbook}/${v.view}`;

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/skills', label: 'Skills' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/play', label: 'Play' },
  { to: '/contact', label: 'Contact' },
];
