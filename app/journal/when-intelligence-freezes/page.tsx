import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "When Intelligence Freezes — AIKRA Journal",
  description: "Most AI systems stop learning the moment they ship. What it costs when intelligence is treated as a feature instead of a process.",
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
            <p className="text-sm font-mono text-muted-foreground mb-6 tracking-wide">ARTIFICIAL INTELLIGENCE</p>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="lg" className="mb-8">
              When Intelligence Freezes
            </Heading>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Dec 18, 2024</span>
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
                Most AI systems stop learning the moment they ship.
              </p>

              <p>
                They are trained, evaluated, deployed, and then quietly locked in time. The world moves on. Language
                shifts. Context changes. Behavior drifts. The system does not.
              </p>

              <p>
                We call this intelligence. But it behaves more like memory set in stone.
              </p>

              <p>
                Freezing intelligence is convenient. It makes systems predictable. Auditable. Easier to control. It
                fits neatly into product timelines and compliance checklists.
              </p>

              <p>It also breaks the promise of intelligence itself.</p>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Intelligence was never meant to be static
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>
                Human intelligence doesn't arrive fully formed. It refines itself through exposure, feedback, error,
                and reflection.
              </p>

              <p>
                We learn what matters by being wrong. We remember selectively. We adapt quietly.
              </p>

              <p>
                Yet most AI systems are built as if learning were a phase, not a property.
              </p>

              <p>
                Training becomes a one-time event. Deployment becomes the end of curiosity.
              </p>

              <p>
                From that moment on, the system is expected to perform forever using assumptions from a past it no
                longer lives in.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Features don't grow. Systems do.
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Treating intelligence as a feature changes how it's built.</p>

              <p>Features are finished. They ship. They stabilize. They decay.</p>

              <p>Systems are different. They are designed to absorb change.</p>

              <p>
                When intelligence is reduced to a feature, it loses three essential qualities:
              </p>

              <ul className="space-y-3 list-none">
                <li>
                  <strong>Context awareness</strong>
                </li>
                <li>
                  <strong>Feedback sensitivity</strong>
                </li>
                <li>
                  <strong>Memory with intent</strong>
                </li>
              </ul>

              <p>
                Without these, models don't fail loudly. They drift.
              </p>

              <p>
                Responses feel slightly off. Recommendations lose relevance. Users compensate without realizing
                they're doing the system's work for it.
              </p>

              <p>This is the most dangerous kind of failure. The quiet one.</p>
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Learning doesn't end at deployment
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>True intelligence begins after deployment.</p>

              <p>
                That's when real data arrives. That's when edge cases surface. That's when users reveal how the system
                is actually being used.
              </p>

              <p>But most architectures aren't built to listen.</p>

              <p>
                Feedback is logged, not integrated. Corrections are stored, not learned from. Memory is treated as a
                database, not a cognitive layer.
              </p>

              <p>The result is an illusion of intelligence. Convincing at first. Increasingly brittle over time.</p>
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Memory is not storage
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>
                One of the most common mistakes in AI systems is confusing memory with persistence.
              </p>

              <p>Storing everything is not remembering. Remembering requires judgment.</p>

              <p>
                Humans forget constantly. Not because memory is limited, but because relevance is selective.
              </p>

              <p>An intelligent system needs the same restraint.</p>

              <p>
                What should persist? What should decay? What should be reinforced? What should be overwritten?
              </p>

              <p>Without answers to these questions, memory becomes noise. And noise erodes trust.</p>
            </div>
          </FadeIn>

          <FadeIn delay={500}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Adaptation needs boundaries
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>
                There's a fear that learning systems become unpredictable.
              </p>

              <p>That fear is justified when adaptation is unstructured.</p>

              <p>
                Intelligence without constraints is chaos. Intelligence without feedback is arrogance.
              </p>

              <p>The solution isn't freezing systems. It's <strong>designing how they change</strong>.</p>

              <p>Adaptation needs:</p>

              <ul className="space-y-3 list-none">
                <li>Clear feedback loops</li>
                <li>Human-in-the-loop correction</li>
                <li>Observability into why a system behaves the way it does</li>
                <li>Governance that evolves with use, not ahead of it</li>
              </ul>

              <p>Control doesn't come from stasis. It comes from structure.</p>
            </div>
          </FadeIn>

          <FadeIn delay={600}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Why frozen intelligence feels wrong
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Users may not articulate it, but they sense it.</p>

              <p>They notice when:</p>

              <ul className="space-y-3 list-none">
                <li>The system doesn't remember past preferences</li>
                <li>Context resets too often</li>
                <li>Mistakes repeat themselves</li>
                <li>Intelligence feels impressive but shallow</li>
              </ul>

              <p>
                What they're reacting to isn't performance. It's <strong>disconnection</strong>.
              </p>

              <p>
                An intelligence that cannot change feels indifferent. And indifference is the fastest way to lose
                trust.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={700}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Designing for intelligence that lives
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Building living intelligence requires a shift in mindset.</p>

              <p>From:</p>

              <ul className="space-y-3 list-none">
                <li>Models → systems</li>
                <li>Training → learning</li>
                <li>Features → behaviors</li>
                <li>Outputs → relationships</li>
              </ul>

              <p>
                It means designing not just what the system does, but how it listens, remembers, forgets, and adapts.
              </p>

              <p>
                It means accepting that intelligence is never finished. Only maintained.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={800}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              The cost of freezing intelligence
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>The real cost isn't technical.</p>

              <p>It's human.</p>

              <p>
                Frozen systems demand more effort from users. They push adaptation onto people instead of absorbing
                it themselves.
              </p>

              <p>
                Over time, users stop trusting. They stop correcting. They stop engaging.
              </p>

              <p>
                The system keeps running. But intelligence has already left the room.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={900}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              A quieter standard
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>
                Not every system needs to learn forever. But every system that claims intelligence should respect
                time.
              </p>

              <p>
                Language changes. Context shifts. People evolve.
              </p>

              <p>
                Intelligence that cannot move with them isn't intelligent. It's archived.
              </p>

              <p>
                The future of AI won't belong to the loudest models or the largest parameter counts.
              </p>

              <p>
                It will belong to systems that stay alive.
              </p>

              <p className="pt-4">
                Quietly.
                <br />
                Responsively.
                <br />
                Over time.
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
