import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "The Craft of Constraints — AIKRA Journal",
  description: "Intelligence emerges from pressure, not freedom alone.",
}

export default function Article() {
  return (
    <>
      {/* Back Link */}
      <Section className="border-b border-border">
        <FadeIn delay={0}>
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-sm font-mono tracking-wide hover:gap-3 transition-all group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to journal</span>
          </Link>
        </FadeIn>
      </Section>

      {/* Hero */}
      <Section fullHeight className="pt-32">
        <div className="max-w-3xl">
          <FadeIn delay={0}>
            <p className="text-sm font-mono text-muted-foreground mb-6 tracking-wide">PHILOSOPHY</p>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="lg" className="mb-8">
              The Craft of Constraints
            </Heading>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Sep 18, 2024</span>
              <span>·</span>
              <span>7 min</span>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Content */}
      <Section className="border-t border-border">
        <article className="max-w-3xl prose prose-invert">
          <FadeIn delay={0}>
            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Constraints are often treated as obstacles.</p>

              <p>
                Limits to work around.<br />
                Boundaries to escape.<br />
                Rules that slow progress.
              </p>

              <p>But intelligence does not emerge from freedom alone.</p>

              <p>
                It emerges from pressure.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Shape comes from resistance
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>A river without banks becomes a flood.</p>

              <p>
                It's the edge that creates direction.<br />
                The boundary that gives movement meaning.
              </p>

              <p>
                The same is true for systems.
              </p>

              <p>
                Unlimited choice produces noise.<br />
                Unlimited capability produces confusion.
              </p>

              <p>
                Constraint turns potential into form.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Intelligence needs context
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Without limits, intelligence has nothing to push against.</p>

              <p>
                It cannot prioritize.<br />
                It cannot decide.<br />
                It cannot develop character.
              </p>

              <p>
                Every meaningful system operates inside a frame:
              </p>

              <ul className="space-y-3 list-none">
                <li>Time</li>
                <li>Capacity</li>
                <li>Attention</li>
                <li>Responsibility</li>
              </ul>

              <p>
                These are not weaknesses.<br />
                They are defining forces.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Creativity lives inside edges
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>The most thoughtful solutions emerge when options are reduced.</p>

              <p>
                Not because imagination shrinks,<br />
                but because focus sharpens.
              </p>

              <p>
                When everything is possible, nothing feels necessary.
              </p>

              <p>
                Constraints force clarity.<br />
                What matters now?<br />
                What can wait?<br />
                What should never happen?
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Systems reveal values through limits
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>
                What a system refuses to do<br />
                is as important as what it enables.
              </p>

              <p>
                Constraints encode intent.
              </p>

              <p>
                They protect users from overload.<br />
                They protect teams from drift.<br />
                They protect products from becoming incoherent.
              </p>

              <p>
                A system without limits reveals nothing about its values.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={500}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Artificial intelligence is no exception
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>
                Unbounded AI is not intelligent.
              </p>

              <p>
                It is unstable.
              </p>

              <p>
                Without constraints, agents over-act.<br />
                Models hallucinate.<br />
                Systems behave confidently in the wrong direction.
              </p>

              <p>
                Limits provide alignment.
              </p>

              <p>
                They create safety.<br />
                They create predictability.<br />
                They create trust.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={600}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Designing with restraint
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>
                Good design is not about removing friction everywhere.
              </p>

              <p>
                It's about placing friction deliberately.
              </p>

              <p>
                Where decisions matter.<br />
                Where mistakes are costly.<br />
                Where attention deserves respect.
              </p>

              <p>
                Restraint is not minimalism.<br />
                It's responsibility.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={700}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              The quiet confidence of boundaries
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>
                Mature systems don't apologize for their limits.
              </p>

              <p>
                They make them clear.<br />
                They make them consistent.<br />
                They make them useful.
              </p>

              <p>
                This clarity creates confidence.
              </p>

              <p>
                Users know where they stand.<br />
                Teams know how to build.<br />
                Systems know how to behave.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={800}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Intelligence, shaped
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>
                Limits don't restrict intelligence.
              </p>

              <p>
                They give it weight.<br />
                Direction.<br />
                Character.
              </p>

              <p>
                Without constraints, intelligence is diffuse.
              </p>

              <p>
                With them, it becomes something real.
              </p>

              <p>
                Something that holds.
              </p>
            </div>
          </FadeIn>
        </article>
      </Section>

      {/* Back to Journal */}
      <Section className="border-t border-border">
        <div className="text-center">
          <FadeIn delay={0}>
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 text-sm font-mono tracking-wide hover:gap-3 transition-all group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>Back to journal</span>
            </Link>
          </FadeIn>
        </div>
      </Section>
    </>
  )
}
