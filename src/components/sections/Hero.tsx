import { ArrowDown, Terminal as TerminalIcon, Database, Cpu, BrainCircuit, Network, Cloud } from "lucide-react"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin } from "@/components/icons/BrandIcons"
import { profile } from "@/data/profile"

const TypewriterText = ({ text, delay = 0 }: { text: string, delay?: number }) => {
  const [displayText, setDisplayText] = useState("")
  
  useEffect(() => {
    let i = 0
    let intervalId: ReturnType<typeof setInterval>

    const timerId = setTimeout(() => {
      intervalId = setInterval(() => {
        setDisplayText(text.slice(0, i + 1))
        i++
        if (i >= text.length) {
          clearInterval(intervalId)
        }
      }, 30) // Typing speed
    }, delay)

    return () => {
      clearTimeout(timerId)
      clearInterval(intervalId)
    }
  }, [text, delay])

  return <span>{displayText}</span>
}

export function Hero() {
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => setShowCursor(prev => !prev), 530)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-20">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" aria-hidden />
      
      {/* Parallax Background Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0], x: [0, 10, 0], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-[15%] text-accent/20"
      >
        <Database size={100} />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 30, 0], x: [0, -15, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-[15%] text-accent/20"
      >
        <BrainCircuit size={140} />
      </motion.div>
      <motion.div 
        animate={{ y: [0, -15, 0], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-1/3 right-[30%] text-accent/20"
      >
        <Network size={80} />
      </motion.div>

      <div className="container relative z-10 w-full max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-xl overflow-hidden border border-border/50 glass shadow-[0_0_50px_rgba(0,255,255,0.05)]"
        >
          {/* Terminal Header */}
          <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-border/50">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="ml-4 flex items-center gap-2 text-xs font-mono text-muted-foreground">
              <TerminalIcon size={14} />
              <span>guest@data-platform ~ /usr/bin/profile</span>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-6 sm:p-8 font-mono text-sm sm:text-base leading-relaxed h-[500px] flex flex-col justify-center">
            
            <div className="mb-6 flex items-center gap-4">
               <img
                src={profile.avatar}
                alt={profile.name}
                width={64}
                height={64}
                loading="eager"
                className="size-16 rounded-full border-2 border-accent/50 object-cover shadow-[0_0_15px_rgba(0,255,255,0.2)]"
              />
              <Badge variant="accent" className="bg-accent/10 border-accent/30 text-accent animate-pulse">
                STATUS: AVAILABLE FOR HIRE
              </Badge>
            </div>

            <div className="text-muted-foreground mb-1">
              $ <span className="text-accent">gcloud auth list</span>
            </div>
            <div className="text-foreground mb-4 font-display text-3xl sm:text-4xl font-bold tracking-tight">
              <TypewriterText text={profile.name} delay={500} />
              {showCursor && <span className="inline-block w-3 h-8 bg-accent ml-1 align-middle opacity-80" />}
            </div>

            <div className="text-muted-foreground mb-1">
              $ <span className="text-accent">dbt debug --profile data_engineer</span>
            </div>
            <div className="text-foreground mb-4 text-xl">
              <TypewriterText text={profile.title} delay={1500} />
            </div>

            <div className="text-muted-foreground mb-1">
              $ <span className="text-accent">python -m ai_pipeline --target production</span>
            </div>
            <div className="text-muted-foreground mb-8 max-w-2xl h-[48px]">
              <TypewriterText text={profile.shortBio} delay={2500} />
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 4 }}
              className="text-muted-foreground mb-1 mt-auto"
            >
              $ <span className="text-accent">ls -l ./actions</span>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 4.2 }}
              className="flex flex-wrap gap-3 mt-2"
            >
              <Button asChild size="sm" className="font-mono bg-accent/20 hover:bg-accent/30 text-accent border border-accent/50">
                <a href="#contact">
                  ./contact.sh
                </a>
              </Button>
              <Button asChild variant="outline" size="sm" className="font-mono bg-background/50 border-border/50 hover:bg-white/5">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github className="size-4 mr-2" /> github
                </a>
              </Button>
              <Button asChild variant="outline" size="sm" className="font-mono bg-background/50 border-border/50 hover:bg-white/5">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin className="size-4 mr-2" /> linkedin
                </a>
              </Button>
            </motion.div>

          </div>
        </motion.div>

        <motion.a
          href="#about"
          aria-label="Scroll down"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 5 }}
          className="mt-12 flex justify-center absolute -bottom-16 left-1/2 -translate-x-1/2"
        >
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="grid size-10 place-items-center rounded-full border border-accent/30 text-accent bg-accent/5 shadow-[0_0_15px_rgba(0,255,255,0.1)]"
          >
            <ArrowDown className="size-4" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  )
}
