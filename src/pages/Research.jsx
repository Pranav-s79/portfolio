import { AnswersVisual, DownscalingVisual } from '../components/diagrams/Visuals.jsx'
import { research } from '../data/portfolio.js'

const VISUALS = { 'live-lab': <DownscalingVisual />, algoverse: <AnswersVisual /> }

export default function Research() {
  return (
    <div className="page page--wide">
      <header className="page-head">
        <h1 className="page__title">Research</h1>
      </header>

      {research.map((r) => (
        <article className="study" key={r.slug}>
          <div className="study__top">
            <div className="panel study__visual">{VISUALS[r.slug]}</div>
            <div>
              <p className="meta">
                {r.current && <span className="now-dot" aria-hidden="true" />}
                {r.period}
              </p>
              <h2 className="study__title">{r.title}</h2>
              <p className="study__role">
                {r.role}, {r.org}
              </p>
              <p className="study__about">{r.about}</p>
              {r.paper && (
                <a className="study__paper" href={r.paper.link} target="_blank" rel="noopener noreferrer">
                  <span>{r.paper.title}</span>
                  <small>{r.paper.venue} ↗</small>
                </a>
              )}
            </div>
          </div>
          <dl className="stats" aria-label="Results">
            {r.metrics.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  )
}
