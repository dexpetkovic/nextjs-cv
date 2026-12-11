import React from 'react'

type SkillItem = { label: string; primary?: boolean }

const aiAndLlmSystems: SkillItem[] = [
  { label: 'Agentic AI and multi-agent workflows', primary: true },
  { label: 'RAG', primary: true },
  { label: 'MCP servers and tool use', primary: true },
  { label: 'Evals (pydantic-evals, LLM-as-judge)' },
  { label: 'Guardrails' },
  { label: 'Prompt design and grounding' },
  { label: 'LangGraph' },
  { label: 'Pydantic AI' },
  { label: 'LangChain' },
  { label: 'LangWatch' },
  { label: 'OpenAI-compatible APIs (Azure, Nebius)' },
  { label: 'Anthropic API' },
  { label: 'Google Gemini' },
  { label: 'vLLM serving' },
  { label: 'PHI de-identification (Deduce)' },
]

const engineering: SkillItem[] = [
  { label: 'Python', primary: true },
  { label: 'FastAPI', primary: true },
  { label: 'Pydantic', primary: true },
  { label: 'SQLAlchemy / Alembic' },
  { label: 'pandas' },
  { label: 'TypeScript' },
  { label: 'Node.js / NestJS' },
  { label: 'React' },
  { label: 'Next.js' },
  { label: 'React Native' },
  { label: 'PostgreSQL' },
  { label: 'Kafka' },
  { label: 'Spark / Databricks' },
  { label: 'Playwright' },
  { label: 'Scala' },
  { label: 'Java' },
]

const cloudAndPlatform: SkillItem[] = [
  { label: 'Linux', primary: true },
  { label: 'AWS', primary: true },
  { label: 'Azure', primary: true },
  { label: 'Vercel' },
  { label: 'Supabase' },
  { label: 'Kubernetes' },
  { label: 'Docker' },
  { label: 'ArgoCD' },
  { label: 'Infrastructure as code (Terraform)' },
  { label: 'GitHub Actions' },
  { label: 'OpenTelemetry' },
  { label: 'Prometheus / Grafana' },
  { label: 'Sentry' },
]

const leadership: SkillItem[] = [
  { label: 'Architecture decisions', primary: true },
  { label: 'Technical review and vendor governance', primary: true },
  { label: 'Leading engineers and vendor teams', primary: true },
  { label: 'Customer integration and delivery' },
  { label: 'Incident command' },
]

const spokenLanguages: SkillItem[] = [
  { label: 'English · Fluent' },
  { label: 'Dutch · Fluent (NT2)' },
  { label: 'Serbian · Fluent' },
  { label: 'German · Intermediate' },
]

const Group = ({ title, items }: { title: string; items: SkillItem[] }) => (
  <div className="skill-group">
    <h4>{title}</h4>
    <div className="skill-tags">
      {items.map((it) => (
        <span key={it.label} className={`tag${it.primary ? ' primary' : ''}`}>
          {it.label}
        </span>
      ))}
    </div>
  </div>
)

export const Skills = (): React.ReactElement => {
  return (
    <section id="skills" className="rail">
      <h2 className="section-title">Skills</h2>

      <div>
        <Group title="AI and LLM Systems" items={aiAndLlmSystems} />
        <Group title="Engineering" items={engineering} />
        <Group title="Cloud and Platform" items={cloudAndPlatform} />
        <Group title="Leadership" items={leadership} />
        <Group title="Spoken Languages" items={spokenLanguages} />
      </div>
    </section>
  )
}
