import React from 'react'

export const Hero = (): React.ReactElement => {
  return (
    <section className="hero" id="top">
      <div className="hero-head">
        <div className="hero-intro">
          <p className="hero-eyebrow">Lead AI Engineer and Architect</p>
          <h1 className="hero-name">
            Dejan
            <br />
            Petković
          </h1>
          <p className="hero-role">
            Founding engineer of a clinical AI platform at{' '}
            <a href="https://delphyr.ai" target="_blank" rel="noopener noreferrer">
              Delphyr B.V.
            </a>{' '}
            I take agentic AI systems from zero to production, with the evals, guardrails and
            integrations that keep them working.
          </p>
          <div className="hero-actions">
            <a className="btn on-light primary" href="#contact">
              Get in touch
            </a>
            <a className="btn on-light" href="/CV_Dejan_Petkovic.pdf" target="_blank" rel="noopener noreferrer">
              Download CV (PDF)
            </a>
          </div>
        </div>

        <img
          className="hero-portrait"
          src="/DP-profile.jpg"
          alt="Dejan Petković, smiling, in Amsterdam"
        />
      </div>

      <dl className="hero-meta">
        <div>
          <dt>Citizenship</dt>
          <dd>Dutch / EU 🇳🇱</dd>
        </div>
        <div>
          <dt>Languages</dt>
          <dd>English, Dutch, Serbian, German</dd>
        </div>
        <div>
          <dt>Stack</dt>
          <dd>Python, TypeScript, GenAI</dd>
        </div>
        <div>
          <dt>Experience</dt>
          <dd>Since 2008</dd>
        </div>
      </dl>
    </section>
  )
}
