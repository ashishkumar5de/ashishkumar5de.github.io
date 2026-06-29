import { ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"

import { Github } from "@/components/icons/BrandIcons"
import { Section } from "@/components/common/Section"
import { Reveal } from "@/components/common/Reveal"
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
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={(i % 3) * 0.08} className="h-full">
            <motion.div
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="h-full"
            >
              <Card className="group flex h-full flex-col transition-colors hover:border-accent/40 hover:shadow-lg">
              <CardContent className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold">{project.name}</h3>
                  {project.featured && (
                    <Badge variant="accent" className="shrink-0">
                      Featured
                    </Badge>
                  )}
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="font-mono text-[11px]">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
                  {project.repo && (
                    <Button asChild variant="ghost" size="sm" className="px-2">
                      <a href={project.repo} target="_blank" rel="noreferrer">
                        <Github className="size-4" /> Code
                      </a>
                    </Button>
                  )}
                  {project.demo && (
                    <Button asChild variant="ghost" size="sm" className="px-2">
                      <a href={project.demo} target="_blank" rel="noreferrer">
                        <ArrowUpRight className="size-4" /> Demo
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
              </Card>
            </motion.div>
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
