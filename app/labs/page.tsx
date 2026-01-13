import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import Link from "next/link"
import { ArrowUpRight, ArrowRight } from "lucide-react"

export const metadata = {
  title: "Labs — AIKRA",
  description: "Unpaid curiosity made visible. Explorations that haven't found their answer yet.",
}

const labs = [
  {
    id: "001",
    title: "Fluid Typography",
    status: "Active",
    question: "What if type breathed with reading distance, not just viewport width?",
    constraint: "Remove fixed breakpoints. Let interpolation decide.",
    observation: "Readable doesn't mean comfortable. There's a gap between both.",
  },
  {
    id: "002",
    title: "Gesture Interfaces",
    status: "Active",
    question: "Can we reduce the friction between intention and execution?",
    constraint: "Map physical motion to digital outcomes without abstraction.",
    observation: "Users overshoot, hesitate, misfire. Those moments contain more truth than perfect gestures.",
  },
  {
    id: "003",
    title: "Generative Grids",
    status: "Archived",
    question: "What happens when layout rules generate themselves?",
    constraint: "Remove designer intervention. Let algorithms fail openly.",
    observation: "Beautiful systems still need judgment. Order without intention becomes noise.",
  },
  {
    id: "004",
    title: "Sound Design",
    status: "Concept",
    question: "Can audio confirm action without demanding attention?",
    constraint: "Micro-audio only. Feedback, not alerts.",
    observation: "Sound should disappear before it's noticed. Still figuring out how.",
  },
  {
    id: "005",
    title: "Dark Surfaces",
    status: "Active",
    question: "Is dark mode optical engineering or just aesthetic?",
    constraint: "Study contrast decay, glare, eye strain over time.",
    observation: "Dark is not the inverse of light. We're observing what happens at the edges.",
  },
  {
    id: "006",
    title: "Micro Moments",
    status: "Active",
    question: "Where does animation stop being felt and start breaking trust?",
    constraint: "Explore the 120–280ms window where intention lives.",
    observation: "If you notice the animation, it failed. Most of ours do, and that's the point.",
  },
]

export default function LabsPage() {
  return (
    <>
      {/* Hero */}
      <Section fullHeight className="pt-32">
        <div className="max-w-4xl">
          <FadeIn delay={0}>
            <p className="text-sm font-mono text-muted-foreground mb-8 tracking-wide">LABS</p>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="lg" className="mb-8">
              Unpaid curiosity made visible
            </Heading>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="text-muted-foreground text-lg max-w-2xl text-pretty leading-relaxed space-y-4">
              <div className="space-y-3">
                <p>Labs is not a portfolio.</p>
                <p>It{"'"}s how we think before things are ready.</p>
                <p>What we explore when there is no client, no deadline, no brief.</p>
                <p className="italic">This is where credibility forms quietly.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* What Labs Is */}
      <Section className="border-t border-border">
        <div className="max-w-3xl space-y-12">
          <FadeIn delay={0}>
            <div>
              <Heading as="h2" size="sm" className="mb-6">
                What each lab answers
              </Heading>
              <div className="text-muted-foreground text-lg leading-relaxed space-y-6">
                <div>
                  <p className="font-medium text-foreground mb-2">1. What question are we exploring?</p>
                  <p className="text-sm">Not what feature we{"'"}re building. What we{"'"}re trying to understand.</p>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-2">2. What constraint did we remove or introduce?</p>
                  <p className="text-sm">Labs work because they change the rules. What rule broke here?</p>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-2">3. What have we noticed so far?</p>
                  <p className="text-sm">Not conclusions. Observations. The work is unfinished, and that{"'"}s the point.</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="border-t border-border pt-8">
              <p className="text-sm text-muted-foreground italic">
                We use language like "exploring," "observing," "testing," "not sure yet." Confidence comes from
                restraint, not from claiming we figured it out.
              </p>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Labs Grid */}
      <Section className="border-t border-border">
        <div className="space-y-16">
          {labs.map((lab, index) => (
            <FadeIn key={lab.id} delay={index * 100}>
              <LabCard {...lab} />
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-border">
        <div className="max-w-2xl">
          <FadeIn delay={0}>
            <Heading as="h2" size="md" className="mb-6">
              Want to experiment together?
            </Heading>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-muted-foreground text-lg mb-8">
              Labs is a filter. We don{"'"}t sell here. We don{"'"}t pitch here. We explore with the people who are
              still curious.
            </p>
          </FadeIn>
          <FadeIn delay={400}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-mono tracking-wide hover:gap-3 transition-all border border-border px-6 py-3 rounded-sm hover:bg-card group"
            >
              Start a conversation
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </FadeIn>
        </div>
      </Section>
    </>
  )
}

function LabCard({
  id,
  title,
  status,
  question,
  constraint,
  observation,
}: {
  id: string
  title: string
  status: string
  question: string
  constraint: string
  observation: string
}) {
  const statusConfig: Record<
    string,
    { color: string; label: string }
  > = {
    Active: { color: "text-green-500/80", label: "Active" },
    Archived: { color: "text-muted-foreground/50", label: "Archived" },
    Concept: { color: "text-amber-500/80", label: "Concept" },
  }

  const config = statusConfig[status] || statusConfig.Active

  return (
    <div className="border-b border-border pb-12">
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-xs font-mono text-muted-foreground tracking-wider">{id}</span>
            <span className={`text-xs font-mono tracking-wider ${config.color}`}>{config.label}</span>
          </div>
          <h3 className="text-2xl font-medium">{title}</h3>
        </div>
      </div>

      <div className="max-w-3xl space-y-8">
        <div>
          <p className="text-xs font-mono text-muted-foreground tracking-wide mb-2">QUESTION</p>
          <p className="text-lg text-muted-foreground leading-relaxed">{question}</p>
        </div>

        <div>
          <p className="text-xs font-mono text-muted-foreground tracking-wide mb-2">CONSTRAINT</p>
          <p className="text-lg text-muted-foreground leading-relaxed">{constraint}</p>
        </div>

        <div>
          <p className="text-xs font-mono text-muted-foreground tracking-wide mb-2">OBSERVATION</p>
          <p className="text-lg text-muted-foreground leading-relaxed italic">{observation}</p>
        </div>
      </div>
    </div>
  )
}
