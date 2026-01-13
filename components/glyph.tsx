"use client"

import { cn } from "@/lib/utils"
import { easingCSS, durations } from "@/lib/motion"

interface GlyphProps {
  size?: number
  className?: string
  animate?: boolean
}

export function Glyph({ size = 32, className, animate = true }: GlyphProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={cn("text-foreground", className)}
      style={{
        transition: `transform ${durations.slow}s ${easingCSS}`,
      }}
    >
      {/* Outer ring with subtle draw-in effect */}
      <circle
        cx="16"
        cy="16"
        r="14"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        className={cn(animate && "animate-glyph-ring")}
      />
      {/* Center dot with scale pulse */}
      <circle cx="16" cy="16" r="6" fill="currentColor" className={cn(animate && "animate-glyph-core")} />
      {/* Cardinal lines */}
      <line
        x1="16"
        y1="2"
        x2="16"
        y2="10"
        stroke="currentColor"
        strokeWidth="1.5"
        className={cn(animate && "animate-glyph-line")}
      />
      <line
        x1="16"
        y1="22"
        x2="16"
        y2="30"
        stroke="currentColor"
        strokeWidth="1.5"
        className={cn(animate && "animate-glyph-line")}
        style={{ animationDelay: "0.1s" }}
      />
      <line
        x1="2"
        y1="16"
        x2="10"
        y2="16"
        stroke="currentColor"
        strokeWidth="1.5"
        className={cn(animate && "animate-glyph-line")}
        style={{ animationDelay: "0.2s" }}
      />
      <line
        x1="22"
        y1="16"
        x2="30"
        y2="16"
        stroke="currentColor"
        strokeWidth="1.5"
        className={cn(animate && "animate-glyph-line")}
        style={{ animationDelay: "0.3s" }}
      />
    </svg>
  )
}
