import { STATUS_LABEL, featuredProjects } from '../data/portfolio.js'
import { toHref } from '../routing.js'
import { DIAGRAMS } from '../components/diagrams/Diagrams.jsx'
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
        <ul className="chips chips--head" aria-label="Built with">
          {p.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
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

      <dl className="stats">
        {p.facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>

      {(Diagram || p.mediaGallery?.length > 0) && (
        <div className="case__hero-figure">
          {Diagram && (
            <figure className="case__figure">
              <Diagram />
              {cs.diagramCaption && <figcaption>{cs.diagramCaption}</figcaption>}
            </figure>
          )}
          {!Diagram && <ProjectMedia project={p} />}
          {p.architecture && (
            <a className="arch-cta" href={toHref(archHref)} onClick={go(archHref)}>
              <span>
                <span className="arch-cta__kicker">Interactive</span>
                <span className="arch-cta__title">Full architecture explorer</span>
                <span className="arch-cta__text">Every block of the datapath, plus a lane-packing demo.</span>
              </span>
              <span className="arch-cta__arrow" aria-hidden="true">
                →
              </span>
            </a>
          )}
        </div>
      )}

      <div className="case__content">
        <div className="case__pair">
          <Section id="inspiration" title="Inspiration">
            <p className="case__p case__p--big">{cs.inspiration}</p>
          </Section>
          <Section id="how" title="How it works">
            <p className="case__p">{cs.how}</p>
          </Section>
        </div>

        {p.mediaGallery?.length > 0 && Diagram && (
          <div className="case__figure">
            <ProjectMedia project={p} />
          </div>
        )}

        <Section id="decisions" title="Key decisions">
          <dl className="decisions">
            {cs.decisions.map((d) => (
              <div className="decision" key={d.title}>
                <dt>{d.title}</dt>
                <dd>{d.body}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="status" title="Where it stands">
          <p className="case__p">
            <strong className="case__state">{STATUS_LABEL[p.status]}.</strong> {cs.now}
            {p.awards?.length > 0 && <> {p.awards.join(' · ')}.</>}
          </p>
          {cs.next.length > 0 && (
            <ol className="steps" aria-label="Next">
              {cs.next.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          )}
        </Section>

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
            <span className="case__pager-title">Additional projects</span>
          </a>
        )}
      </nav>
    </article>
  )
}
