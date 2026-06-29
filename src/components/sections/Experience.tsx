import { Briefcase } from "lucide-react"

import { Section } from "@/components/common/Section"
import { Reveal } from "@/components/common/Reveal"
import { Badge } from "@/components/ui/badge"
import { experience } from "@/data/experience"

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Career"
      title="Experience"
      description="8+ years building and scaling data platforms across consulting, fintech and enterprise."
    >
      <div className="relative">
        <div
          className="absolute left-[15px] top-2 bottom-2 w-px bg-border sm:left-[19px]"
          aria-hidden
        />
        <ol className="space-y-10">
          {experience.map((job, i) => (
            <li key={`${job.company}-${job.start}`} className="relative pl-12 sm:pl-16">
              <Reveal delay={i * 0.05}>
                <span
                  className={
                    "absolute left-0 top-1 grid size-8 place-items-center rounded-full border sm:size-10 " +
                    (job.current
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-border bg-background text-muted-foreground")
                  }
                >
                  <Briefcase className="size-4" />
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-lg font-semibold">
                    {job.role}{" "}
                    <span className="text-accent">@ {job.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">{job.period}</span>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">{job.location}</p>

                <ul className="mt-4 space-y-2">
                  {job.highlights.map((h, idx) => (
                    <li key={idx} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent/60" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {job.stack.map((tech) => (
                    <Badge key={tech} variant="outline" className="font-mono">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
