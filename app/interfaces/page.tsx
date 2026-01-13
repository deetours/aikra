import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Interfaces — AIKRA",
  description: "Systems become human through design.",
}

const projects = [
  {
    title: "Meridian",
    description: "A tool for teams who think before they respond. Fewer pings. Clear states. Interfaces that don't rush decisions.",
    tags: ["Product Design", "Interaction", "Mobile"],
    image: "/Uifragment.jpg",
  },
  {
    title: "Sonnet",
    description: "A private space for reflection, not extraction. AI observes patterns without storing identity. Insight without surveillance.",
    tags: ["iOS", "AI/ML", "Privacy-First"],
    image: "/sonnet.jpg",
  },
  {
    title: "Construct",
    description: "Making invisible structures visible. Schemas become objects. Relationships become gestures. Complexity is handled spatially, not verbally.",
    tags: ["Desktop", "Data Visualization", "Dev Tools"],
    image: "/datavisual.jpg",
  },
  {
    title: "Haven",
    description: "Presence without performance. Spaces that persist. Sound that implies, not interrupts. Designed for teams who don't want to be 'on' all the time.",
    tags: ["WebRTC", "Real-time", "Community"],
    image: "/haven.jpg",
  },
]

export default function InterfacesPage() {
  return (
    <>
      {/* Hero */}
      <Section fullHeight className="pt-32">
        <div className="max-w-4xl">
          <FadeIn delay={0}>
            <p className="text-sm font-mono text-muted-foreground mb-8 tracking-wide">INTERFACES</p>
          </FadeIn>

          <FadeIn delay={200}>
            <Heading as="h1" size="lg" className="mb-8">
              Where systems become human
            </Heading>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="text-muted-foreground text-lg max-w-2xl leading-relaxed space-y-3">
              <p>Interfaces are not surfaces.</p>
              <p>They are agreements between intent and behavior.</p>
              <p className="pt-2">We design them to disappear.</p>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Projects */}
      <Section className="border-t border-border">
        <div className="space-y-32">
          {projects.map((project, index) => (
            <FadeIn key={project.title} delay={index * 80}>
              <ProjectCard {...project} index={index} />
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Closing */}
      <Section className="border-t border-border">
        <div className="max-w-4xl">
          <FadeIn delay={0}>
            <div className="text-lg text-muted-foreground leading-relaxed space-y-4">
              <p>Some interfaces demand attention.</p>
              <p>Ours give it back.</p>
            </div>
          </FadeIn>
        </div>
      </Section>
    </>
  )
}

function ProjectCard({
  title,
  description,
  tags,
  image,
  index,
}: {
  title: string
  description: string
  tags: string[]
  image: string
  index: number
}) {
  return (
    <div className="group">
      <div className="aspect-[16/9] bg-secondary rounded-sm overflow-hidden mb-8 relative">
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-background/15 group-hover:bg-background/0 transition-colors duration-300" />
      </div>

      <div className="grid md:grid-cols-12 gap-8">
        <div className="md:col-span-1">
          <FadeIn delay={0}>
            <span className="text-sm font-mono text-muted-foreground">0{index + 1}</span>
          </FadeIn>
        </div>

        <div className="md:col-span-5">
          <FadeIn delay={100}>
            <Heading as="h2" size="sm" className="group-hover:text-accent transition-colors mb-4">
              {title}
            </Heading>
          </FadeIn>
        </div>

        <div className="md:col-span-5">
          <FadeIn delay={200}>
            <p className="text-muted-foreground leading-relaxed mb-6">{description}</p>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span key={tag} className="text-xs font-mono text-muted-foreground border border-border px-2 py-1 rounded-sm">
                  {tag}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>

        <div className="md:col-span-1 flex items-start justify-end">
          <FadeIn delay={400}>
            <Link href="/contact" className="p-2 hover:bg-card rounded-sm transition-colors group">
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
