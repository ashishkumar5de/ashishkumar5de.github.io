import { ArrowUpRight, BrainCircuit, Database, Workflow } from "lucide-react"

import { Github } from "@/components/icons/BrandIcons"
import { Section } from "@/components/common/Section"
import { Reveal } from "@/components/common/Reveal"
import { TiltCard } from "@/components/common/TiltCard"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { projects } from "@/data/projects"
import { profile } from "@/data/profile"

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title="Projects"
      description="A mix of data pipelines, RAG apps and tooling — built in the open."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={(i % 3) * 0.08} className="h-full">
            <TiltCard className="h-full">
              <Card className="group flex h-full flex-col overflow-hidden bg-transparent border-0 relative">
                <div className="absolute inset-0 glass opacity-100 group-hover:bg-white/5 transition-colors duration-500 z-0"></div>
                
                {/* Glowing border effect on hover */}
                <div className="absolute inset-0 border border-transparent group-hover:border-accent/30 rounded-xl transition-colors duration-500 z-10 pointer-events-none"></div>

                <CardContent className="flex flex-1 flex-col p-6 z-20 relative">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="flex items-center gap-2 font-display text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                      {project.tags.some(t => ["GenAI", "Gemini", "LLM", "RAG", "Generative AI"].includes(t)) ? (
                        <BrainCircuit className="size-5 text-accent" />
                      ) : project.tags.some(t => ["ETL", "DuckDB", "Snowflake"].includes(t)) ? (
                        <Database className="size-5 text-accent" />
                      ) : (
                        <Workflow className="size-5 text-accent" />
                      )}
                      {project.name}
                    </h3>
                    {project.featured && (
                      <Badge variant="accent" className="shrink-0 bg-accent/20 text-accent border-accent/30 shadow-[0_0_10px_rgba(0,255,255,0.2)]">
                        Featured
                      </Badge>
                    )}
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground group-hover:text-foreground/90 transition-colors">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="font-mono text-xs bg-background/50 border-border/50">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-border/50 pt-5">
                    {project.repo && (
                      <Button asChild variant="ghost" size="sm" className="px-3 hover:bg-accent/10 hover:text-accent transition-colors">
                        <a href={project.repo} target="_blank" rel="noreferrer">
                          <Github className="size-4 mr-1.5" /> Code
                        </a>
                      </Button>
                    )}
                    {project.demo && (
                      <Button asChild variant="ghost" size="sm" className="px-3 hover:bg-accent/10 hover:text-accent transition-colors">
                        <a href={project.demo} target="_blank" rel="noreferrer">
                          <ArrowUpRight className="size-4 mr-1.5" /> Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 flex justify-center">
        <Button asChild variant="outline">
          <a href={profile.github} target="_blank" rel="noreferrer">
            <Github className="size-4" /> View all on GitHub
          </a>
        </Button>
      </Reveal>
    </Section>
  )
}
