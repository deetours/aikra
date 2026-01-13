import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "What Language Models Don't Remember — AIKRA Journal",
  description: "Tokens predict. Memory persists. Understanding the quiet gap between language and learning.",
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
            <p className="text-sm font-mono text-muted-foreground mb-6 tracking-wide">LLMS</p>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="lg" className="mb-8">
              What Language Models Don't Remember
            </Heading>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Dec 8, 2024</span>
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
              <p>Language models are excellent at prediction.</p>

              <p>Given a sequence of tokens, they estimate what comes next. Again and again. At scale.</p>

              <p>This ability feels like understanding. Often, it's mistaken for memory.</p>

              <p>But prediction is not remembering. And this difference matters more than it seems.</p>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Tokens are not experiences
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Tokens encode patterns in language. They capture how words tend to follow one another.</p>

              <p>They do not capture:</p>

              <ul className="space-y-3 list-none">
                <li>Why something mattered</li>
                <li>What changed as a result</li>
                <li>Which moments should persist</li>
              </ul>

              <p>
                A model can generate convincing continuity without holding a single lasting belief.
              </p>

              <p>
                It speaks fluently about the past while living entirely in the present.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Memory is selective by nature
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Human memory is not a log.</p>

              <p>We forget most things. Not because they're inaccessible, but because they're irrelevant.</p>

              <p>What remains is shaped by:</p>

              <ul className="space-y-3 list-none">
                <li>Emotion</li>
                <li>Repetition</li>
                <li>Consequence</li>
                <li>Context</li>
              </ul>

              <p>Memory is not about storage. It's about judgment.</p>

              <p>
                Language models, by default, don't judge what should endure. They respond.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              The illusion of continuity
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>When a system remembers everything, it remembers nothing.</p>

              <p>Logs grow. Context windows expand. But relevance collapses under volume.</p>

              <p>
                The system may reference past interactions, yet fail to understand why they mattered.
              </p>

              <p>To the user, this feels uncanny.</p>

              <p>
                The system recalls facts, but misses meaning.
              </p>

              <p>
                It remembers <strong>that</strong> something happened, not <strong>why it should care</strong>.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Learning lives outside the model
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Most meaningful learning doesn't happen inside the model weights.</p>

              <p>It happens in:</p>

              <ul className="space-y-3 list-none">
                <li>Feedback loops</li>
                <li>Retrieval systems</li>
                <li>Evaluation layers</li>
                <li>Human correction</li>
              </ul>

              <p>Language models generate possibilities. Systems decide what to keep.</p>

              <p>
                This is where intelligence either deepens or resets every time.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={500}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Why forgetting is essential
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Forgetting isn't a flaw. It's a feature.</p>

              <p>Without forgetting:</p>

              <ul className="space-y-3 list-none">
                <li>Noise accumulates</li>
                <li>Bias hardens</li>
                <li>Systems become brittle</li>
              </ul>

              <p>Selective forgetting allows adaptation. It creates space for relevance to emerge.</p>

              <p>Designing memory means deciding:</p>

              <ul className="space-y-3 list-none">
                <li>What fades</li>
                <li>What strengthens</li>
                <li>What expires</li>
                <li>What becomes part of identity</li>
              </ul>

              <p>These are design questions, not model parameters.</p>
            </div>
          </FadeIn>

          <FadeIn delay={600}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              The quiet gap
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>Between language and learning, there is a gap.</p>

              <p>Language models speak. Systems listen.</p>

              <p>Language models respond. Systems reflect.</p>

              <p>
                Closing this gap isn't about larger models. It's about better structure.
              </p>

              <p>Memory layers with intent. Feedback with consequence. Learning that persists beyond a session.</p>
            </div>
          </FadeIn>

          <FadeIn delay={700}>
            <Heading as="h2" size="sm" className="mt-16 mb-8">
              Toward systems that remember wisely
            </Heading>

            <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
              <p>
                The future of intelligent systems won't be defined by fluency alone.
              </p>

              <p>It will be defined by:</p>

              <ul className="space-y-3 list-none">
                <li>What they choose to remember</li>
                <li>What they allow to disappear</li>
                <li>How they adapt without losing coherence</li>
              </ul>

              <p>Language is the surface. Memory is the depth.</p>

              <p>
                And intelligence lives in the relationship between the two.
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
