import React from 'react'

import { ExperienceItem } from '@/components/experience-item'

type ExpEntry = {
  from?: string
  to?: string
  role: string
  company: string
  companyHref?: string
  via?: string
  summary: string
  highlights: string[]
  stack?: string[]
}

const experiences: ExpEntry[] = [
  {
    from: '2025-07-01',
    role: 'Lead AI Engineer',
    company: 'Delphyr B.V.',
    companyHref: 'https://delphyr.ai',
    summary:
      'Founding engineer of an AI platform for clinical workflows in hospitals and GP practices. I architected and built the infrastructure, backend, frontend and AI layer, and took the platform from zero to production and daily use by clinicians.',
    highlights: [
      'Led an AI engineer and a data scientist from the start, then also a frontend engineer and a solution architect for four months',
      'Won the first paying customer, a Dutch mental health provider, by delivering the EHR integration. I now lead EHR integrations across four vendors',
      'Secured clinical data to pass security review: KEK/DEK envelope encryption, iterative pentest hardening, PHI-safe tracing and an automated UDI-PI release process',
      'Made model quality measurable: releases are gated on eval regressions, and I cut the eval suite runtime from 55 to 25 minutes. LangWatch observability shows where the chat harness needs work',
      'Evaluated and migrated embeddings from Azure to Nebius and inference to Nebius and Baseten, with visibility into token spend',
      'Built the platform on top of Kubernetes with ArgoCD GitOps and GitHub CI with fully automated tag-driven releases, and I lead incident command and postmortems',
      'With the product platform in place, the focus is on the AI layer. This consists of prompt design for various workflows, guardrails, evals, integrations and the observability that keeps model behavior measurable in production',
      'AI-native engineering is the core of my workflow, with several coding agents in parallel, each running on a plan from Linear and reviewed by a second model',
    ],
    stack: [
      'Python',
      'FastAPI',
      'Pydantic AI',
      'PostgreSQL',
      'Next.js',
      'TypeScript',
      'Tailwind',
      'Auth0',
      'Pinecone',
      'LangWatch',
      'LangGraph',
      'Sentry',
      'Grafana',
      'Docker',
      'Kubernetes',
      'ArgoCD',
      'Nebius',
      'Azure',
    ],
  },
  {
    from: '2021-12-01',
    to: '2025-07-01',
    role: 'Lead Software Engineer',
    company: 'Hurricane Studio',
    summary: 'Hurricane Studio offered startups a partnership to build the product from the ground up.',
    highlights: [
      'The mission was to co-create the product, which involved significant product engineering and design thinking',
      'Part of the leadership team that steered client projects towards a successful completion',
    ],
  },
  {
    from: '2024-09-01',
    to: '2025-07-01',
    role: 'Expert Software Engineer',
    company: 'UK gifting platform',
    via: 'Hurricane Studio',
    summary: 'Development of a greenfield project with a new tech stack, from scratch.',
    highlights: [
      'Event-driven architecture was used to capture gift card events and process them in real-time',
      'Contributed across the stack, collaborating closely with a cross-functional team of three engineers, a designer, and a product owner',
      'Management of App Store and Play Store releases',
    ],
    stack: ['Next.js', 'TailwindCSS', 'Clerk', 'Sentry', 'NestJS', 'PostgreSQL', 'Docker', 'AWS'],
  },
  {
    from: '2023-11-01',
    to: '2024-09-01',
    role: 'Lead Fullstack Software Engineer',
    company: 'Grndhouse',
    via: 'Hurricane Studio',
    companyHref: 'https://grndhouse.com',
    summary:
      'Team lead managing a team of 5 backend and frontend developers on grndhouse.com, a platform for on-demand strength training.',
    highlights: [
      'Led the development of the initial MVP after a successful funding round',
      'Met stakeholders regularly to plan the video streaming, payment processing, and user management features',
      'Designed and built features with React Native, Node.js, and AWS',
      'Mentored junior developers and cleared blockers for the team',
    ],
    stack: ['React Native', 'Node.js', 'AWS', 'Expo', 'Sentry', 'RevenueCat', 'Mixpanel'],
  },
  {
    from: '2021-12-01',
    to: '2023-11-01',
    role: 'Fullstack Software Engineer',
    company: 'Fertifa',
    via: 'Hurricane Studio',
    companyHref: 'https://fertifa.com',
    summary:
      'Progressed from individual contributor to team lead, managing a team of 5 backend and frontend developers on fertifa.com, a reproductive healthcare provider.',
    highlights: [
      'Defined and developed features in collaboration with the product owner and stakeholders',
      'Built features in React Native, Node.js, and AWS',
    ],
    stack: ['React Native', 'Node.js', 'AWS', 'Strapi', 'Sentry', 'Google Analytics', 'Meta Pixel', 'Drip', 'Amplitude'],
  },
  {
    from: '2018-06-01',
    to: '2021-12-01',
    role: 'Senior Software Engineer',
    company: 'KPN Technium B.V.',
    summary:
      'Senior engineer in the team developing an ETL automation framework and platform in Azure, based on the Hadoop &amp; Kafka ecosystem, automated by Terraform.',
    highlights: [
      'Rendering framework built with Python, Flask and SQLAlchemy',
      'Led story mapping for migration of on-premise data platform services to Azure',
      'Development of a distributed event-sourcing application for real-time analysis of the KPN customer journey, where multiple touch points are combined, analysed and visualised',
      'Scala stack with Akka / Alpakka used to build microservices and Flink applications',
      'DevOps methodology with fully automated CI/CD, monitoring and alerting',
    ],
  },
  {
    from: '2017-02-01',
    to: '2018-05-01',
    role: 'Software Engineer, Cognitive Implementation',
    company: 'IPsoft B.V.',
    summary:
      'As technical lead of a 3-member agile team I was responsible for development of human-machine interaction on the artificial intelligence framework <a href="https://amelia.ai/" target="_blank" rel="noopener noreferrer">Amelia</a>.',
    highlights: [
      'Mostly hands-on development, code reviewing, mentoring and Scrum rituals',
      'Development mostly in Groovy / Python and in Java',
      'Data analysis with Pandas and Jupyter, visualisation with d3.js, and making new feature (or refactoring) decisions from the insights',
    ],
    stack: ['Kafka', 'Camel', 'Mule', 'Elasticsearch', 'Spring', 'Grails', 'Docker'],
  },
  {
    from: '2012-06-01',
    to: '2017-01-01',
    role: 'Senior System Engineer',
    company: 'Liberty Global B.V.',
    summary:
      "Member of the streaming media team that integrated the components of Liberty Global's OTT streaming platform. I reviewed and signed off the deliverables of external vendor and partner teams, and guided them through the company's architecture standards.",
    highlights: [
      'Enabled the EPAM delivery team on the web platform behind Ziggo GO (NL) and Virgin Media TV (UK). I ran the AWS and Adobe AEM environments, automated deployments and infrastructure as code, and handled certificates, network access and new brand launches',
      "Found a gap at handover: the network architecture's CDN design covered video streaming but had no HTTP(S) content delivery. I stepped in, defined the technical requirements with the CDN vendor, validated each delivery and held the vendor to the agreed scope until the feature went live",
      'Built microservices in Python, and analysed streaming quality and usage data with Pandas, Jupyter, Conviva and Omniture to find and prioritise platform issues',
      'Troubleshot production across the web, backend, streaming and network layers, using Wireshark for network traces',
    ],
  },
]

export const Experiences = (): React.ReactElement => {
  return (
    <section id="experience" className="rail">
      <h2 className="section-title">Experience</h2>

      <div className="exp-list">
        {experiences.map((e) => (
          <ExperienceItem
            key={`${e.company}-${e.from ?? 'now'}`}
            role={e.role}
            company={e.company}
            companyHref={e.companyHref}
            via={e.via}
            summary={e.summary}
            highlights={e.highlights}
            stack={e.stack}
            from={e.from ? new Date(e.from) : undefined}
            to={e.to ? new Date(e.to) : undefined}
          />
        ))}
      </div>
    </section>
  )
}
