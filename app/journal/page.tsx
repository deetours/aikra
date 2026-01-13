import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import Link from "next/link"

export const metadata = {
  title: "Journal — Thinking in Public",
  description: "Writing on systems, intelligence, design, and the decisions that shape behavior over time.",
}

const posts = [
  {
    slug: "when-intelligence-freezes",
    title: "When Intelligence Freezes",
    excerpt: "Most AI systems stop learning the moment they ship. What it costs when intelligence is treated as a feature instead of a process.",
    date: "2024-12-18",
    readTime: "6 min",
    category: "Artificial Intelligence",
  },
  {
    slug: "the-weight-of-whitespace",
    title: "The Weight of Whitespace",
    excerpt: "Why the space between elements carries more meaning than the elements themselves.",
    date: "2024-12-15",
    readTime: "5 min",
    category: "Design",
  },
  {
    slug: "what-language-models-dont-remember",
    title: "What Language Models Don't Remember",
    excerpt: "Tokens predict. Memory persists. Understanding the quiet gap between language and learning.",
    date: "2024-12-08",
    readTime: "7 min",
    category: "LLMs",
  },
  {
    slug: "systems-thinking-in-practice",
    title: "Systems Thinking in Practice",
    excerpt: "Moving from component libraries to living systems. The shift most teams underestimate.",
    date: "2024-11-28",
    readTime: "8 min",
    category: "Systems",
  },
  {
    slug: "agency-is-a-design-problem",
    title: "Agency Is a Design Problem",
    excerpt: "Why autonomous systems fail without boundaries, feedback, and human intervention.",
    date: "2024-11-20",
    readTime: "6 min",
    category: "Agents",
  },
  {
    slug: "the-200ms-rule",
    title: "The 200ms Rule",
    excerpt: "Micro-interactions exist in a narrow window. Too fast to feel. Too slow to trust.",
    date: "2024-11-10",
    readTime: "4 min",
    category: "Interaction",
  },
  {
    slug: "designing-ai-that-remembers-selectively",
    title: "Designing AI That Remembers Selectively",
    excerpt: "Not everything should persist. Forgetting, when intentional, is a feature.",
    date: "2024-11-02",
    readTime: "9 min",
    category: "Memory",
  },
  {
    slug: "designing-for-silence",
    title: "Designing for Silence",
    excerpt: "In a world of alerts and agents, the most valuable experience might be restraint.",
    date: "2024-10-22",
    readTime: "6 min",
    category: "Product",
  },
  {
    slug: "tokens-all-the-way-down",
    title: "Tokens All the Way Down",
    excerpt: "Semantic token systems as a foundation for scale, consistency, and change.",
    date: "2024-10-12",
    readTime: "10 min",
    category: "Architecture",
  },
  {
    slug: "the-craft-of-constraints",
    title: "The Craft of Constraints",
    excerpt: "Limits don't restrict intelligence. They give it shape.",
    date: "2024-09-18",
    readTime: "7 min",
    category: "Philosophy",
  },
]

export default function JournalPage() {
  return (
    <>
      {/* Hero */}
      <Section fullHeight className="pt-32">
        <div className="max-w-4xl">
          <FadeIn>
            <p className="text-sm font-mono text-muted-foreground mb-8 tracking-wide">JOURNAL</p>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="lg" className="mb-8">
              Thinking, in public.
            </Heading>
          </FadeIn>

          <FadeIn delay={400}>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl leading-relaxed">
              Writing as a way to slow down. Notes on systems, intelligence, design, and the decisions that quietly shape how things behave over time.
            </p>
          </FadeIn>

          <FadeIn delay={600}>
            <p className="text-muted-foreground text-lg mt-8 italic">
              This is not a feed. It's a record.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* Posts */}
      <Section className="border-t border-border">
        <div className="divide-y divide-border">
          {posts.map((post, index) => (
            <FadeIn key={post.slug} delay={index * 50}>
              <PostCard {...post} />
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  )
}

function PostCard({
  slug,
  title,
  excerpt,
  date,
  readTime,
  category,
}: {
  slug: string
  title: string
  excerpt: string
  date: string
  readTime: string
  category: string
}) {
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  return (
    <Link href={`/journal/${slug}`} className="block py-12 group">
      <div className="grid md:grid-cols-12 gap-6 md:gap-12">
        <div className="md:col-span-3">
          <div className="flex md:flex-col gap-4 md:gap-2">
            <span className="text-sm text-muted-foreground">{formattedDate}</span>
            <span className="text-sm text-muted-foreground md:hidden">·</span>
            <span className="text-sm text-muted-foreground">{readTime}</span>
          </div>
        </div>

        <div className="md:col-span-7">
          <span className="text-xs font-mono text-muted-foreground mb-3 block tracking-wide">
            {category.toUpperCase()}
          </span>
          <h2 className="text-xl md:text-2xl font-medium mb-3 group-hover:text-accent transition-colors">{title}</h2>
          <p className="text-muted-foreground leading-relaxed">{excerpt}</p>
        </div>

        <div className="md:col-span-2 flex items-center justify-end">
          <span className="text-sm font-mono text-muted-foreground group-hover:text-foreground transition-colors">
            Read →
          </span>
        </div>
      </div>
    </Link>
  )
}
