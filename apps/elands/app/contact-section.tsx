import { BookCallLink } from './book-call-link'

export function ContactSection() {
  return (
    <section id="contact" className="contact">
      <div className="contact-panel">
        <h2 className="contact-title">Let&apos;s see if this fits your team</h2>
        <p className="contact-description">
          A short call, no sales pitch. We look at how your team works and tell you honestly whether we can help.
        </p>
        <div className="contact-actions">
          <BookCallLink variant="accent" />
          <a href="mailto:hello@elands-ai.com" className="button-email">
            hello@elands-ai.com
          </a>
        </div>
      </div>
    </section>
  )
}
