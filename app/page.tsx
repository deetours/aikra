import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import { Glyph } from "@/components/glyph"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <>
      {/* SCENE 1 — ARRIVAL */}
      <Section fullHeight className="pt-32">
        <div className="flex flex-col items-center justify-center text-center">
          <FadeIn delay={0}>
            <Glyph size={64} className="mb-8" />
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="xl" className="mb-4">
              AIKRA
            </Heading>
          </FadeIn>

          <FadeIn delay={400}>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl text-pretty">
              Artificial Intelligence, alive.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* SCENE 2 — PAUSE */}
      <Section fullHeight className="border-t border-border">
        <div className="flex flex-col items-center justify-center text-center">
          <FadeIn delay={0}>
            <Heading as="h2" size="md" className="text-muted-foreground max-w-3xl leading-relaxed">
              Most AI is frozen.
              <br />
              Trained once.
              <br />
              Forgotten.
            </Heading>
          </FadeIn>
        </div>
      </Section>

      {/* SCENE 3 — REVEAL */}
      <Section fullHeight className="border-t border-border">
        <div className="flex flex-col items-center justify-center text-center">
          <FadeIn delay={0}>
            <div className="max-w-3xl space-y-4 mb-16">
              <FadeIn delay={0}>
                <p className="text-lg md:text-xl text-foreground">Intelligence is not a feature.</p>
              </FadeIn>
              <FadeIn delay={100}>
                <p className="text-lg md:text-xl text-foreground">It{"'"}s a system.</p>
              </FadeIn>
              <FadeIn delay={200}>
                <p className="text-lg md:text-xl text-foreground">It{"'"}s a process.</p>
              </FadeIn>
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <p className="text-sm font-mono text-muted-foreground tracking-wide">
              Language · Vision · Reasoning · Memory
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* SCENE 4 — PROOF */}
      <Section className="border-t border-border">
        <div className="max-w-4xl">
          <FadeIn delay={0}>
            <p className="text-xl md:text-2xl font-medium mb-12">Production systems since 2024.</p>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="space-y-3 text-muted-foreground">
              <p>Adaptive RAG architectures</p>
              <p>Autonomous AI agents</p>
              <p>Custom language models</p>
              <p>Long-lived learning systems</p>
              <p>Human-centered interfaces</p>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* SCENE 5 — STUDIO TRANSITION */}
      <Section fullHeight className="border-t border-border">
        <div className="flex flex-col items-center justify-center text-center">
          <FadeIn delay={0}>
            <Heading as="h2" size="lg" className="mb-8">
              Design is how it works.
            </Heading>
          </FadeIn>

          <FadeIn delay={200}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8">
              A studio for systems, interfaces,
              <br />
              and the space between.
            </p>
          </FadeIn>

          <FadeIn delay={400}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              We craft digital experiences
              <br />
              that feel inevitable.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* Preview Grid */}
      <Section className="border-t border-border">
        <FadeIn>
          <p className="text-sm font-mono text-muted-foreground mb-12 tracking-wide">SELECTED WORK</p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <FadeIn delay={100}>
            <WorkPreview
              title="Design Systems"
              description="Foundations that scale"
              href="/systems"
              image="/designsystems.jpg"
            />
          </FadeIn>

          <FadeIn delay={200}>
            <WorkPreview
              title="Interfaces"
              description="Where function meets feeling"
              href="/interfaces"
              image="/interfaces.png"
            />
          </FadeIn>

          <FadeIn delay={300}>
            <WorkPreview
              title="Labs"
              description="Experiments in motion"
              href="/labs"
              image="/abstract-experimental-dark-art.jpg"
            />
          </FadeIn>

          <FadeIn delay={400}>
            <WorkPreview
              title="Core"
              description="The philosophy beneath"
              href="/core"
              image="/minimal-geometric-dark-shapes.jpg"
            />
          </FadeIn>
        </div>
      </Section>

      {/* SCENE 6 — BELIEF */}
      <Section className="border-t border-border">
        <div className="max-w-4xl">
          <FadeIn delay={0}>
            <Heading as="h2" size="md" className="text-muted-foreground mb-12">
              We believe design is not decoration.
            </Heading>
          </FadeIn>
          <FadeIn delay={200}>
            <Heading as="h2" size="md">
              It{"'"}s the invisible structure that shapes experience. The logic that makes complexity feel simple. The
              restraint that gives meaning room to breathe.
            </Heading>
          </FadeIn>
        </div>
      </Section>

      {/* SCENE 7 — HANDOFF TO CORE */}
      <Section className="border-t border-border">
        <div className="text-center max-w-4xl mx-auto">
          <FadeIn delay={0}>
            <Heading as="h2" size="md" className="text-muted-foreground mb-12">
              Every system has a philosophy.
            </Heading>
          </FadeIn>
          <FadeIn delay={200}>
            <Link
              href="/core"
              className="inline-flex items-center gap-3 text-sm font-mono tracking-wide hover:gap-4 transition-all group"
            >
              <span>Explore the Core</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeIn>
        </div>
      </Section>

      {/* Footer */}
      <footer className="px-6 lg:px-8 py-12 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex items-center gap-3">
            <Glyph size={20} animate={false} />
            <span className="font-mono text-xs tracking-wider text-muted-foreground">AIKRA © 2026</span>
          </div>
          <nav className="flex gap-8">
            <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="/journal" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Journal
            </Link>
            <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </Link>
          </nav>
        </div>
      </footer>
    </>
  )
}

function WorkPreview({
  title,
  description,
  href,
  image,
}: {
  title: string
  description: string
  href: string
  image: string
}) {
  return (
    <Link href={href} className="group block">
      <div className="aspect-[4/3] bg-card rounded-lg overflow-hidden mb-6 relative">
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-300" />
      </div>
      <h3 className="text-xl font-medium mb-2 group-hover:text-accent transition-colors">{title}</h3>
      <p className="text-muted-foreground text-sm">{description}</p>
    </Link>
  )
}
