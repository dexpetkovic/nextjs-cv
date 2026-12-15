export function TeamSection() {
  return (
    <section id="team" className="team">
      <div className="team-panel">
        <div className="team-intro">
          <h2 className="team-title">Senior engineers, led by Dejan</h2>
          <p className="muted-body">
            Dejan leads every project. He shapes the plan, oversees the work and stays your point of contact. Senior engineers
            from our network build with him. There are no account managers in between.
          </p>
        </div>
        <div className="team-grid">
          <article className="team-card">
            <div className="founder-photo">Founder photo</div>
            <h3 className="team-card-title">Dejan Petković</h3>
            <p className="case-feature-description">
              Founder. Leads every project and oversees the work. Building software since 2008.
            </p>
            <a href="https://dejan.petkovic.nl" className="team-link">
              dejan.petkovic.nl
            </a>
          </article>
          <article className="team-card">
            <div className="hiring-placeholder">The next senior AI engineer</div>
            <h3 className="team-card-title">Want to work with us?</h3>
            <p className="case-feature-description">
              We work with senior freelance engineers on bigger projects. If you have put AI into production, we would like to
              hear from you.
            </p>
            <a href="#contact" className="team-link">
              Get in touch
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
