import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "Systems Thinking in Practice — AIKRA Journal",
  description: "Moving from component libraries to living systems. The shift most teams underestimate.",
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
            <p className="text-sm font-mono text-muted-foreground mb-6 tracking-wide">SYSTEMS</p>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="lg" className="mb-8">
              Systems Thinking in Practice
            </Heading>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Nov 28, 2024</span>
              <span>·</span>
              <span>8 min</span>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Content */}
      <Section className="border-t border-border">
        <article className="max-w-3xl prose prose-invert">
          <FadeIn delay={0}>
            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Most teams say they build systems.</p>

              <p>What they often mean is that they have a shared component library.</p>

              <p>Buttons are consistent. Spacing is standardized. Colors are tokenized.</p>

              <p>On the surface, everything looks aligned.</p>

              <p>Underneath, very little is.</p>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Components are artifacts. Systems are behavior.
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>A component is a thing. A system is how things relate over time.</p>

              <p>Libraries answer questions like:</p>

              <ul className="space-y-3 list-none">
                <li>What does this look like?</li>
                <li>How do we reuse it?</li>
                <li>Where else does it appear?</li>
              </ul>

              <p>Systems answer different questions:</p>

              <ul className="space-y-3 list-none">
                <li>What happens when this changes?</li>
                <li>Who does this affect?</li>
                <li>How does this evolve without breaking trust?</li>
              </ul>

              <p>Most teams never make this shift.</p>

              <p>They optimize for reuse, not resilience.</p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              The illusion of progress
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Component libraries feel productive.</p>

              <p>You can count them. Document them. Ship them.</p>

              <p>
                But progress in systems rarely looks like addition. It looks like alignment.
              </p>

              <p>
                When teams stop thinking in components, something uncomfortable happens.
              </p>

              <p>Decisions slow down. Conversations get harder. Tradeoffs become visible.</p>

              <p>This is usually when the work is abandoned.</p>
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Systems demand ownership, not handoff
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Components can be delegated. Systems cannot.</p>

              <p>A living system requires:</p>

              <ul className="space-y-3 list-none">
                <li>Clear principles</li>
                <li>Explicit constraints</li>
                <li>Continuous stewardship</li>
              </ul>

              <p>Without ownership, systems drift.</p>

              <p>
                New components appear that technically "fit" but philosophically don't belong.
              </p>

              <p>
                Inconsistencies accumulate quietly. By the time they're noticed, they're expensive to unwind.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Tokens don't make a system
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Tokenization is often mistaken for systems thinking.</p>

              <p>Tokens standardize values. They don't define meaning.</p>

              <p>
                Two teams can use the same tokens and still build incompatible experiences.
              </p>

              <p>A system isn't just what's shared. It's what's understood.</p>

              <p>Why does this exist? When should it be used? When should it not?</p>

              <p>
                If those answers live only in people's heads, you don't have a system. You have tribal knowledge.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={500}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Living systems change without losing themselves
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>The defining trait of a real system is not consistency. It's coherence.</p>

              <p>
                Good systems allow change without requiring reinvention.
              </p>

              <p>
                They absorb new use cases. They adapt to new contexts. They evolve without collapsing under
                exceptions.
              </p>

              <p>This doesn't happen by accident.</p>

              <p>
                It happens when teams design not just for today's product, but for tomorrow's decisions.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={600}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Why the shift is underestimated
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Systems thinking feels abstract. Components feel tangible.</p>

              <p>One ships faster. The other lasts longer.</p>

              <p>
                Most organizations choose speed until maintenance becomes the product.
              </p>

              <p>By then, the cost is already paid.</p>

              <p>Quietly. Over years.</p>
            </div>
          </FadeIn>

          <FadeIn delay={700}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Practicing systems thinking
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>In practice, systems thinking looks like restraint.</p>

              <p>Fewer components. Stronger rules. More conversations before code is written.</p>

              <p>It looks like asking:</p>

              <ul className="space-y-3 list-none">
                <li>What happens if this doubles in scope?</li>
                <li>What breaks if this disappears?</li>
                <li>Who carries this forward?</li>
              </ul>

              <p>These questions slow things down. They also prevent decay.</p>
            </div>
          </FadeIn>

          <FadeIn delay={800}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              The real payoff
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Living systems don't announce themselves.</p>

              <p>They feel calm. Predictable. Trustworthy.</p>

              <p>
                Teams move faster not because they rush, but because fewer decisions are fragile.
              </p>

              <p>That's the shift most teams underestimate.</p>

              <p>Not from components to systems. But from output to responsibility.</p>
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
