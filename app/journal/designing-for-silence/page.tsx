import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "Designing for Silence — AIKRA Journal",
  description: "In a world of alerts and agents, the most valuable experience might be restraint.",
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
            <p className="text-sm font-mono text-muted-foreground mb-6 tracking-wide">PRODUCT</p>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="lg" className="mb-8">
              Designing for Silence
            </Heading>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Oct 22, 2024</span>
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
              <p>Most products compete for attention.</p>

              <p>
                Notifications. Indicators. Animations. Prompts.
              </p>

              <p>Noise is often mistaken for engagement.</p>

              <p>But attention is finite. And silence has become rare.</p>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Silence is not absence
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Silence is space without demand.</p>

              <p>
                It allows users to think, decide, and act without interruption.
              </p>

              <p>
                In a noisy system, every moment feels urgent. In a quiet one, urgency is reserved for what matters.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Alerts should earn their existence
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Every notification asks for a decision.</p>

              <p>Even dismissing it costs energy.</p>

              <p>
                When systems over-notify, users stop listening. When everything is important, nothing is.
              </p>

              <p>Designing for silence means asking:</p>

              <ul className="space-y-3 list-none">
                <li>Does this need to interrupt?</li>
                <li>Can it wait?</li>
                <li>Can it be inferred?</li>
              </ul>

              <p>Most alerts fail this test.</p>
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Calm systems feel trustworthy
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Quiet products feel confident.</p>

              <p>
                They don't chase attention. They don't over-explain. They don't demand constant validation.
              </p>

              <p>They assume the user is capable.</p>

              <p>This assumption is felt immediately.</p>
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Agents amplify noise by default
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Autonomous systems often increase volume.</p>

              <p>More actions. More updates. More status messages.</p>

              <p>Without restraint, agents turn productivity into interruption.</p>

              <p>
                Good agents operate silently until necessary.
              </p>

              <p>
                They act. They resolve. They surface only when something requires judgment.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={500}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Silence as a design constraint
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Designing for silence forces discipline.</p>

              <p>
                You can't rely on reminders. You can't explain everything twice. You have to design clarity into the
                system itself.
              </p>

              <p>
                This makes products harder to build and easier to live with.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={600}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              When silence breaks
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Silence should not hide failure.</p>

              <p>
                When something goes wrong, the system must speak clearly.
              </p>

              <p>
                Silence works because it is intentional, not because it avoids responsibility.
              </p>

              <p>The contrast matters.</p>
            </div>
          </FadeIn>

          <FadeIn delay={700}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              The value of restraint
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>In a world of constant signals, restraint becomes a feature.</p>

              <p>Not because it's minimal. But because it respects attention.</p>

              <p>
                The most valuable experience might be the one that leaves room to breathe.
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
