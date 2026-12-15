import { BookCallLink } from './book-call-link'

const approachSteps = [
  {
    step: 'Step 1',
    title: 'A first call',
    description: "A short talk about how your team works. If we can't help, we say so.",
  },
  {
    step: 'Step 2',
    title: 'Setup',
    description: 'Agents on your real tickets from the first week.',
  },
  {
    step: 'Step 3',
    title: 'Handover',
    description: 'Your team keeps the setup and runs it on its own.',
  },
]

export function ApproachSection() {
  return (
    <section id="approach" className="approach">
      <div className="approach-panel">
        <h2 className="approach-title">How it works</h2>
        <div className="approach-grid">
          {approachSteps.map((approachStep) => (
            <div className="approach-card" key={approachStep.step}>
              <p className="approach-step">{approachStep.step}</p>
              <h3 className="approach-card-title">{approachStep.title}</h3>
              <p className="approach-description">{approachStep.description}</p>
            </div>
          ))}
        </div>
        <BookCallLink variant="accent" />
      </div>
    </section>
  )
}
