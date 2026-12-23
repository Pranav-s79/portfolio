import { featuredProjects } from '../data/portfolio.js'
import { toHref } from '../routing.js'
import { DIAGRAMS } from '../components/diagrams/Diagrams.jsx'
import NexusDemo from '../components/projects/NexusDemo.jsx'
import ProjectMedia from '../components/projects/ProjectMedia.jsx'
import StatusMark from '../components/projects/StatusMark.jsx'
import { IconExternal, IconGitHub } from '../components/icons.jsx'

// Recruiter-first case study: the numbers and one picture up top, then a
// few short lines. Real tool output, where a project has it, is folded away.

function Section({ id, title, children }) {
  return (
    <section className="case__section" id={id} aria-labelledby={`${id}-h`}>
      <h2 className="case__h2" id={`${id}-h`}>
        {title}
      </h2>
      {children}
    </section>
  )
}

function lineClass(line) {
  if (/\bFAIL\b|BREAKING/.test(line) && !/expect FAIL/.test(line)) return 'term__line term__bad'
  if (/PASS|MET|PASSED/.test(line)) return 'term__line term__ok'
  return 'term__line'
}

export default function ProjectDetail({ project: p, navigate }) {
  const cs = p.caseStudy
  const Diagram = p.diagram ? DIAGRAMS[p.diagram] : null
  const i = featuredProjects.indexOf(p)
  const prev = featuredProjects[i - 1]
  const next = featuredProjects[i + 1]
  const archHref = `/projects/${p.slug}/architecture`

  const go = (to) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    navigate(to)
  }

  const isNexus = p.slug === 'nexus'
  const question = (
    <Section id="question" title="Research question">
      <p className="case__question">{cs.question}</p>
    </Section>
  )
  const how = (
    <Section id="how" title={isNexus ? 'What it does' : 'How it works'}>
      <p className="case__p">{cs.how}</p>
    </Section>
  )
  const nextSteps = cs.next.length > 0 && (
    <Section id="next" title="Next">
      <ul className="case__next">
        {cs.next.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </Section>
  )
  const stats = (
    <dl className={p.facts.length === 4 ? 'stats stats--four' : 'stats'}>
      {p.facts.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  )
  const figure = (Diagram || p.mediaGallery?.length > 0) && (
    <div className="case__hero-figure">
      {Diagram && (
        <figure className="case__figure">
          <Diagram />
          {cs.diagramCaption && <figcaption>{cs.diagramCaption}</figcaption>}
        </figure>
      )}
      {!Diagram && <ProjectMedia project={p} />}
      {p.architecture && (
        <a className="textlink" href={toHref(archHref)} onClick={go(archHref)}>
          See the full architecture →
        </a>
      )}
    </div>
  )

  return (
    <article className="page case">
      <a className="case__back" href={toHref('/projects')} onClick={go('/projects')}>
        ← Projects
      </a>

      <header className="case__head">
        <p className="case__meta">
          <StatusMark status={p.status} withLabel />
          <span className="case__meta-sep" aria-hidden="true" />
          <span>{p.when}</span>
          {p.role && (
            <>
              <span className="case__meta-sep" aria-hidden="true" />
              <span>{p.role}</span>
            </>
          )}
        </p>
        <h1 className="case__title">{p.title}</h1>
        <p className="case__lead">{p.oneLine}</p>
        {(p.repo || p.demo) && (
          <p className="case__links">
            {p.repo && (
              <a className="btn btn--primary" href={p.repo} target="_blank" rel="noopener noreferrer">
                <IconGitHub size={16} /> Source on GitHub
              </a>
            )}
            {p.demo && (
              <a className="btn" href={p.demo} target="_blank" rel="noopener noreferrer">
                <IconExternal size={15} /> {p.demoLabel}
              </a>
            )}
          </p>
        )}
      </header>

      {isNexus ? (
        <>
          <div className="case__ask">
            {how}
            {question}
          </div>
          {stats}
          <div className="case__ask">
            <Section id="learned" title="What I learned">
              <ul className="learned">
                {cs.learned.map(([lead, detail]) => (
                  <li key={lead}>
                    <strong>{lead}</strong> {detail}
                  </li>
                ))}
              </ul>
            </Section>
            {nextSteps}
          </div>
          {figure}
          <NexusDemo />
        </>
      ) : (
        <>
          {stats}
          <div className="case__ask">
            {question}
            {how}
          </div>
          {figure}
        </>
      )}

      <div className="case__content">
        {p.mediaGallery?.length > 0 && Diagram && (
          <div className="case__figure">
            <ProjectMedia project={p} />
          </div>
        )}

        {!isNexus && (
          <div className="case__pair">
            <Section id="status" title="Current">
              <p className="case__p">
                {cs.now}
                {p.awards?.length > 0 && <> Won {p.awards.join(' and ')}.</>}
              </p>
            </Section>
            {nextSteps}
          </div>
        )}

        {cs.evidence?.output && (
          <details className="evidence">
            <summary>
              <span>Real output</span>
            </summary>
            <div className="evidence__body">
              <figure className="case__figure">
                <pre className="term" tabIndex={0} aria-label={`Output: ${cs.evidence.output.label}`}>
                  {cs.evidence.output.lines.map((line, n) => (
                    <span key={n} className={lineClass(line)}>
                      {line || ' '}
                    </span>
                  ))}
                </pre>
                <figcaption>{cs.evidence.output.label}</figcaption>
              </figure>
            </div>
          </details>
        )}
      </div>

      <nav className="case__pager" aria-label="More projects">
        {prev ? (
          <a href={toHref(`/projects/${prev.slug}`)} onClick={go(`/projects/${prev.slug}`)}>
            <span className="case__pager-dir">← Previous</span>
            <span className="case__pager-title">{prev.title}</span>
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a className="case__pager-next" href={toHref(`/projects/${next.slug}`)} onClick={go(`/projects/${next.slug}`)}>
            <span className="case__pager-dir">Next →</span>
            <span className="case__pager-title">{next.title}</span>
          </a>
        ) : (
          <a className="case__pager-next" href={toHref('/projects#additional')} onClick={go('/projects#additional')}>
            <span className="case__pager-dir">More →</span>
            <span className="case__pager-title">More projects</span>
          </a>
        )}
      </nav>
    </article>
  )
}
