import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export const metadata = {
  title: "Core — Philosophy",
  description: "The principles and philosophy that ground our design approach.",
}

export default function CorePage() {
  return (
    <>
      {/* SCENE 1 — ARRIVAL (STILLNESS) */}
      <Section fullHeight className="pt-32">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
          <FadeIn delay={0}>
            <p className="text-sm font-mono text-muted-foreground mb-16 tracking-wide">CORE</p>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="lg" className="mb-12">
              The philosophy beneath the pixels
            </Heading>
          </FadeIn>

          <FadeIn delay={400}>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl text-pretty leading-relaxed">
              Before a single line is drawn, there are principles. Not rules to follow, but truths to remember. This is
              the foundation everything else stands on.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* SCENE 2 — PRINCIPLE 01 */}
      <Section fullHeight className="border-t border-border">
        <div className="flex flex-col items-center justify-center text-center">
          <FadeIn delay={0}>
            <p className="text-7xl md:text-8xl font-light text-muted-foreground/30 mb-8">01</p>
          </FadeIn>
          <FadeIn delay={300}>
            <Heading as="h2" size="md" className="mb-12">
              Restraint is power
            </Heading>
          </FadeIn>
          <FadeIn delay={600}>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl leading-relaxed">
              The best design removes everything unnecessary. What remains carries weight. Silence is not absence—it's
              presence waiting to be noticed.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* SCENE 3 — PRINCIPLE 02 */}
      <Section fullHeight className="border-t border-border">
        <div className="flex flex-col items-center justify-center text-center">
          <FadeIn delay={0}>
            <p className="text-7xl md:text-8xl font-light text-muted-foreground/30 mb-8">02</p>
          </FadeIn>
          <FadeIn delay={300}>
            <Heading as="h2" size="md" className="mb-12">
              Systems over styles
            </Heading>
          </FadeIn>
          <FadeIn delay={600}>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl leading-relaxed">
              Trends fade. Systems endure. We build foundations that outlast the moment, creating structures flexible
              enough to evolve.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* SCENE 4 — PRINCIPLE 03 */}
      <Section fullHeight className="border-t border-border">
        <div className="flex flex-col items-center justify-center text-center">
          <FadeIn delay={0}>
            <p className="text-7xl md:text-8xl font-light text-muted-foreground/30 mb-8">03</p>
          </FadeIn>
          <FadeIn delay={300}>
            <Heading as="h2" size="md" className="mb-12">
              Function earns form
            </Heading>
          </FadeIn>
          <FadeIn delay={600}>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl leading-relaxed">
              Beauty that serves no purpose is decoration. Every element must earn its existence through utility,
              clarity, or emotional resonance.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* SCENE 5 — PRINCIPLE 04 */}
      <Section fullHeight className="border-t border-border">
        <div className="flex flex-col items-center justify-center text-center">
          <FadeIn delay={0}>
            <p className="text-7xl md:text-8xl font-light text-muted-foreground/30 mb-8">04</p>
          </FadeIn>
          <FadeIn delay={300}>
            <Heading as="h2" size="md" className="mb-12">
              Details compound
            </Heading>
          </FadeIn>
          <FadeIn delay={600}>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl leading-relaxed">
              The smallest decisions ripple outward. A considered micro-interaction. A precise margin. Excellence hides
              in the spaces between.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* SCENE 3 — THE QUOTE (THE PAUSE / BOW) */}
      <Section fullHeight className="border-t border-border bg-card">
        <div className="flex flex-col items-center justify-center text-center max-w-3xl mx-auto">
          <FadeIn delay={0}>
            <blockquote className="text-2xl md:text-3xl font-light italic mb-12 text-pretty leading-relaxed">
              {'"'}Good design is as little design as possible. Less, but better—because it concentrates on the
              essential aspects, and the products are not burdened with non-essentials.{'"'}
            </blockquote>
          </FadeIn>
          <FadeIn delay={300}>
            <cite className="text-sm font-mono text-muted-foreground tracking-wide">— DIETER RAMS</cite>
          </FadeIn>
        </div>
      </Section>

      {/* SCENE 4 — EXIT (HANDOFF TO WORK) */}
      <Section className="border-t border-border">
        <div className="text-center max-w-4xl mx-auto">
          <FadeIn delay={0}>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">These principles shape every system we build.</p>
          </FadeIn>
          <FadeIn delay={200}>
            <Link
              href="/systems"
              className="inline-flex items-center gap-3 text-sm font-mono tracking-wide hover:gap-4 transition-all group"
            >
              <span>See them in practice</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeIn>
        </div>
      </Section>
    </>
  )
}
