import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "Designing AI That Remembers Selectively — AIKRA Journal",
  description: "Not everything should persist. Forgetting, when intentional, is a feature.",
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
            <p className="text-sm font-mono text-muted-foreground mb-6 tracking-wide">MEMORY</p>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="lg" className="mb-8">
              Designing AI That Remembers Selectively
            </Heading>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Nov 2, 2024</span>
              <span>·</span>
              <span>9 min</span>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Content */}
      <Section className="border-t border-border">
        <article className="max-w-3xl prose prose-invert">
          <FadeIn delay={0}>
            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Memory is often treated as accumulation.</p>

              <p>More context. Longer histories. Larger windows.</p>

              <p>But intelligence doesn't come from remembering everything.</p>

              <p>It comes from remembering what matters.</p>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Persistence is not understanding
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>AI systems are very good at storing information.</p>

              <p>They log interactions. Save embeddings. Index conversations.</p>

              <p>But memory without judgment is noise.</p>

              <p>
                Remembering everything flattens importance. It makes yesterday equal to today. Mistakes equal to
                preferences.
              </p>

              <p>This is not how intelligence works.</p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Forgetting is an active decision
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Humans forget constantly.</p>

              <p>
                Not because memory is weak, but because relevance changes.
              </p>

              <p>
                Forgetting allows adaptation. It prevents outdated assumptions from hardening.
              </p>

              <p>When AI systems never forget, they calcify.</p>

              <p>
                They repeat errors. They overfit past behavior. They mistake consistency for correctness.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              What should persist?
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Designing memory starts with uncomfortable questions.</p>

              <p>
                What deserves to last? What should fade naturally? What should expire unless reinforced? What should
                never be stored at all?
              </p>

              <p>
                These are not technical constraints. They are ethical and experiential ones.
              </p>

              <p>
                A system that remembers too much feels intrusive.
              </p>

              <p>One that remembers too little feels indifferent.</p>
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Memory needs consequence
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Remembering something should change behavior.</p>

              <p>
                If a system stores preferences but ignores them later, memory becomes performative.
              </p>

              <p>
                Worse, it teaches users not to trust correction.
              </p>

              <p>Selective memory requires:</p>

              <ul className="space-y-3 list-none">
                <li>Reinforcement signals</li>
                <li>Decay over time</li>
                <li>Explicit overrides</li>
                <li>Human visibility into what's remembered</li>
              </ul>

              <p>Without these, memory is just archive.</p>
            </div>
          </FadeIn>

          <FadeIn delay={500}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              The cost of remembering poorly
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Poor memory design doesn't fail loudly.</p>

              <p>It creates subtle discomfort.</p>

              <p>
                The system brings up irrelevant details. Misses meaningful patterns. Feels slightly misaligned.
              </p>

              <p>
                Users adjust quietly. They stop correcting. They stop expecting improvement.
              </p>

              <p>Learning ends, even if memory grows.</p>
            </div>
          </FadeIn>

          <FadeIn delay={600}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Designing to forget well
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Forgetting should be intentional.</p>

              <p>
                Some things fade unless repeated. Some reset between contexts. Some persist across time.
              </p>

              <p>Good memory design mirrors human restraint.</p>

              <p>
                Not everything needs to be remembered to feel intelligent.
              </p>

              <p>Sometimes intelligence is knowing what to let go.</p>
            </div>
          </FadeIn>

          <FadeIn delay={700}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              A quieter intelligence
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>
                The most trustworthy systems don't remember everything about you.
              </p>

              <p>They remember what helps you.</p>

              <p>Selective memory is not limitation. It's respect.</p>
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
