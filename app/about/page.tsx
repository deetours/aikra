import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export const metadata = {
  title: "About — AIKRA",
  description: "Building what should exist. The story behind AIKRA.",
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <Section fullHeight className="pt-32">
        <div className="max-w-4xl">
          <FadeIn>
            <p className="text-sm font-mono text-muted-foreground mb-8 tracking-wide">ABOUT</p>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="lg" className="mb-8">
              Building what should exist.
            </Heading>
          </FadeIn>
        </div>
      </Section>

      {/* Founder */}
      <Section className="border-t border-border">
        <div className="max-w-4xl">
          <FadeIn delay={0}>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              AIKRA was founded by <strong>Sunil Venkatesh</strong>.
            </p>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="text-muted-foreground text-lg leading-relaxed space-y-6 mb-12">
              <p>
                Not from a place of abundance, but from familiarity with constraint.
              </p>

              <p>
                From seeing how much talent in India goes unrealized—not because of lack of intelligence, but because
                access is uneven and systems are built for a few, not for many.
              </p>

              <p>
                Sunil grew up understanding the cost of complexity. How fragile progress can be. How easily good ideas
                fail when tools are inaccessible, or design is treated as an afterthought.
              </p>

              <p>
                The ambition was never to build impressive technology.
              </p>

              <p>
                It was to build <strong>useful intelligence</strong>. Systems that work quietly. Products that don't
                demand explanation. Technology that adapts to people, not the other way around.
              </p>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Why This Studio Exists */}
      <Section className="border-t border-border">
        <div className="max-w-4xl">
          <FadeIn delay={0}>
            <Heading as="h2" size="md" className="text-muted-foreground mb-12">
              Why this studio exists
            </Heading>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="text-muted-foreground text-lg leading-relaxed space-y-6 mb-12">
              <p>Most digital products fail silently. Not because they lack features, but because they lack structure.</p>

              <p>
                Design is often applied late. Intelligence is often frozen early. Users are expected to adapt.
              </p>

              <p>We believe that's backwards.</p>

              <p>
                Great systems feel inevitable. They scale because they're clear. They last because they're humane.
              </p>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* What Guides the Work */}
      <Section className="border-t border-border">
        <div className="max-w-4xl">
          <FadeIn delay={0}>
            <Heading as="h2" size="md" className="text-muted-foreground mb-12">
              What guides the work
            </Heading>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="text-muted-foreground text-lg leading-relaxed space-y-4 mb-8">
              <p>
                <strong>Craft over shortcuts</strong>
              </p>
              <p>
                <strong>Clarity over noise</strong>
              </p>
              <p>
                <strong>Systems over surface</strong>
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Not because it's slower. Because it's sustainable.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* A Note on Ambition */}
      <Section className="border-t border-border">
        <div className="max-w-4xl">
          <FadeIn delay={0}>
            <Heading as="h2" size="md" className="text-muted-foreground mb-12">
              A note on ambition
            </Heading>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>India doesn't need louder technology. It needs better foundations.</p>

              <p>
                AIKRA exists to build systems that can grow with the country. Affordable by design. Thoughtful by
                default. Built to evolve, not expire.
              </p>

              <p>Not everything needs to be revolutionary. Some things just need to be done right.</p>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Closing Line */}
      <Section className="border-t border-border">
        <div className="max-w-4xl text-center">
          <FadeIn delay={0}>
            <p className="text-muted-foreground text-lg leading-relaxed italic">
              This is a studio for people who care how things work when no one is watching.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* Soft CTA */}
      <Section className="border-t border-border">
        <div className="text-center max-w-4xl mx-auto">
          <FadeIn delay={0}>
            <p className="text-lg text-muted-foreground mb-8">Interested in talking about what's possible?</p>
          </FadeIn>
          <FadeIn delay={200}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-mono tracking-wide hover:gap-3 transition-all"
            >
              Start a conversation
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </Section>
    </>
  )
}
