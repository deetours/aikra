import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "The 200ms Rule — AIKRA Journal",
  description: "Micro-interactions exist in a narrow window. Too fast to feel. Too slow to trust.",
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
            <p className="text-sm font-mono text-muted-foreground mb-6 tracking-wide">INTERACTION</p>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="lg" className="mb-8">
              The 200ms Rule
            </Heading>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Nov 10, 2024</span>
              <span>·</span>
              <span>4 min</span>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Content */}
      <Section className="border-t border-border">
        <article className="max-w-3xl prose prose-invert">
          <FadeIn delay={0}>
            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Most interactions happen faster than we can explain.</p>

              <p>A button responds. A panel slides in. A state changes.</p>

              <p>We register it before we think about it.</p>

              <p>
                This is where interaction design actually lives. Not in screens, but in timing.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              200 milliseconds is a fragile window
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Below 200ms, interactions feel instant. Above it, they feel intentional.</p>

              <p>Cross that threshold slightly, and something changes.</p>

              <p>Too fast, and the action feels mechanical. Too slow, and it feels hesitant.</p>

              <p>Users don't measure this consciously. They feel it in their body.</p>

              <p>Trust forms or erodes in that gap.</p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Speed is not the goal
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Many teams optimize interactions to be as fast as possible.</p>

              <p>Zero delay. No friction. Immediate response.</p>

              <p>But instant is not always reassuring.</p>

              <p>
                When something important happens too quickly, users doubt it happened at all.
              </p>

              <p>Did it save? Did it send? Did it register?</p>

              <p>
                A small delay can signal completion. Presence. Intent.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Micro-interactions are emotional cues
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Micro-interactions are not feedback. They are reassurance.</p>

              <p>They answer quiet questions:</p>

              <ul className="space-y-3 list-none">
                <li>Did the system hear me?</li>
                <li>Is it working?</li>
                <li>Can I move on?</li>
              </ul>

              <p>When timing is off, users compensate.</p>

              <p>
                They click twice. They hesitate. They repeat actions.
              </p>

              <p>
                Not because they're impatient, but because the system didn't feel confident.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Consistency matters more than precision
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Perfect timing once is less valuable than consistent timing everywhere.</p>

              <p>
                When interactions follow a rhythm, users stop noticing them.
              </p>

              <p>That's success.</p>

              <p>
                A system that sometimes feels instant and sometimes feels sluggish never earns trust.
              </p>

              <p>It feels moody. Unreliable.</p>
            </div>
          </FadeIn>

          <FadeIn delay={500}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Designing for feel, not frames
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Designing micro-interactions is not about numbers.</p>

              <p>200ms is not a rule. It's a reference.</p>

              <p>What matters is how an interaction <strong>lands</strong>.</p>

              <p>Does it feel deliberate? Does it acknowledge the action? Does it allow the user to move forward without doubt?</p>

              <p>If yes, the timing is right.</p>
            </div>
          </FadeIn>

          <FadeIn delay={600}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              When interaction disappears
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>The best interactions are invisible.</p>

              <p>
                They don't call attention to themselves. They don't demand admiration.
              </p>

              <p>
                They quietly confirm: "You're on the right path."
              </p>

              <p>
                That confirmation often lives in less than a quarter of a second.
              </p>

              <p>And when it's missing, everything else feels harder than it should.</p>
            </div>
          </FadeIn>

          <FadeIn delay={700}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              The narrow window
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>
                Micro-interactions live in a narrow window between speed and trust.
              </p>

              <p>Miss it, and users work around you. Hit it, and they stop thinking entirely.</p>

              <p>That's the goal.</p>

              <p>Not faster. Not flashier.</p>

              <p>Just right.</p>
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
