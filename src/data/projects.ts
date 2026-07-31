import type { Project } from "@/types/portfolio"

export const projects: Project[] = [
  {
    name: "GenAI Data Observability Agent",
    description:
      "An intelligent Python co-pilot that monitors dbt pipelines, detects data anomalies in DuckDB, and uses the Gemini LLM to generate plain-English root cause analyses and SQL fixes.",
    tags: ["Python", "dbt", "DuckDB", "Generative AI", "Gemini"],
    featured: true,
    repo: "https://github.com/ashishkumar5de/dbt-genai-copilot",
  },
  {
    name: "Duckle",
    description:
      "Local-first ETL/ELT studio — a drag-and-drop visual pipeline designer that compiles to SQL and runs on DuckDB. Tiny desktop app, no servers, git-friendly workspaces.",
    tags: ["DuckDB", "ETL", "SQL", "Desktop", "Local-first"],
    repo: "https://github.com/ashishkumar5de/duckle",
    featured: true,
  },
  {
    name: "PDF-QL",
    description:
      "Retrieval app that ingests uploaded PDFs and answers natural-language questions using Google Gemini — a practical RAG pipeline over documents.",
    tags: ["RAG", "Google Gemini", "Python", "LLM"],
    language: "Python",
    repo: "https://github.com/ashishkumar5de/PDF-QL",
    featured: true,
  },
  {
    name: "ETL-Snowflake",
    description:
      "Configurable ETL framework that moves data from flat files into Snowflake with clean, repeatable load logic.",
    tags: ["Snowflake", "ETL", "Python"],
    language: "Python",
    repo: "https://github.com/ashishkumar5de/ETL-Snowflake",
    featured: true,
  },
  {
    name: "PDF RAG QA",
    description:
      "Retrieval-augmented question answering over PDF corpora — chunking, embeddings, and grounded answers.",
    tags: ["RAG", "Embeddings", "Python"],
    language: "Python",
    repo: "https://github.com/ashishkumar5de/pdf-rag-qa",
  },
  {
    name: "ETL Notifier Pipeline",
    description:
      "Event-driven ETL pipeline with built-in notifications to surface job status and data-quality signals.",
    tags: ["ETL", "Automation", "Python"],
    language: "Python",
    repo: "https://github.com/ashishkumar5de/etl-notifier-pipeline",
  },
  {
    name: "Web Crawler",
    description:
      "Lightweight URL crawler that fetches and aggregates top stories for a given source.",
    tags: ["Crawler", "Python"],
    language: "Python",
    repo: "https://github.com/ashishkumar5de/webcrawler",
  },
]
