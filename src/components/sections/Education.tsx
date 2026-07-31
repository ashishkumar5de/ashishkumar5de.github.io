import { Award, GraduationCap } from "lucide-react"

import { Section } from "@/components/common/Section"
import { Reveal } from "@/components/common/Reveal"
import { Card, CardContent } from "@/components/ui/card"
import { certifications, education } from "@/data/education"

export function Education() {
  return (
    <Section id="education" eyebrow="Background" title="Education & certifications">
      <div className="grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col gap-4">
            <div className="flex items-center gap-2 font-mono text-sm text-muted-foreground">
              <GraduationCap className="size-4 text-accent" /> Education
            </div>
            {education.map((edu) => (
              <Card key={edu.degree} className="flex-1 relative overflow-hidden bg-transparent border-0 group transition-all duration-500 hover:-translate-y-1">
                <div className="absolute inset-0 glass opacity-100 group-hover:bg-white/5 transition-colors duration-500 z-0"></div>
                
                {/* Glowing border effect on hover */}
                <div className="absolute inset-0 border border-transparent group-hover:border-accent/30 rounded-xl transition-colors duration-500 z-10 pointer-events-none"></div>

                <CardContent className="p-6 relative z-20">
                  <h3 className="font-display text-base font-semibold group-hover:text-accent transition-colors duration-300">{edu.degree}</h3>
                  <p className="mt-1 text-sm text-accent">{edu.institution}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors">
                    <span className="font-mono text-xs">{edu.period}</span>
                    {edu.detail && (
                      <>
                        <span className="hidden sm:inline">•</span>
                        <span>{edu.detail}</span>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex h-full flex-col gap-4">
            <div className="flex items-center gap-2 font-mono text-sm text-muted-foreground">
              <Award className="size-4 text-accent" /> Certifications
            </div>
            <div className="grid flex-1 gap-4">
              {certifications.map((cert) => (
                <Card key={cert.name} className="relative overflow-hidden bg-transparent border-0 group transition-all duration-500 hover:-translate-x-1">
                  <div className="absolute inset-0 glass opacity-100 group-hover:bg-white/5 transition-colors duration-500 z-0"></div>
                  
                  {/* Glowing border effect on hover */}
                  <div className="absolute inset-0 border border-transparent group-hover:border-accent/30 rounded-xl transition-colors duration-500 z-10 pointer-events-none"></div>

                  <CardContent className="flex items-center gap-4 p-6 relative z-20">
                    <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-background/50 border border-border/50 text-accent group-hover:bg-accent/10 group-hover:scale-110 transition-all duration-300 shadow-[0_0_10px_rgba(0,255,255,0.1)] group-hover:shadow-[0_0_20px_rgba(0,255,255,0.3)]">
                      <Award className="size-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold group-hover:text-accent transition-colors duration-300">{cert.name}</h3>
                      <p className="mt-0.5 text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors">{cert.issuer}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
