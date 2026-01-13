import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "The Weight of Whitespace — AIKRA Journal",
  description: "Why the space between elements carries more meaning than the elements themselves.",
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
            <p className="text-sm font-mono text-muted-foreground mb-6 tracking-wide">DESIGN</p>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="lg" className="mb-8">
              The Weight of Whitespace
            </Heading>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Dec 15, 2024</span>
              <span>·</span>
              <span>5 min</span>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Content */}
      <Section className="border-t border-border">
        <article className="max-w-3xl prose prose-invert">
          <FadeIn delay={0}>
            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Whitespace is rarely empty.</p>

              <p>It's often doing more work than the elements around it.</p>

              <p>
                In most digital products, space is treated as a leftover. Something to be filled once the important
                parts are done. Another card. Another label. Another action.
              </p>

              <p>But the absence of content is not an accident. It's a decision.</p>

              <p>
                And like most decisions in design, it shapes behavior more than it announces itself.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Space is where meaning settles
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Elements compete for attention. Whitespace resolves that conflict.</p>

              <p>It tells the eye where to rest. What matters. What can wait.</p>

              <p>
                When space is generous, information feels considered. When space is tight, everything feels urgent,
                even when it isn't.
              </p>

              <p>Users don't consciously register this. They feel it.</p>

              <p>Calm or pressure. Confidence or desperation. Clarity or noise.</p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Density is a belief system
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>How tightly things are packed reveals what a product believes about its users.</p>

              <p>Dense interfaces assume:</p>

              <ul className="space-y-3 list-none">
                <li>Time is scarce</li>
                <li>Speed matters more than comprehension</li>
                <li>Users should adapt quickly or move on</li>
              </ul>

              <p>Spacious interfaces assume:</p>

              <ul className="space-y-3 list-none">
                <li>Attention is valuable</li>
                <li>Understanding takes time</li>
                <li>The product should adapt to the user</li>
              </ul>

              <p>Neither is inherently right. But pretending density is neutral is dishonest.</p>

              <p>Every pixel carries intent.</p>
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Whitespace creates hierarchy without instruction
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>The strongest hierarchies don't rely on color, size, or labels.</p>

              <p>They rely on distance.</p>

              <p>
                What's closer feels related. What's isolated feels important. What's surrounded by space feels
                intentional.
              </p>

              <p>
                This is why a single line of text, properly spaced, can feel heavier than a bold headline in a crowded
                layout.
              </p>

              <p>Whitespace doesn't shout. It frames.</p>
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Silence is a design feature
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>In a world optimized for engagement, silence feels radical.</p>

              <p>But silence is often what allows meaning to land.</p>

              <p>
                Whitespace slows reading. It introduces pause. It gives the mind room to process before reacting.
              </p>

              <p>This is especially important in systems that deal with complexity. Dashboards. Tools. Interfaces that make decisions.</p>

              <p>Without space, everything collapses into urgency. And urgency erodes trust.</p>
            </div>
          </FadeIn>

          <FadeIn delay={500}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Too much space is still a choice
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Whitespace isn't about minimalism for its own sake.</p>

              <p>
                Excessive space can feel evasive. Like something is being hidden. Or worse, like nothing meaningful is
                happening.
              </p>

              <p>The goal isn't emptiness. It's balance.</p>

              <p>Enough room for ideas to breathe. Enough structure to guide movement.</p>

              <p>Whitespace works when it feels deliberate, not decorative.</p>
            </div>
          </FadeIn>

          <FadeIn delay={600}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Why whitespace is hard to defend
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Whitespace is the first thing questioned.</p>

              <p>"Can we fit more here?" "Is this wasted space?" "Do we need this much margin?"</p>

              <p>
                Because space doesn't justify itself with metrics. It doesn't convert. It doesn't animate. It doesn't
                perform in isolation.
              </p>

              <p>It performs in combination. Over time. Across decisions.</p>

              <p>That makes it easy to remove. And expensive to lose.</p>
            </div>
          </FadeIn>

          <FadeIn delay={700}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Designing with restraint
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Good use of whitespace signals confidence.</p>

              <p>It says:</p>

              <ul className="space-y-3 list-none">
                <li>We know what matters</li>
                <li>We don't need to shout</li>
                <li>We trust the user to notice</li>
              </ul>

              <p>Bad use of whitespace feels accidental. Good whitespace feels inevitable.</p>

              <p>As if nothing else could have been placed there.</p>
            </div>
          </FadeIn>

          <FadeIn delay={800}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              The invisible weight
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Whitespace doesn't demand attention. It earns it.</p>

              <p>Its weight is felt, not measured. And once it's gone, it's immediately missed.</p>

              <p>
                Most products don't suffer from a lack of features. They suffer from a lack of space to understand
                them.
              </p>

              <p>Sometimes the most meaningful thing you can add is nothing at all.</p>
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
