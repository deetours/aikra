import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface SectionProps {
  children: ReactNode
  className?: string
  fullHeight?: boolean
  id?: string
}

export function Section({ children, className, fullHeight = false, id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "px-6 lg:px-8 py-24 md:py-32",
        fullHeight && "min-h-screen flex flex-col justify-center",
        className,
      )}
    >
      <div className="max-w-7xl mx-auto w-full">{children}</div>
    </section>
  )
}
