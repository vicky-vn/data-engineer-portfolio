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
      title: 'AI UserOps Analyst (SME)',
      organization: 'Accenture',
      icon: 'organizations/accenture.png',
      period: 'Jan 2026 – Present',
      achievement: 'Process 20,000+ activity records per run across 8+ Delta tables.',
      description: 'Supporting a leading enterprise AI client across Microsoft Fabric data engineering, GenAI workflows and production reliability. Promoted to Subject Matter Expert in October 2026.',
      highlights: [
        'Develop automated ELT pipelines in Fabric Data Factory using Copy Activity and watermark-based incremental ingestion from Azure Blob Storage into OneLake, reducing manual effort by 20%.',
        'Cleanse and deduplicate activity records with PySpark across a Bronze–Silver–Gold Medallion lakehouse; implement SQL-based SCD Type 2 dimensional models for historical tracking and auditability.',
        'Build reusable PySpark and SQL frameworks for data profiling, schema validation and regression testing; create five reporting views and maintain 98%+ data consistency while supporting Azure DevOps CI/CD.',
        'Develop an internal RAG tool currently undergoing UAT, retrieving context from internal SOPs and public product documentation with prompt engineering, PII redaction and response grounding.',
        'Maintain Grafana observability dashboards for ingestion throughput, service health and API latency across 50+ integrations; triage incidents and perform root-cause analysis.',
        'Support retention, role-based access control and data governance across Fabric and OneLake in collaboration with business, security and compliance stakeholders.',
        'As SME, partner with core engineering teams to investigate production defects, resolve escalations and translate requirements into product and process improvements.',
      ],
      tags: ['Microsoft Fabric', 'PySpark', 'SQL', 'Data Factory', 'Delta Lake', 'RAG', 'Grafana', 'Azure DevOps'],
    },
    {
      id: 'windsor-data-engineering-intern',
      title: 'Data Engineer Intern',
      organization: 'University of Windsor',
      icon: 'organizations/university-of-windsor.svg',
      period: 'May 2025 – Aug 2025',
      achievement: 'Processed 1,000+ API records per batch and cut processing time by 30%.',
      description: 'Event-driven data integration and workforce analytics for an agricultural analytics platform.',
      highlights: [
        'Built incremental Python ETL pipelines with REST API pagination, triggered by database-entry alerts.',
        'Parsed semi-structured XML API responses using pandas and applied profiling, deduplication and cleansing to prepare 800+ records for analytics.',
        'Integrated external data with institutional SQL tables, refactored stored procedures and created reporting views.',
        'Refactored Python and SQL transformations to reduce end-to-end execution time by 30%.',
        'Built a Streamlit workforce-management module to track attendance, labour allocation, productive hours and corresponding wages for labour-cost analysis.',
      ],
      tags: ['Python', 'SQL', 'pandas', 'REST APIs', 'XML', 'Streamlit'],
    },
    {
      id: 'cognizant-software-engineer',
      title: 'Software Developer (Data)',
      organization: 'Cognizant',
      icon: 'organizations/cognizant.png',
      period: 'Jul 2020 – Apr 2023',
      achievement: 'Engineered data solutions for a learning platform serving approximately 400,000 users.',
      description: 'Data engineering and application development for a pharmaceutical client\'s enterprise learning platform, spanning an AWS/PostgreSQL data module and a .NET/SQL Server application development module.',
      highlights: [
        'Engineered event-driven ETL pipelines using AWS Glue (PySpark), Amazon S3 and AWS Lambda to ingest user activity logs and transform XML/JSON learning resource feeds into PostgreSQL.',
        'Cleansed, deduplicated and standardized master data across 15+ relational tables, optimizing SQL stored procedures and joins for consistent downstream reporting.',
        'Configured AWS Glue Data Catalog crawlers and Amazon Athena queries for schema discovery, data mapping, profiling and validation across raw and curated S3 datasets.',
        'Developed .NET REST APIs and optimized SQL Server stored procedures, views and CTEs for an Angular-based learning application.',
        'Performed system integration testing, regression testing and UAT defect resolution across Agile sprints, using Azure DevOps CI/CD to support reliable releases.',
        'Collaborated with pharmaceutical business stakeholders to establish KPI definitions, validation rules and compliance-related training metrics for dashboards and audit reporting.',
        'Authored functional and low-level design documents, translating business and technical requirements into specifications.',
      ],
      tags: ['AWS Glue', 'PySpark', 'Amazon S3', 'AWS Lambda', 'Athena', 'PostgreSQL', 'SQL Server', '.NET', 'Azure DevOps'],
    },
    {
      id: 'cognizant-intern',
      title: 'Intern',
      organization: 'Cognizant',
      icon: 'organizations/cognizant.png',
      period: 'Feb 2020 – Jun 2020',
      achievement: 'Automated batch ingestion of 500+ raw CSV onboarding files.',
      description: 'Databricks-based batch data engineering and onboarding analytics proof of concept.',
      highlights: [
        'Automated ingestion with Python, standardizing CSV encoding and delimiters and validating schemas before cloud storage landing.',
        'Processed 300MB+ of employee onboarding data using PySpark on Databricks, applying null handling, deduplication and joins before loading curated Delta Lake tables.',
        'Monitored scheduled Databricks jobs and used Spark logs to resolve malformed records, data type mismatches and corrupted CSV rows.',
        'Built curated SQL and PySpark summary tables for onboarding completion rates, module drop-offs and time-to-complete to support stakeholder validation.',
      ],
      tags: ['Python', 'PySpark', 'Databricks', 'Delta Lake', 'SQL', 'Batch Processing'],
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
      description: 'A local real-time data pipeline and live map that compares Toronto TTC bus and streetcar arrival predictions with scheduled service.',
      highlights: [
        'Built an Apache Kafka and Spark Structured Streaming pipeline for TTC arrival predictions; integrated GTFS Realtime and scheduled stop data by trip, route, stop sequence and service date.',
        'Implemented event-time deduplication and checkpoint recovery for duplicate feed events and stream restarts.',
        'Tested duplicate feed replay and restart recovery, reconciling all 2,697 rows across Delta Lake and PostgreSQL; visualized service comparisons in Streamlit.',
      ],
      tags: ['Apache Kafka', 'Spark Structured Streaming', 'PySpark', 'Delta Lake', 'PostgreSQL', 'Streamlit'],
      demoUrl: 'https://transitpulse-vn.streamlit.app/',
      previewUrl: 'https://storage.googleapis.com/s4a-prod-share-preview/default/st_app_screenshot_image/a32b653e-f52b-4ae6-b5a2-38d7f50b7bcd/Home_Page.png',
    },
    {
      id: 'retailflow',
      title: 'RetailFlow',
      description: 'A local PySpark and Delta Lake lakehouse processing one million synthetic retail orders into daily sales trends and inventory reports.',
      highlights: [
        'Implemented incremental Delta Lake MERGE operations for 15,000 late-arriving orders and 659 corrections without double-counting sales.',
        'Applied SCD Type 2 dimensional modeling to associate each order with its historical product price.',
        'Reconciled 720 sales aggregates against raw source data, tested pipeline recovery, and used pytest, Spark SQL and Streamlit for testing and sales and inventory reporting.',
      ],
      tags: ['PySpark', 'Spark SQL', 'Delta Lake', 'Streamlit', 'pytest'],
      demoUrl: 'https://retailflow-vn.streamlit.app/',
      previewUrl: 'https://storage.googleapis.com/s4a-prod-share-preview/default/st_app_screenshot_image/448641e0-8149-4b20-baff-d58ab9d0b08b/Home_Page.png',
    },
    {
      id: 'cryptoxtract',
      title: 'CryptoXtract',
      description: 'A Docker-containerized ETL pipeline that turns cryptocurrency market data into analytics-ready PostgreSQL datasets.',
      highlights: [
        'Built a Python ETL pipeline to extract market data from the CoinGecko REST API and containerized it with Docker.',
        'Loaded source data into PostgreSQL and used dbt to transform it into analytics-ready datasets.',
        'Developed a Streamlit dashboard for cryptocurrency market analytics.',
      ],
      tags: ['Python', 'CoinGecko API', 'dbt', 'Streamlit', 'PostgreSQL', 'Docker'],
      demoUrl: 'https://cryptoxtract-vn.streamlit.app/',
      previewUrl: 'https://storage.googleapis.com/s4a-prod-share-preview/default/st_app_screenshot_image/14ffddfb-6017-407f-bd43-7e05f22b851f/Home_Page.png',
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
