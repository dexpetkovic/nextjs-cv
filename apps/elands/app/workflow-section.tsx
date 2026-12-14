const workflowRows = [
  {
    description: 'Coding agents set up for your repositories',
    integration: 'Claude Code, Codex',
    featured: false,
  },
  {
    description: 'Instructions that follow your own rules',
    integration: 'Code style, security',
    featured: false,
  },
  {
    description: 'A written plan for each task before work starts',
    integration: 'Your ticket tracker',
    featured: false,
  },
  {
    description: 'A second AI model that reviews every change',
    integration: 'Built in',
    featured: true,
  },
  {
    description: 'Tests that must pass before anything ships',
    integration: 'Your CI',
    featured: false,
  },
  {
    description: 'Sessions with your developers on real tickets',
    integration: 'First weeks',
    featured: false,
  },
]

export function WorkflowSection() {
  return (
    <section className="workflow">
      <div className="workflow-panel">
        <div className="workflow-intro">
          <p className="muted-label">What your team gets</p>
          <h2 className="workflow-title">The setup we use for our own work every day</h2>
          <p className="muted-body">
            Agents write code from a plan. A second model reviews it. Nothing ships until the tests pass.
          </p>
        </div>
        <div className="workflow-list">
          <div className="workflow-list-header">
            <span className="workflow-list-title">In the setup</span>
            <span>Works with</span>
          </div>
          {workflowRows.map((workflowRow) => (
            <div
              key={workflowRow.description}
              className={workflowRow.featured ? 'workflow-row workflow-row-featured' : 'workflow-row'}
            >
              <span className="workflow-row-title">{workflowRow.description}</span>
              <span className="workflow-tag">{workflowRow.integration}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
