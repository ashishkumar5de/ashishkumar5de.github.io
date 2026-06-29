import { cn } from "@/lib/utils"
import { Reveal } from "@/components/common/Reveal"

interface SectionProps {
  id: string
  eyebrow?: string
  title?: string
  description?: string
  children: React.ReactNode
  className?: string
}

export function Section({ id, eyebrow, title, description, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-20 sm:py-28", className)}>
      <div className="container">
        {(eyebrow || title) && (
          <Reveal className="mb-12 max-w-2xl">
            {eyebrow && (
              <p className="mb-3 flex items-center gap-2 font-mono text-sm font-medium text-accent">
                <span className="h-px w-6 bg-accent" />
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-3xl font-bold text-balance sm:text-4xl">{title}</h2>
            )}
            {description && (
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {description}
              </p>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
