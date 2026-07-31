import { Mail, MapPin, Phone } from "lucide-react"

import { Github, Linkedin } from "@/components/icons/BrandIcons"
import { Reveal } from "@/components/common/Reveal"
import { Button } from "@/components/ui/button"
import { profile } from "@/data/profile"

const channels = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: Linkedin, label: "LinkedIn", value: "in/ashishk1994", href: profile.linkedin },
  { icon: Github, label: "GitHub", value: "ashishkumar5de", href: profile.github },
]

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-transparent glass px-6 py-16 text-center sm:px-12 group transition-colors duration-500 hover:border-accent/30 shadow-[0_0_50px_rgba(0,255,255,0.03)] hover:shadow-[0_0_50px_rgba(0,255,255,0.08)]">
            <div className="pointer-events-none absolute inset-0 grid-bg opacity-30 group-hover:opacity-50 transition-opacity duration-500" aria-hidden />
            <div className="relative mx-auto max-w-2xl">
              <p className="mb-3 font-mono text-sm font-medium text-accent">Contact</p>
              <h2 className="text-3xl font-bold text-balance sm:text-4xl">
                Let's build something data-driven
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                Open to senior data engineering and AI roles. Have a pipeline to scale or a GenAI
                idea to ship? Let's talk.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button asChild size="lg">
                  <a href={`mailto:${profile.email}`}>
                    <Mail className="size-4" /> Email me
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    <Linkedin className="size-4" /> Connect on LinkedIn
                  </a>
                </Button>
              </div>

              <div className="mx-auto mt-12 grid max-w-2xl gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
                {channels.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group/link flex items-center gap-3 bg-background/50 p-4 text-left transition-all hover:bg-white/5"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-background border border-border/50 text-accent group-hover/link:bg-accent/10 group-hover/link:scale-110 transition-all duration-300">
                      <c.icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-muted-foreground group-hover/link:text-accent/80 transition-colors">{c.label}</span>
                      <span className="block truncate text-sm font-medium group-hover/link:text-accent transition-colors">
                        {c.value}
                      </span>
                    </span>
                  </a>
                ))}
              </div>

              <p className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4" /> {profile.location}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
