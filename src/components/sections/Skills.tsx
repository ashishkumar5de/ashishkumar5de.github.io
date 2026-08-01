import { Section } from "@/components/common/Section"
import { Reveal } from "@/components/common/Reveal"
import { TiltCard } from "@/components/common/TiltCard"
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
            <TiltCard className="h-full">
              <div className="glass rounded-2xl p-6 h-full transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,255,255,0.05)] hover:border-accent/30 group">
                <div className="mb-5 flex items-center gap-3">
                  <span className="font-mono text-sm text-accent bg-accent/10 px-2 py-1 rounded-md">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-accent transition-colors">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill, skillIdx) => {
                    const isCore = ["GCP", "Snowflake", "dbt", "Airflow"].includes(skill);
                    return (
                      <Badge
                        key={skill}
                        className={`cursor-default border px-3 py-1.5 text-sm font-medium transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(0,255,255,0.2)] ${
                          isCore 
                            ? "border-accent/50 bg-accent/10 text-accent shadow-[0_0_10px_rgba(0,255,255,0.1)]" 
                            : "border-border/50 bg-background/40 text-foreground/80 hover:border-accent/50 hover:bg-accent/10 hover:text-accent"
                        }`}
                        style={{ animationDelay: `${(i * 100) + (skillIdx * 50)}ms` }}
                      >
                        {skill}
                      </Badge>
                    );
                  })}
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
