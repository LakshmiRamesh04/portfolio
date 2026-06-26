export const siteConfig = {
  name: 'Lakshmi M R | Data Analyst',
  description: 'Premium cinematic Data Analyst portfolio',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  author: 'Lakshmi M R',
  email: 'lakshmiramesh4427@gmail.com',
  social: {
    github: 'https://github.com/LakshmiRamesh04',
    linkedin: 'https://www.linkedin.com/in/lakshmi-m-r-b9001b2a1',
  },
  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
};

export const portfolioData = {
  hero: {
    name: 'Lakshmi M R',
    title: 'Data Analyst',
    subtitle: 'Transforming data into actionable business insights through analytics, reporting, and visualization.',
    badges: ['SQL', 'Power BI', 'Excel', 'Python', 'Java', 'Data Analytics'],
    cta: {
      primary: { label: 'View Projects', href: '#projects' },
      secondary: { label: 'Download Resume', href: '/resume.pdf' },
      tertiary: { label: 'Contact Me', href: '#contact' },
    },
  },
  about: {
    heading: 'WHO I AM',
    content: 'Data Analyst with experience in SQL, Excel, Power BI, and dashboard reporting, transforming raw data into actionable business insights. Skilled in data cleaning, validation, KPI tracking, and workflow optimization, with a strong focus on data quality and business impact. Passionate about leveraging analytics to support data-driven decision-making and improve operational efficiency.',
  },
  skills: {
    categories: [
      {
        name: 'Data Analytics',
        items: ['Data Analysis', 'Data Cleaning', 'Data Wrangling', 'Data Validation', 'KPI Tracking', 'Business Reporting'],
      },
      {
        name: 'Programming',
        items: ['SQL', 'Java', 'Python'],
      },
      {
        name: 'Visualization',
        items: ['Power BI', 'Excel', 'Dashboard Development'],
      },
      {
        name: 'Business',
        items: ['Agile', 'Scrum', 'Process Improvement', 'Root Cause Analysis', 'Stakeholder Management'],
      },
    ],
  },
  experience: [
    {
      role: 'Technical Support Analyst',
      company: 'Kyndryl',
      period: 'Jun 2025 - Present',
      achievements: [
        'Improved data accuracy by 20%',
        'Dashboard KPI tracking',
        'SQL and Excel reporting',
        'Reduced reporting turnaround by 15%',
      ],
    },
    {
      role: 'Data Science Intern',
      company: 'Skill Forge',
      period: 'Jun 2024 - Jul 2024',
      achievements: [
        'Power BI reporting',
        'SQL analysis',
        'Improved reporting visibility by 15%',
      ],
    },
  ],
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Bengaluru North University',
    period: '2021 - 2024',
    gpa: '9.8',
  },
  projects: [
    {
      title: 'ServiceNow ITSM Ticket Analysis',
      description: 'Built an interactive Power BI dashboard to monitor SLA compliance, ticket trends, and operational KPIs, improving visibility and accelerating decision-making.',
      highlights: ['Data Cleaning', 'Data Transformation', 'KPI Monitoring', 'SLA Tracking', 'Executive Reporting'],
      technologies: ['Power BI', 'Excel', 'ServiceNow'],
    },
  ],
  achievements: [
    {
      metric: '1+ Years',
      label: 'Experience',
    },
    {
      metric: '20%',
      label: 'Data Accuracy Improvement',
    },
    {
      metric: '15%',
      label: 'Faster Reporting',
    },
    {
      metric: '5+',
      label: 'Dashboards Developed',
    },
  ],
  contact: {
    email: 'lakshmiramesh4427@gmail.com',
    github: 'https://github.com/LakshmiRamesh04',
    linkedin: 'https://www.linkedin.com/in/lakshmi-m-r-b9001b2a1',
    message: 'Let\'s connect and explore how data-driven insights can transform your business.',
  },
};
