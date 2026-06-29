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
              <Card key={edu.degree} className="flex-1">
                <CardContent className="p-6">
                  <h3 className="font-display text-base font-semibold">{edu.degree}</h3>
                  <p className="mt-1 text-sm text-accent">{edu.institution}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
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
                <Card key={cert.name}>
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                      <Award className="size-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold">{cert.name}</h3>
                      <p className="mt-0.5 text-sm text-muted-foreground">{cert.issuer}</p>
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
