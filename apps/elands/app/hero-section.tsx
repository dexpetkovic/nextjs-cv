import { BookCallLink } from './book-call-link'

export function HeroSection() {
  return (
    <section id="top" className="hero">
      <p className="hero-label">AI for engineering teams</p>
      <h1 className="hero-title">Have your company benefit from agentic workflows</h1>
      <p className="hero-description">
        We set up AI agents that follow your team&apos;s rules and take on everyday development work. In our own projects, we see
        work go three to five times faster.
      </p>
      <div className="hero-actions">
        <BookCallLink />
        <a href="#services" className="button-secondary">
          See what we offer
        </a>
      </div>
    </section>
  )
}
