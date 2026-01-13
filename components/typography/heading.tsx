import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface HeadingProps {
  children: ReactNode
  as?: "h1" | "h2" | "h3" | "h4"
  size?: "xl" | "lg" | "md" | "sm"
  className?: string
  mono?: boolean
}

const sizeClasses = {
  xl: "text-5xl md:text-7xl lg:text-8xl",
  lg: "text-4xl md:text-5xl lg:text-6xl",
  md: "text-3xl md:text-4xl",
  sm: "text-xl md:text-2xl",
}

export function Heading({ children, as: Component = "h2", size = "lg", className, mono = false }: HeadingProps) {
  return (
    <Component
      className={cn(
        "font-medium tracking-tight text-balance",
        mono && "font-mono tracking-wide",
        sizeClasses[size],
        className,
      )}
    >
      {children}
    </Component>
  )
}
