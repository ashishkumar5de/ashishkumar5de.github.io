import { ArrowDown, Mail, MapPin } from "lucide-react"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin } from "@/components/icons/BrandIcons"
import { fadeUp as item, staggerContainer as container } from "@/lib/motion"
import { profile } from "@/data/profile"

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden />
      <div className="container relative">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div variants={item} className="flex justify-center">
            <img
              src={profile.avatar}
              alt={profile.name}
              width={88}
              height={88}
              loading="eager"
              className="size-[88px] rounded-2xl border border-border object-cover shadow-sm"
            />
          </motion.div>

          <motion.div variants={item} className="mt-6 flex justify-center">
            <Badge variant="accent" className="gap-2 px-3 py-1 text-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              Available for new opportunities
            </Badge>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-extrabold leading-[1.05] text-balance sm:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 font-mono text-base text-accent sm:text-lg"
          >
            {profile.title}
          </motion.p>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {profile.shortBio}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground"
          >
            <MapPin className="size-4" />
            {profile.location}
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Button asChild size="lg">
              <a href="#contact">
                <Mail className="size-4" /> Get in touch
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github className="size-4" /> GitHub
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin className="size-4" /> LinkedIn
              </a>
            </Button>
          </motion.div>

          <motion.dl
            variants={item}
            className="mx-auto mt-16 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4"
          >
            {profile.stats.map((stat) => (
              <div key={stat.label} className="bg-background p-4 text-center">
                <dt className="order-2 mt-1 text-xs text-muted-foreground">{stat.label}</dt>
                <dd className="order-1 font-display text-xl font-bold sm:text-2xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.a
          href="#about"
          aria-label="Scroll to about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 flex justify-center"
        >
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground"
          >
            <ArrowDown className="size-4" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  )
}
