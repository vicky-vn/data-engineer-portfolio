export type PortfolioLink = {
  label: string
  href: string
}

export type PortfolioEntry = {
  id: string
  title: string
  organization?: string
  period?: string
  icon?: string
  achievement?: string
  description?: string
  highlights?: string[]
  tags?: string[]
  demoUrl?: string
  previewUrl?: string
  links?: PortfolioLink[]
}

type SkillGroup = {
  id: string
  title: string
  tools: string[]
  moreTools?: string[]
}

type Portfolio = {
  name: { first: string; last: string; nickname: string }
  profilePicture: { file: string; alt: string }
  roles: string[]
  focus: string[]
  location: string
  headline: string
  overview: {
    years: number
    fortune500Companies: number
    expertise: string[]
  }
  about: string[]
  skills: SkillGroup[]
  experience: PortfolioEntry[]
  education: PortfolioEntry[]
  projects: PortfolioEntry[]
  certifications: PortfolioEntry[]
  resume: { file: string }
  contact: { email: string; links: (PortfolioLink & { icon?: string })[] }
}

export const portfolio: Portfolio = {
  name: { first: 'Vignesh', last: 'Natarajan', nickname: 'Vin' },
  profilePicture: { file: 'vignesh-natarajan.jpg', alt: 'Portrait of Vignesh Natarajan' },
  roles: ['Data Engineer'],
  focus: ['ETL Pipelines', 'Lakehouses', 'Data Modeling'],
  location: 'Ontario, Canada',
  headline: 'Certified in data engineering by Microsoft and AWS',
  overview: {
    years: 4,
    fortune500Companies: 2,
    expertise: ['Python', 'SQL', 'PySpark', 'Microsoft Fabric', 'AWS Glue', 'dbt', 'Apache Airflow'],
  },
  about: [
    'I specialize in cloud data engineering on Microsoft Fabric and AWS, with a focus on ETL architecture, lakehouse design, and data quality.',
    'My core stack includes Fabric Data Factory and AWS Glue for ingestion, Python and PySpark for transformation, and SQL and dbt for data modeling and validation.',
  ],
  skills: [
    {
      id: 'data-pipelines',
      title: 'ETL & Orchestration',
      tools: ['Apache Airflow', 'AWS Glue', 'Fabric Data Factory', 'dbt'],
      moreTools: ['REST APIs', 'Flask', 'FastAPI', 'OAuth 2.0', 'OpenAI API', 'cron'],
    },
    {
      id: 'spark-lakehouse',
      title: 'Spark & Lakehouses',
      tools: ['PySpark', 'Spark SQL', 'Databricks', 'Delta Lake'],
      moreTools: ['Medallion Architecture', 'Z-Ordering', 'Parquet', 'ORC', 'Avro'],
    },
    {
      id: 'cloud-platforms',
      title: 'Cloud & DevOps',
      tools: ['Microsoft Fabric', 'OneLake', 'Amazon S3'],
      moreTools: ['Fabric Lakehouse', 'Docker', 'Git', 'GitHub Copilot'],
    },
    {
      id: 'languages-frameworks',
      title: 'Languages & Libraries',
      tools: ['Python', 'SQL', 'pandas', 'NumPy'],
      moreTools: ['Java', 'JavaScript', 'Bash'],
    },
    {
      id: 'databases',
      title: 'Databases & Modeling',
      tools: ['SQL Server', 'PostgreSQL', 'Data Modeling'],
      moreTools: ['MongoDB', 'Stored Procedures', 'Indexing', 'Query Tuning'],
    },
    {
      id: 'data-quality',
      title: 'Data Quality & Reporting',
      tools: ['Data Validation', 'Data Lineage', 'Power BI'],
      moreTools: ['Deduplication', 'SQL Views', 'Schema Validation'],
    },
  ],

  experience: [
    {
      id: 'accenture-ai-userops',
      title: 'AI UserOps Analyst',
      organization: 'Accenture',
      icon: 'organizations/accenture.png',
      period: 'Jan 2026 – Present',
      achievement: 'Built a daily pipeline that cleans 20,000+ activity records per run.',
      description: 'Microsoft Fabric lakehouse for user activity analytics, with daily ingestion through Data Factory, PySpark transformations, and SQL validation.',
      highlights: [
        'Scheduled daily imports of 10+ JSON files in Fabric Data Factory, cutting manual work by 20%.',
        'Parsed and deduplicated events in PySpark notebooks and applied Z-Ordering to the Delta tables.',
        'Separated raw events, cleaned records and reporting data across 8+ Delta tables in Bronze, Silver and Gold layers.',
        'Created five SQL views and wrote validation queries to keep data consistency at 98% or higher across lakehouse datasets.',
      ],
      tags: ['Microsoft Fabric', 'PySpark', 'Data Factory', 'Delta Lake', 'SQL'],
    },
    {
      id: 'windsor-data-engineering-intern',
      title: 'Data Engineer Intern',
      organization: 'University of Windsor',
      icon: 'organizations/university-of-windsor.svg',
      period: 'May 2025 – Aug 2025',
      achievement: 'Cut processing time by 30% for batches of 1,000+ API records.',
      description: 'Python and pandas ETL pipeline integrating public REST API data with university records in SQL.',
      highlights: [
        'Automated requests to public REST APIs, fetching 50 records per page until each batch was complete.',
        'Parsed XML responses into pandas DataFrames and standardized more than 800 records.',
        'Loaded the cleaned records into internal SQL tables so reports could combine both sources.',
        'Refactored the Python transformations to reduce the time from extraction to the final SQL load.',
      ],
      tags: ['Python', 'pandas', 'SQL', 'REST APIs', 'XML'],
    },
    {
      id: 'cognizant-software-engineer',
      title: 'Software Engineer (Data)',
      organization: 'Cognizant',
      icon: 'organizations/cognizant.png',
      period: 'Jul 2020 – Apr 2023',
      achievement: 'Transformed and cataloged 500+ S3 datasets with AWS Glue.',
      description: 'Enterprise data integration and reporting across Amazon S3, AWS Glue, dbt, and SQL Server.',
      highlights: [
        'Built Flask APIs and validation pipelines to load master data from CSV files and external APIs into SQL Server.',
        'Standardized records across 15+ tables, improving reporting accuracy by 30%.',
        'Tuned stored procedures and indexes to cut query execution time by 40% for a web application.',
        'Built 20+ dbt models to trace how source data changed at each transformation step, improving lineage tracking by 25%.',
      ],
      tags: ['AWS Glue', 'SQL Server', 'Amazon S3', 'dbt', 'Flask'],
    },
    {
      id: 'cognizant-intern',
      title: 'Intern',
      organization: 'Cognizant',
      icon: 'organizations/cognizant.png',
      period: 'Feb 2020 – Jun 2020',
      achievement: 'Automated batch ingestion for 500+ CSV files with Python.',
      description: 'Batch ingestion and data cleansing with Python and PySpark on Databricks.',
      highlights: [
        'Cleaned and transformed datasets of 300 MB or more with PySpark on Databricks.',
        'Wrote Python scripts to configure file imports and feed CSV records into batch pipelines.',
        'Monitored batch jobs and traced load failures through the logs, helping reduce errors by 10%.',
      ],
      tags: ['PySpark', 'Databricks', 'Python', 'Batch Processing'],
    },
  ],
  education: [
    {
      id: 'university-of-windsor-applied-computing',
      title: 'Master of Applied Computing',
      organization: 'University of Windsor · Windsor, ON',
      icon: 'organizations/university-of-windsor.svg',
      period: 'May 2024 – Aug 2025',
    },
    {
      id: 'srm-computer-science-engineering',
      title: 'Bachelor of Technology in Computer Science & Engineering',
      organization: 'SRM Institute of Science & Technology',
      icon: 'organizations/srm-institute.png',
      period: 'Jul 2016 – Jun 2020',
    },
  ],
  projects: [
    {
      id: 'transitpulse',
      title: 'TransitPulse Toronto',
      description: 'A live map of Toronto buses and streetcars that compares TTC arrival predictions with scheduled service.',
      highlights: [
        'Matched GTFS Realtime predictions to scheduled stops by trip, route, stop sequence and service date.',
        'Built a local Kafka and Spark Structured Streaming pipeline with checkpoint recovery and event-time deduplication.',
        'Replayed a duplicate feed, restarted the stream and verified that all 2,697 rows matched across Delta Lake and PostgreSQL.',
      ],
      tags: ['Apache Kafka', 'PySpark', 'Delta Lake', 'PostgreSQL', 'Streamlit'],
      demoUrl: 'https://transitpulse-vn.streamlit.app/',
      previewUrl: 'https://storage.googleapis.com/s4a-prod-share-preview/default/st_app_screenshot_image/a32b653e-f52b-4ae6-b5a2-38d7f50b7bcd/Home_Page.png',
    },
    {
      id: 'retailflow',
      title: 'RetailFlow',
      description: 'A local PySpark lakehouse that turns one million synthetic retail orders into daily sales trends and inventory reports.',
      highlights: [
        'Used Delta Lake merges to process 15,000 late orders and 659 corrections without double-counting sales.',
        'Matched each order to its historical price using a Type 2 slowly changing dimension.',
        'Reconciled 720 sales totals by date, product and channel against the raw files and tested recovery after an interrupted run.',
      ],
      tags: ['PySpark', 'Spark SQL', 'Delta Lake', 'Streamlit', 'pytest'],
      demoUrl: 'https://retailflow-vn.streamlit.app/',
      previewUrl: 'https://storage.googleapis.com/s4a-prod-share-preview/default/st_app_screenshot_image/448641e0-8149-4b20-baff-d58ab9d0b08b/Home_Page.png',
    },
    {
      id: 'cryptoxtract',
      title: 'CryptoXtract',
      description: 'A containerized ETL pipeline that turns CoinGecko market data into an analytics-ready PostgreSQL dataset.',
      tags: ['Python', 'dbt', 'Streamlit', 'PostgreSQL', 'Docker'],
      demoUrl: 'https://cryptoxtract-vn.streamlit.app/',
      previewUrl: 'https://storage.googleapis.com/s4a-prod-share-preview/default/st_app_screenshot_image/14ffddfb-6017-407f-bd43-7e05f22b851f/Home_Page.png',
    },
    {
      id: 'filterit',
      title: 'FilterIt',
      description: 'A privacy firewall that redacts sensitive information before it reaches a language model.',
      highlights: [
        'Integrated spaCy and OpenAI APIs to automate PII detection and redaction.',
        'Added two-factor authentication and documented the app architecture, API integrations, database interactions, and data flows.',
      ],
      tags: ['Python', 'Flask', 'React', 'MongoDB', 'spaCy', 'OpenAI APIs'],
      links: [
        { label: 'View on GitHub', href: 'https://github.com/vicky-vn/filterIt' },
      ],
    },
  ],
  certifications: [
    {
      id: 'microsoft-fabric-data-engineer',
      title: 'Microsoft Certified: Fabric Data Engineer Associate',
      organization: 'Microsoft Fabric',
      period: '2025',
      icon: 'badges/microsoft-fabric.svg',
      links: [{ label: 'View credential', href: 'https://learn.microsoft.com/api/credentials/share/en-gb/VigneshNatarajan-9519/F8CABD9BBE75DA01?sharingId=E19FBC24B7352431' }],
    },
    {
      id: 'aws-data-engineer-associate',
      title: 'AWS Certified Data Engineer – Associate',
      organization: 'Amazon Web Services',
      period: '2025',
      icon: 'badges/aws-data-engineer.png',
      links: [{ label: 'View credential', href: 'https://www.credly.com/badges/ec5113dd-c63f-4240-b2e9-87be97fcf259/public_url' }],
    },
    {
      id: 'microsoft-azure-data-fundamentals',
      title: 'Microsoft Certified: Azure Data Fundamentals',
      organization: 'Microsoft Azure',
      period: '2023',
      icon: 'badges/microsoft-fundamentals.svg',
      links: [{ label: 'View credential', href: 'https://www.credly.com/badges/b96a886b-77e9-494e-a216-720215cb18ba/public_url' }],
    },
    {
      id: 'microsoft-azure-ai-fundamentals',
      title: 'Microsoft Certified: Azure AI Fundamentals',
      organization: 'Microsoft Azure',
      period: '2023',
      icon: 'badges/microsoft-fundamentals.svg',
      links: [{ label: 'View credential', href: 'https://www.credly.com/badges/77da1e90-07a5-4bec-b983-f3839839bd5e/public_url' }],
    },
    {
      id: 'microsoft-power-platform-fundamentals',
      title: 'Microsoft Certified: Power Platform Fundamentals',
      organization: 'Microsoft Power Platform',
      period: '2023',
      icon: 'badges/microsoft-fundamentals.svg',
      links: [{ label: 'View credential', href: 'https://www.credly.com/badges/ae1bb6f3-da67-4ac1-a8f9-c322292d3fc7/public_url' }],
    },
    {
      id: 'microsoft-azure-fundamentals',
      title: 'Microsoft Certified: Azure Fundamentals',
      organization: 'Microsoft Azure',
      period: '2023',
      icon: 'badges/microsoft-fundamentals.svg',
      links: [{ label: 'View credential', href: 'https://www.credly.com/badges/f2c921ea-a486-4f74-bec6-4f8e6d08ed0c/public_url' }],
    },
  ],
  resume: { file: 'Vignesh_Natarajan_Resume.pdf' },
  contact: {
    email: 'vikky33.nv@gmail.com',
    links: [
      { label: 'LinkedIn', href: 'https://linkedin.com/in/vicky-vn', icon: 'contact/linkedin.svg' },
      { label: 'GitHub', href: 'https://github.com/vicky-vn', icon: 'contact/github.svg' },
      { label: 'Credly', href: 'https://www.credly.com/users/vicky-vn', icon: 'contact/credly.svg' },
    ],
  },
}

export const fullName = [portfolio.name.first, portfolio.name.last].filter(Boolean).join(' ')
export const initials = [portfolio.name.first, portfolio.name.last].map((part) => part[0] ?? '').join('')
export const profilePictureUrl = publicFileUrl(portfolio.profilePicture.file)
export const resumeUrl = publicFileUrl(portfolio.resume.file)

export function publicFileUrl(file: string) {
  const path = file.trim().replace(/^\/+/, '')
  return path ? import.meta.env.BASE_URL + path : ''
}
