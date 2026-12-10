import React from 'react'

export const AboutMe = (): React.ReactElement => {
  return (
    <section id="about" className="rail">
      <h2 className="section-title">About me</h2>

      <div className="about">
        <div className="body">
          <p className="lead">
            My career started with a system engineer role in 2008. Over the years I have built up deep fullstack engineering
            experience across Python, TypeScript and cloud platforms, while always being close to the business and the customer.
            That gives me hands-on breadth, client-facing skills and enables me to quickly get up to speed with any kind of
            challenge.
          </p>
          <p>
            As a Dutch citizen and fluent speaker of English, Dutch and Serbian, I have worked extensively with{' '}
            <span className="flag">Dutch 🇳🇱</span>, <span className="flag">American 🇺🇸</span> and{' '}
            <span className="flag">British 🇬🇧</span> customers.
          </p>
          <p>
            I design and ship LLM-based applications, evals infrastructure, and realtime AI services. It has started with Amelia,
            a first classifier-based implementation of agentic workflow up to Delphyr, where we are building a custom LLM harness
            and the integrations with third parties.
          </p>
          <p>
            You can browse some of my experiments on{' '}
            <a href="https://github.com/dexpetkovic" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            , including{' '}
            <a href="https://github.com/dexpetkovic/brAIn" target="_blank" rel="noopener noreferrer">
              agentic usage with MCP servers
            </a>
            .
          </p>
          <p>
            I love to spend my free time with family, to explore emerging technologies and take care of my health via balanced
            diet and strength training. I became fluent in Dutch a long time ago, and I love to keep it brushed up by using it
            daily at work.
          </p>
          <p>
            And as a Dutchman, I take my kids to school in our Urban Arrow <em>bakfiets</em> (cargobike). So fun and{' '}
            <em>gezellig</em> 🎉 (joyful in Dutch)
          </p>
        </div>
      </div>
    </section>
  )
}
