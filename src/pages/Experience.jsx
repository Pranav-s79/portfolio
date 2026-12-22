import { experience } from '../data/portfolio.js'

// Leadership first: Rev Silicon is the entry to notice.
const GROUPS = [
  { id: 'leadership', label: 'Leadership' },
  { id: 'professional', label: 'Professional' },
]

// One entry per org. An org with several positions lists them side by side.
function Entry({ item }) {
  return (
    <article className="job">
      <header>
        <h3>{item.role || item.org}</h3>
        <p className="meta">
          {item.current && <span className="now-dot" aria-hidden="true" />}
          {item.when || item.positions[0].when}
        </p>
      </header>
      {item.role && <p className="job__org">{[item.org, item.client].filter(Boolean).join(' · ')}</p>}
      {item.summary && <p className="job__text">{item.summary}</p>}
      {item.positions && (
        <ul className="job__positions">
          {item.positions.map((pos) => (
            <li key={pos.title}>
              <p className="job__org">{pos.title}</p>
              <p className="job__text">{pos.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}

export default function Experience() {
  return (
    <div className="page page--wide">
      <header className="page-head">
        <h1 className="page__title">Experience</h1>
      </header>

      {GROUPS.map((group) => (
        <section className="jobs" key={group.id} aria-labelledby={`exp-${group.id}`}>
          <h2 id={`exp-${group.id}`}>{group.label}</h2>
          <div>
            {experience
              .filter((e) => e.category === group.id)
              .map((item) => (
                <Entry key={item.id} item={item} />
              ))}
          </div>
        </section>
      ))}
    </div>
  )
}
