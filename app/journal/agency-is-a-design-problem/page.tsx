import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "Agency Is a Design Problem — AIKRA Journal",
  description: "Why autonomous systems fail without boundaries, feedback, and human intervention.",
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
            <p className="text-sm font-mono text-muted-foreground mb-6 tracking-wide">AGENTS</p>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="lg" className="mb-8">
              Agency Is a Design Problem
            </Heading>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Nov 20, 2024</span>
              <span>·</span>
              <span>6 min</span>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Content */}
      <Section className="border-t border-border">
        <article className="max-w-3xl prose prose-invert">
          <FadeIn delay={0}>
            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>
                Autonomous systems don't fail because they're too independent.
              </p>

              <p>
                They fail because no one decided how much independence they should have.
              </p>

              <p>
                Agency without structure is not intelligence. It's chaos with good intentions.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Autonomy is not a binary
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>
                Most discussions about agents treat autonomy as a switch.
              </p>

              <p>On or off. Manual or automatic.</p>

              <p>Real agency exists on a spectrum.</p>

              <p>
                When can the system act alone? When must it pause? When should it ask? When should it defer?
              </p>

              <p>These are not technical questions. They are design decisions.</p>

              <p>
                And when they're not made explicitly, systems make them implicitly. Poorly.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Why agents fail quietly
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Agent failures are rarely dramatic.</p>

              <p>They don't crash. They don't throw errors.</p>

              <p>They do something slightly wrong. Then slightly wrong again.</p>

              <p>
                They repeat mistakes users thought were corrected. They optimize the wrong goal. They escalate actions
                without understanding consequence.
              </p>

              <p>
                Trust erodes not because of one failure, but because of accumulated unease.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Boundaries create trust
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Humans trust systems that know their limits.</p>

              <p>
                An agent that can do everything feels less trustworthy than one that knows when to stop.
              </p>

              <p>Boundaries clarify responsibility.</p>

              <p>They define:</p>

              <ul className="space-y-3 list-none">
                <li>What the agent can decide</li>
                <li>What requires confirmation</li>
                <li>What is out of scope</li>
              </ul>

              <p>
                Without boundaries, users compensate. They double-check. They hesitate. They stop delegating.
              </p>

              <p>The agent remains autonomous in theory, but unused in practice.</p>
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Feedback is not learning unless it changes behavior
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Many systems collect feedback.</p>

              <p>Very few integrate it meaningfully.</p>

              <p>
                If an agent repeats a mistake after being corrected, it hasn't learned.
              </p>

              <p>
                If it adapts without explanation, it hasn't earned trust.
              </p>

              <p>Feedback must have consequence.</p>

              <p>
                Not every signal should change behavior. But ignored signals teach users one thing clearly:
              </p>

              <p>Correction doesn't matter here.</p>
            </div>
          </FadeIn>

          <FadeIn delay={500}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Human-in-the-loop is not a fallback
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>
                Human intervention is often treated as a failure mode.
              </p>

              <p>Something to be removed once the system is "smart enough."</p>

              <p>This is backwards.</p>

              <p>Human-in-the-loop is a design feature.</p>

              <p>It provides:</p>

              <ul className="space-y-3 list-none">
                <li>Accountability</li>
                <li>Oversight</li>
                <li>Shared responsibility</li>
              </ul>

              <p>
                Well-designed agents don't eliminate humans. They collaborate with them.
              </p>

              <p>They know when to act and when to wait.</p>
            </div>
          </FadeIn>

          <FadeIn delay={600}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Observability is part of agency
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Agency without visibility is dangerous.</p>

              <p>
                Users don't need to see every internal step. But they need to understand <strong>why</strong> something
                happened.
              </p>

              <p>Opaque decisions feel arbitrary. Explainable decisions feel intentional.</p>

              <p>Trust lives in that difference.</p>
            </div>
          </FadeIn>

          <FadeIn delay={700}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Designing agency responsibly
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Good agents don't feel powerful. They feel dependable.</p>

              <p>
                They act decisively within constraints. They adapt slowly, not impulsively. They make fewer promises
                and keep them consistently.
              </p>

              <p>This doesn't come from better models alone.</p>

              <p>It comes from design.</p>
            </div>
          </FadeIn>

          <FadeIn delay={800}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              The real problem
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Most teams ask: "How autonomous can this be?"</p>

              <p>Better teams ask: "How autonomous <strong>should</strong> this be?"</p>

              <p>The difference is subtle. And everything depends on it.</p>

              <p>Agency is not something you add at the end. It's something you shape from the beginning.</p>

              <p>When you don't, the system still has agency.</p>

              <p>It's just not the kind you'd choose.</p>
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
