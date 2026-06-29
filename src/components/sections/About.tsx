import { Cloud, Database, GitBranch, Sparkles } from "lucide-react"

import { Section } from "@/components/common/Section"
import { Reveal } from "@/components/common/Reveal"
import { Card, CardContent } from "@/components/ui/card"
import { profile } from "@/data/profile"

const pillars = [
  {
    icon: Database,
    title: "Data Engineering",
    body: "Cost-effective ETL/ELT pipelines on Snowflake, BigQuery & Databricks — orchestrated with Airflow and modeled with dbt.",
  },
  {
    icon: Cloud,
    title: "Cloud Native",
    body: "Serverless, scalable architecture across GCP, AWS & Azure — Cloud Functions, Cloud Run, Dataflow and Kubernetes.",
  },
  {
    icon: Sparkles,
    title: "GenAI Integration",
    body: "Merging classic data engineering with LLMs, RAG, Salesforce Agentforce and EinsteinLLM for actionable insight.",
  },
  {
    icon: GitBranch,
    title: "CI/CD & DevOps",
    body: "Reliable delivery with GitHub Actions, Docker, Terraform and Datadog — automated testing and real-time validation.",
  },
]

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Bridging data engineering and business insight">
      <div className="grid gap-12 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <p className="text-lg leading-relaxed text-muted-foreground">{profile.summary}</p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08}>
              <Card className="h-full transition-colors hover:border-accent/40">
                <CardContent className="p-6">
                  <div className="mb-4 grid size-11 place-items-center rounded-lg bg-accent/10 text-accent">
                    <pillar.icon className="size-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pillar.body}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
