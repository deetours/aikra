import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export const metadata = {
  title: "Systems — Design Systems",
  description: "Comprehensive design systems that scale with your product.",
}

const systems = [
  {
    name: "Atlas",
    client: "Applied AI Platform",
    year: "2024",
    description:
      "A modular AI platform for deploying, monitoring, and evolving intelligent systems in production. Agent orchestration. Memory layers. Evaluation pipelines.",
    stats: { components: 110, tokens: 310, pages: 62 },
    image: "/atlas.jpg",
  },
  {
    name: "Helix",
    client: "Knowledge Systems",
    year: "2024",
    description:
      "A long-lived RAG system designed for continuously changing knowledge bases. Adaptive retrieval. Source attribution. Feedback-driven learning loops.",
    stats: { components: 90, tokens: 260, pages: 48 },
    image: "/Helix.jpg",
  },
  {
    name: "Relay",
    client: "Autonomous Agents",
    year: "2024",
    description:
      "An agent framework for task execution across tools, APIs, and human review layers. Built for reliability, observability, and safe autonomy.",
    stats: { components: 75, tokens: 240, pages: 40 },
    image: "/Relay.jpg",
  },
  {
    name: "Echo",
    client: "Human-Centered Interfaces",
    year: "2023",
    description:
      "An interaction system for AI-powered applications focused on clarity, trust, and user control. Explicit memory visibility. Adjustable autonomy.",
    stats: { components: 65, tokens: 190, pages: 34 },
    image: "/Echo.jpg",
  },
  {
    name: "Vault",
    client: "Enterprise Knowledge",
    year: "2023",
    description:
      "A secure internal knowledge system for teams working with sensitive data. Access-aware retrieval. Role-based memory segmentation.",
    stats: { components: 80, tokens: 210, pages: 36 },
    image: "/Vault.jpg",
  },
]

export default function SystemsPage() {
  return (
    <>
      {/* Hero */}
      <Section fullHeight className="pt-32">
        <div className="max-w-4xl">
          <FadeIn>
            <p className="text-sm font-mono text-muted-foreground mb-8 tracking-wide">SYSTEMS</p>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="lg" className="mb-8">
              Foundations that scale
            </Heading>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="text-muted-foreground text-lg md:text-xl max-w-2xl leading-relaxed space-y-4">
              <p>Design systems are not static assets.</p>
              <p>They're living organisms.</p>
              <p className="pt-2">They grow with products, adapt to new contexts, and give teams a shared language to build consistently, at any scale.</p>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Systems List */}
      <Section className="border-t border-border">
        <div className="space-y-32">
          {systems.map((system, index) => (
            <FadeIn key={system.name} delay={index * 100}>
              <SystemCard {...system} reversed={index % 2 === 1} />
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section className="border-t border-border">
        <div className="mb-24">
          <FadeIn>
            <p className="text-sm font-mono text-muted-foreground mb-2 tracking-wide">OUR APPROACH</p>
          </FadeIn>
          <FadeIn delay={100}>
            <p className="text-muted-foreground text-lg">How systems come to life.</p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          <FadeIn delay={0}>
            <div>
              <p className="text-sm font-mono text-muted-foreground mb-6 block">01</p>
              <h3 className="text-2xl font-medium">Audit</h3>
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div>
              <p className="text-sm font-mono text-muted-foreground mb-6 block">02</p>
              <h3 className="text-2xl font-medium">Architect</h3>
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <div>
              <p className="text-sm font-mono text-muted-foreground mb-6 block">03</p>
              <h3 className="text-2xl font-medium">Build</h3>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Soft Exit */}
      <Section className="border-t border-border">
        <div className="text-center max-w-4xl mx-auto">
          <FadeIn delay={0}>
            <p className="text-lg text-muted-foreground mb-8">Interested in building something long-lived?</p>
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

function SystemCard({
  name,
  client,
  year,
  description,
  stats,
  image,
  reversed,
}: {
  name: string
  client: string
  year: string
  description: string
  stats: { components: number; tokens: number; pages: number }
  image: string
  reversed: boolean
}) {
  return (
    <div className={`grid lg:grid-cols-2 gap-12 items-center ${reversed ? "lg:grid-flow-dense" : ""}`}>
      <div className={reversed ? "lg:col-start-2" : ""}>
        <div className="aspect-[16/10] bg-secondary rounded-sm overflow-hidden">
          <img src={image || "/placeholder.svg"} alt={name} className="w-full h-full object-cover" />
        </div>
      </div>

      <div className={reversed ? "lg:col-start-1" : ""}>
        <FadeIn delay={0}>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-mono text-muted-foreground">{client}</span>
            <span className="text-muted-foreground/50">·</span>
            <span className="text-sm font-mono text-muted-foreground">{year}</span>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <Heading as="h2" size="md" className="mb-6">
            {name}
          </Heading>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="text-muted-foreground leading-relaxed mb-10">{description}</p>
        </FadeIn>

        <FadeIn delay={400}>
          <div className="flex gap-8 mb-10">
            <div>
              <span className="text-2xl font-medium block">{stats.components}</span>
              <span className="text-xs font-mono text-muted-foreground">COMPONENTS</span>
            </div>
            <div>
              <span className="text-2xl font-medium block">{stats.tokens}</span>
              <span className="text-xs font-mono text-muted-foreground">TOKENS</span>
            </div>
            <div>
              <span className="text-2xl font-medium block">{stats.pages}</span>
              <span className="text-xs font-mono text-muted-foreground">PAGES</span>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={500}>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-mono tracking-wide hover:gap-3 transition-all"
          >
            View case study
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </FadeIn>
      </div>
    </div>
  )
}
