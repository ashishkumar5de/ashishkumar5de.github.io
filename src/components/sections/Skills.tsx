import { Section } from "@/components/common/Section"
import { Reveal } from "@/components/common/Reveal"
import { Badge } from "@/components/ui/badge"
import { skillGroups } from "@/data/skills"

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Toolbox"
      title="Technical skills"
      description="The languages, platforms and tools I use to ship reliable data products end to end."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group, i) => (
          <Reveal key={group.category} delay={i * 0.06}>
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono text-xs text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-base font-semibold">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge
                    key={skill}
                    className="cursor-default border border-border bg-secondary/60 text-secondary-foreground transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
