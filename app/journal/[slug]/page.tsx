import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { notFound } from "next/navigation"

// Sample content for demonstration
const posts: Record<
  string,
  {
    title: string
    date: string
    readTime: string
    category: string
    content: string[]
  }
> = {
  "the-weight-of-whitespace": {
    title: "The Weight of Whitespace",
    date: "2024-12-15",
    readTime: "5 min",
    category: "Design",
    content: [
      "There's a common misconception that whitespace is empty. That it's the absence of design. The leftover space after you've placed everything important. This couldn't be further from the truth.",
      "Whitespace is active. It pushes and pulls. It creates hierarchy without explicit visual cues. When you give an element more space, you're not subtracting—you're adding emphasis through isolation.",
      "Consider a museum. The art doesn't cover every inch of wall. The space between pieces isn't wasted square footage—it's what allows each work to breathe, to be considered on its own terms. Digital design is no different.",
      "The challenge is that whitespace feels inefficient. Stakeholders see it and wonder what could fit there. But filling space for the sake of filling it is the design equivalent of speaking just to avoid silence. Sometimes the pause says more than the words.",
      "Start treating whitespace as an element. Design it intentionally. Ask what it's doing, what it's saying. The space between your components is just as important as the components themselves.",
    ],
  },
  "systems-thinking-in-practice": {
    title: "Systems Thinking in Practice",
    date: "2024-11-28",
    readTime: "8 min",
    category: "Process",
    content: [
      "A component library is not a design system. This distinction matters more than semantics. A component library is a collection of parts. A design system is the logic that determines how those parts relate.",
      "The difference becomes clear when you try to scale. Component libraries break down because they answer 'what' without explaining 'why'. They give you a button without telling you when to use it, or how it should adapt across contexts.",
      "True systems thinking starts with principles, not pixels. What are the fundamental beliefs that should govern every decision? How do you handle color? Spacing? Typography? These answers cascade through everything you build.",
      "Documentation is where most design systems fail. Not because documentation is missing, but because it's written for the wrong audience. Good documentation teaches philosophy, not just implementation. It helps designers make decisions the system didn't anticipate.",
      "The goal isn't consistency for its own sake. It's freeing creative energy from repetitive decisions so it can be spent on problems that actually need novel solutions.",
    ],
  },
  "the-200ms-rule": {
    title: "The 200ms Rule",
    date: "2024-11-10",
    readTime: "4 min",
    category: "Animation",
    content: [
      "Most interactions in a well-designed interface happen in under 200 milliseconds. Not because we chose that number arbitrarily, but because that's the threshold of human perception for cause and effect.",
      "Faster than 100ms and the transition feels instantaneous—sometimes jarring. Slower than 300ms and users start to perceive a delay, wondering if something went wrong. The sweet spot is right around 200ms.",
      "But duration is only half the equation. Easing curves determine character. Linear motion feels mechanical. Ease-out feels responsive—quick to start, gentle to land. Ease-in-out works for larger movements but can make small interactions feel sluggish.",
      "The mistake most designers make is over-animating. Every transition, every hover state, every loading spinner competing for attention. Good motion design is invisible. You feel it without seeing it.",
      "When in doubt, make it faster and simpler. The best micro-interaction is the one users never consciously notice because it just feels right.",
    ],
  },
}

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const post = posts[slug]
  if (!post) return { title: "Post Not Found" }
  return {
    title: `${post.title} — Journal`,
    description: post.content[0],
  }
}

export default async function JournalPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = posts[slug]

  if (!post) {
    notFound()
  }

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  return (
    <>
      {/* Back link */}
      <Section className="pt-24 pb-0">
        <FadeIn>
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Journal
          </Link>
        </FadeIn>
      </Section>

      {/* Header */}
      <Section className="pt-12 pb-16">
        <div className="max-w-3xl">
          <FadeIn>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-xs font-mono text-muted-foreground tracking-wide">
                {post.category.toUpperCase()}
              </span>
              <span className="text-muted-foreground/50">·</span>
              <span className="text-sm text-muted-foreground">{formattedDate}</span>
              <span className="text-muted-foreground/50">·</span>
              <span className="text-sm text-muted-foreground">{post.readTime}</span>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="lg">
              {post.title}
            </Heading>
          </FadeIn>
        </div>
      </Section>

      {/* Content */}
      <Section className="border-t border-border pt-16">
        <div className="max-w-3xl">
          {post.content.map((paragraph, index) => (
            <FadeIn key={index} delay={index * 100}>
              <p className="text-lg leading-relaxed text-foreground/90 mb-8">{paragraph}</p>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Footer */}
      <Section className="border-t border-border">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Share this article</p>
            <div className="flex gap-4">
              <button className="text-sm font-mono text-muted-foreground hover:text-foreground transition-colors">
                Twitter
              </button>
              <button className="text-sm font-mono text-muted-foreground hover:text-foreground transition-colors">
                LinkedIn
              </button>
              <button className="text-sm font-mono text-muted-foreground hover:text-foreground transition-colors">
                Copy link
              </button>
            </div>
          </div>

          <Link href="/journal" className="text-sm font-mono hover:text-accent transition-colors">
            ← More articles
          </Link>
        </div>
      </Section>
    </>
  )
}
