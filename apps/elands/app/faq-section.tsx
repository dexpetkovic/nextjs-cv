const frequentlyAskedQuestions = [
  {
    question: 'How much does it cost?',
    answer:
      'The setup starts at €7,500. The agent build and the agent check have a fixed price that we agree after a first call, before any work starts. An AI lead on your team is billed monthly, by the number of days a week.',
  },
  {
    question: 'Who does the work?',
    answer: 'A small team of senior engineers. Dejan leads every project and stays your point of contact.',
  },
  {
    question: 'Will it work with our tools?',
    answer: 'Most likely. We work in your cloud and your repositories, and we choose models that fit your rules and your budget.',
  },
  {
    question: 'Do our code and data stay private?',
    answer: 'Yes. The agents run in your environment, under your own accounts.',
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="faq">
      <h2 className="faq-title">Questions we often get</h2>
      <dl className="faq-list">
        {frequentlyAskedQuestions.map(({ question, answer }) => (
          <div className="faq-item" key={question}>
            <dt className="faq-question">{question}</dt>
            <dd className="muted-body">{answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
