import type { ExperienceItem } from "@/types/portfolio"

export const experience: ExperienceItem[] = [
  {
    company: "Shoolin Business Consulting",
    role: "Senior Data Engineer",
    location: "Jaipur, IN",
    period: "Jul 2025 - Present",
    start: "2025-07",
    current: true,
    highlights: [
      "Engineered scalable Python data pipelines using Dockerized Apache Airflow for ingestion into Snowflake, with full CI/CD automation via GitHub Actions.",
      "Designed robust Snowflake architecture and dimensional models for analytics, using advanced SQL and dbt for performance tuning and role-based security.",
      "Deployed EinsteinLLM models for Slack channel clustering and built an A/B testing framework with Salesforce Agentforce to deliver actionable insights to stakeholders.",
    ],
    stack: ["Python", "Airflow", "Snowflake", "dbt", "GitHub Actions", "EinsteinLLM", "Agentforce"],
  },
  {
    company: "Meraki Ventures",
    role: "Senior Data Engineer",
    location: "Pune, IN",
    period: "Feb 2025 - Jun 2025",
    start: "2025-02",
    highlights: [
      "Developed a high-performance, serverless data pipeline on GCP using Cloud Functions to process large datasets, integrating dbt-based transformation and automated unit testing.",
      "Streamlined ETL execution by overhauling Airflow DAGs and optimizing Cloud SQL configurations, improving system speed and operational cost efficiency.",
      "Implemented CI/CD workflows with GitHub Actions and Datadog for continuous deployment and reliable, real-time data validation for business reporting.",
    ],
    stack: ["GCP", "Cloud Functions", "dbt", "Airflow", "Cloud SQL", "Datadog", "GitHub Actions"],
  },
  {
    company: "Blenheim Chalcot",
    role: "Senior GCP DevOps Data Engineer",
    location: "Mumbai, IN",
    period: "Feb 2022 - Jan 2025",
    start: "2022-02",
    highlights: [
      "Built and optimized large-scale data ingestion pipelines using Airbyte, Kafka, Hadoop, and Spark to support critical mortgage validation and decision engines.",
      "Standardized data transformation and quality assurance using dbt (Jinja templating, modular models), ensuring consistent, reliable analytics across the enterprise.",
      "Orchestrated end-to-end CI/CD and deployment workflows using Docker, GitHub Actions, and GCP Cloud Run to enhance scalability and reduce operational overhead.",
      "Monitored pipeline health and system performance via GCP logs, driving data-driven decisions through automated dashboards and APIs.",
    ],
    stack: ["GCP", "Airbyte", "Kafka", "Hadoop", "Spark", "dbt", "Docker", "Cloud Run"],
  },
  {
    company: "E-Zest Solution",
    role: "Data Engineer",
    location: "Pune, IN",
    period: "Jun 2021 - Feb 2022",
    start: "2021-06",
    highlights: [
      "Designed scalable Snowflake data warehouses and configured Kafka for real-time data streams, optimizing data flow efficiency.",
      "Developed Dataflow APIs and automation frameworks using Apache Spark and DataOps tools to streamline machine learning pipelines.",
    ],
    stack: ["Snowflake", "Kafka", "Apache Spark", "Dataflow", "DataOps"],
  },
  {
    company: "Tata Consultancy Services",
    role: "Software Engineer",
    location: "Kolkata, IN",
    period: "Jul 2018 - May 2021",
    start: "2018-07",
    highlights: [
      "Used machine learning algorithms and statistical analysis to detect anomalies in financial datasets, enhancing risk identification and auditing.",
      "Built predictive models for invoice classification and feature extraction to improve classification accuracy.",
      "Engineered a Java-based automated testing framework to validate data accuracy across databases, significantly reducing unit and functional testing time.",
    ],
    stack: ["Python", "Java", "Machine Learning", "Statistical Analysis"],
  },
]
