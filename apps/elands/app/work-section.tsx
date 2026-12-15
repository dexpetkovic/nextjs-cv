import { BookCallLink } from './book-call-link'

const caseStudyFeatures = [
  {
    title: 'Patient data that arrives safely',
    description: 'Records come in from the patient record system. An interrupted import resumes where it stopped.',
  },
  {
    title: 'A chat about each patient',
    description: 'Clinicians ask about a patient in plain language and get answers from the record.',
  },
  {
    title: 'Listening in on the consultation',
    description: 'The platform listens to the consultation and notes what matters.',
  },
  {
    title: "Reports in the clinic's own format",
    description: "It writes the report in the clinic's own template, ready to check.",
  },
]

export function WorkSection() {
  return (
    <section id="work" className="section-with-intro">
      <div className="section-intro">
        <h2 className="work-title">What this looks like in practice</h2>
        <p className="work-description">
          A clinical AI platform, built from an empty repository to daily use. We bring the same way of working to your team.
        </p>
      </div>
      <article className="case-study">
        <div className="case-intro">
          <p className="muted-label">Case · clinical AI · Delphyr</p>
          <h3 className="case-title">A medical AI platform, from the first line of code to the first paying contract</h3>
          <p className="muted-body">
            From an empty repository to a platform clinicians use every day, built by a team of three. Working closely with the
            clinics, we brought AI into the way their staff already work.
          </p>
        </div>
        <ol className="case-features">
          {caseStudyFeatures.map((caseStudyFeature, featureIndex) => (
            <li className="case-feature" key={caseStudyFeature.title}>
              <span className="case-number">{featureIndex + 1}</span>
              <div className="case-feature-copy">
                <h4 className="case-feature-title">{caseStudyFeature.title}</h4>
                <p className="case-feature-description">{caseStudyFeature.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="case-results">
          <div className="case-result">
            <p className="case-result-value">Zero to first paying contract</p>
            <p className="muted-label">built from the start, with a team of three</p>
          </div>
          <div className="case-result">
            <p className="case-result-value">4</p>
            <p className="muted-label">patient record systems connected</p>
          </div>
          <div className="case-result">
            <p className="case-result-value">55 to 25 min</p>
            <p className="muted-label">to run the full test suite before each release</p>
          </div>
        </div>
      </article>
      <div className="section-action">
        <p className="section-action-label">Want this pace in your team?</p>
        <BookCallLink />
      </div>
    </section>
  )
}
