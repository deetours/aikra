import { FadeIn } from "@/components/motion/fade-in"
import { Heading } from "@/components/typography/heading"
import { Section } from "@/components/visuals/section"
import { ArrowUpRight } from "lucide-react"

export const metadata = {
  title: "Contact — Let's Talk",
  description: "Start a conversation about your next project.",
}

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <Section fullHeight className="pt-32">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <FadeIn>
              <p className="text-sm font-mono text-muted-foreground mb-8 tracking-wide">CONTACT</p>
            </FadeIn>

            <FadeIn delay={200}>
              <Heading as="h1" size="lg" className="mb-8">
                Let{"'"}s build something meaningful
              </Heading>
            </FadeIn>

            <FadeIn delay={400}>
              <p className="text-muted-foreground text-xl text-pretty leading-relaxed mb-12">
                Whether you have a specific project in mind or just want to explore possibilities, we{"'"}d love to hear
                from you.
              </p>
            </FadeIn>

            <FadeIn delay={600}>
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-mono text-muted-foreground mb-2 tracking-wide">WHATSAPP</p>
                  <a
                    href="https://wa.me/918095218947"
                    className="text-lg hover:text-accent transition-colors inline-flex items-center gap-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +91 809 521 8947
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <div>
                  <p className="text-sm font-mono text-muted-foreground mb-2 tracking-wide">SOCIAL</p>
                  <div className="flex gap-6">
                    <a href="#" className="text-lg hover:text-accent transition-colors">
                      Twitter
                    </a>
                    <a href="#" className="text-lg hover:text-accent transition-colors">
                      Instagram
                    </a>
                    <a href="#" className="text-lg hover:text-accent transition-colors">
                      LinkedIn
                    </a>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-mono text-muted-foreground mb-2 tracking-wide">LOCATION</p>
                  <p className="text-lg text-muted-foreground">Remote-first, everywhere</p>
                </div>
              </div>
            </FadeIn>
          </div>

          <div>
            <FadeIn delay={300}>
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="border-t border-border">
        <FadeIn>
          <p className="text-sm font-mono text-muted-foreground mb-12 tracking-wide">FREQUENTLY ASKED</p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12">
          {[
            {
              q: "What's your typical process?",
              a: "Every project is different, but we generally start with discovery, move through strategy and design, then into development. We'll share a detailed proposal after our initial conversation.",
            },
            {
              q: "How long do projects take?",
              a: "Design systems typically run 8-12 weeks. Product design projects vary from 4-16 weeks depending on scope. We'll give you a realistic timeline upfront.",
            },
            {
              q: "What's your pricing like?",
              a: "We work on a project basis, not hourly. This lets us focus on outcomes rather than billable time. Typical projects range from $50K-$200K.",
            },
            {
              q: "Do you take on smaller projects?",
              a: "Sometimes. If you have an interesting problem and limited budget, reach out anyway. We occasionally take on smaller engagements that excite us.",
            },
          ].map((faq, index) => (
            <FadeIn key={index} delay={index * 100}>
              <div>
                <h3 className="text-lg font-medium mb-3">{faq.q}</h3>
                <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  )
}

function ContactForm() {
  return (
    <form className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-mono text-muted-foreground mb-2 tracking-wide">
            NAME
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="w-full bg-card border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-foreground rounded-sm"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-mono text-muted-foreground mb-2 tracking-wide">
            EMAIL
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="w-full bg-card border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-foreground rounded-sm"
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="company" className="block text-sm font-mono text-muted-foreground mb-2 tracking-wide">
          COMPANY
        </label>
        <input
          type="text"
          id="company"
          name="company"
          className="w-full bg-card border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-foreground rounded-sm"
          placeholder="Your company"
        />
      </div>

      <div>
        <label htmlFor="project" className="block text-sm font-mono text-muted-foreground mb-2 tracking-wide">
          PROJECT TYPE
        </label>
        <select
          id="project"
          name="project"
          className="w-full bg-card border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-foreground rounded-sm appearance-none"
        >
          <option value="">Select a project type</option>
          <option value="design-system">Design System</option>
          <option value="product-design">Product Design</option>
          <option value="brand">Brand & Identity</option>
          <option value="consultation">Consultation</option>
          <option value="other">Something else</option>
        </select>
      </div>

      <div>
        <label htmlFor="budget" className="block text-sm font-mono text-muted-foreground mb-2 tracking-wide">
          BUDGET RANGE
        </label>
        <select
          id="budget"
          name="budget"
          className="w-full bg-card border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-foreground rounded-sm appearance-none"
        >
          <option value="">Select a budget range</option>
          <option value="50-100">$50K - $100K</option>
          <option value="100-150">$100K - $150K</option>
          <option value="150-200">$150K - $200K</option>
          <option value="200+">$200K+</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-mono text-muted-foreground mb-2 tracking-wide">
          TELL US ABOUT YOUR PROJECT
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          className="w-full bg-card border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-foreground rounded-sm resize-none"
          placeholder="What are you building? What problems are you trying to solve?"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-foreground text-background py-4 text-sm font-mono tracking-wide hover:bg-foreground/90 transition-colors rounded-sm"
      >
        Send message
      </button>

      <p className="text-xs text-muted-foreground text-center">We{"'"}ll respond within 2 business days.</p>
    </form>
  )
}
