import { Briefcase } from "lucide-react"

import { Section } from "@/components/common/Section"
import { Reveal } from "@/components/common/Reveal"
import { TiltCard } from "@/components/common/TiltCard"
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
            <li key={`${job.company}-${job.start}`} className="relative pl-12 sm:pl-16 group">
              <Reveal delay={i * 0.05}>
                <span
                  className={
                    "absolute left-0 top-1 grid size-8 place-items-center rounded-full border sm:size-10 transition-transform duration-300 group-hover:scale-110 " +
                    (job.current
                      ? "border-accent bg-accent/20 text-accent shadow-[0_0_15px_rgba(0,255,255,0.3)]"
                      : "border-border bg-background text-muted-foreground")
                  }
                >
                  <Briefcase className="size-4" />
                </span>

                <TiltCard>
                  <div className="glass p-6 rounded-2xl h-full transition-all duration-300 group-hover:shadow-[0_8px_30px_rgba(0,255,255,0.05)] hover:border-accent/30">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {job.role}{" "}
                        <span className="text-accent drop-shadow-sm">@ {job.company}</span>
                      </h3>
                      <span className="font-mono text-xs text-accent/80">{job.period}</span>
                    </div>
                    <p className="mt-0.5 text-sm text-muted-foreground">{job.location}</p>

                    <ul className="mt-5 space-y-3">
                      {job.highlights.map((h, idx) => (
                        <li key={idx} className="flex gap-3 text-sm leading-relaxed text-muted-foreground group/item">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent/40 transition-colors group-hover/item:bg-accent" />
                          <span className="group-hover/item:text-foreground/90 transition-colors">{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {job.stack.map((tech) => (
                        <Badge key={tech} variant="outline" className="font-mono bg-background/50 border-border/50 hover:border-accent/50 transition-colors">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
