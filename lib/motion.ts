// Motion tokens for cinematic, calm animations
// Golden rule: If an animation makes you notice it — remove it.

export const easing = [0.22, 1, 0.36, 1] as const

export const durations = {
  fast: 0.25,
  medium: 0.45,
  slow: 0.8,
  verySlow: 1.4,
} as const

// Stagger delays in ms
export const stagger = {
  fast: 50,
  medium: 80,
  slow: 120,
} as const

// CSS cubic-bezier string for use in Tailwind/CSS
export const easingCSS = "cubic-bezier(0.22, 1, 0.36, 1)"

// Predefined animation variants
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
}
