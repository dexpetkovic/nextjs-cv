import { BookCallLink } from './book-call-link'

const serviceOptions = [
  {
    duration: '2 to 4 weeks',
    scope: 'Fixed price',
    title: 'AI workflow setup',
    description: 'Agents tuned to your codebase, and your developers using them on real tickets.',
    deliverables: [
      'Agents configured for your repositories',
      'Your rules written into their instructions',
      'Hands-on sessions on your own tickets',
    ],
    price: 'From €7,500, without VAT',
    featured: true,
  },
  {
    duration: '6 to 10 weeks',
    scope: 'Fixed scope',
    title: 'An agent for your business',
    description: 'A live agent in your product or operations, connected to your systems.',
    deliverables: [
      'A live agent, connected to your tools',
      'Tests on its answers before every release',
      'Documentation and a handover to your team',
    ],
    price: 'Fixed price, agreed after a first call',
    featured: false,
  },
  {
    duration: '2 to 3 weeks',
    scope: 'Fixed price',
    title: 'A check of the agent you already run',
    description: 'We test your agent on your own cases and show you what to fix first.',
    deliverables: [
      'Tests built from your own cases',
      'A review of how it handles your data',
      'A list of fixes, most urgent first',
    ],
    price: 'Fixed price, agreed after a first call',
    featured: false,
  },
  {
    duration: 'Monthly',
    scope: '2 to 5 days a week',
    title: 'An AI lead on your team',
    description: 'A senior AI lead in your team, a few days a week.',
    deliverables: ['Building alongside your engineers', 'Help with architecture and vendors', 'Help with hiring'],
    price: 'Monthly price, agreed after a first call',
    featured: false,
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="section-with-intro">
      <div className="section-intro">
        <h2 className="services-title">How we can work together</h2>
        <p className="section-description">Fixed scope and a clear end date. Most teams start with the setup.</p>
      </div>
      <div className="service-grid">
        {serviceOptions.map((serviceOption) => (
          <article
            key={serviceOption.title}
            className={serviceOption.featured ? 'service-card service-card-featured' : 'service-card'}
          >
            <p className="service-labels">
              <span className="service-tag">{serviceOption.duration}</span>
              <span className="service-tag">{serviceOption.scope}</span>
            </p>
            <h3 className="service-title">{serviceOption.title}</h3>
            <p className="service-description">{serviceOption.description}</p>
            <ul className="service-list">
              {serviceOption.deliverables.map((deliverable) => (
                <li key={deliverable}>{deliverable}</li>
              ))}
            </ul>
            <p className="service-price">{serviceOption.price}</p>
          </article>
        ))}
      </div>
      <div className="section-action">
        <p className="section-action-label">Not sure which one fits?</p>
        <BookCallLink />
      </div>
    </section>
  )
}
