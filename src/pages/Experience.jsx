import { experience } from '../data/portfolio.js'

// Leadership first: Rev Silicon is the entry to notice.
const GROUPS = [
  { id: 'leadership', label: 'Leadership', items: experience.filter((e) => e.category === 'leadership') },
  { id: 'professional', label: 'Professional', items: experience.filter((e) => e.category === 'professional') },
]

function Now({ show }) {
  return show ? <span className="tl__now">Current</span> : null
}

// One role at one org.
function Role({ item }) {
  return (
    <article className="xp">
      <div className="xp__head">
        <h3 className="xp__title">{item.role}</h3>
        <Now show={item.current} />
      </div>
      <p className="xp__org">
        {item.org}
        {item.client && <span className="tl__client"> · {item.client}</span>}
      </p>
      <p className="xp__meta">{[item.when, item.where].filter(Boolean).join(' · ')}</p>
      {item.summary && <p className="xp__summary">{item.summary}</p>}
    </article>
  )
}

// Several roles at one org, grouped like a LinkedIn entry.
function Org({ item }) {
  return (
    <article className={item.highlight ? 'xp xp--highlight' : 'xp'}>
      <div className="xp__head">
        <h3 className="xp__title">{item.org}</h3>
        <Now show={item.current} />
      </div>
      {item.where && <p className="xp__meta">{item.where}</p>}
      <ol className="xp__positions">
        {item.positions.map((pos) => (
          <li key={pos.title}>
            <p className="xp__pos-title">{pos.title}</p>
            <p className="xp__meta">{pos.when}</p>
            {pos.summary && <p className="xp__summary">{pos.summary}</p>}
            {pos.note && <p className="xp__note">{pos.note}</p>}
          </li>
        ))}
      </ol>
    </article>
  )
}

export default function Experience() {
  return (
    <div className="page page--wide">
      <header className="page-head">
        <h1 className="page__title">Experience</h1>
      </header>

      <div className="xp-cols">
        {GROUPS.map((group) => (
          <section className="xp-col" key={group.id} aria-labelledby={`exp-${group.id}`}>
            <div className="tl-group__head">
              <h2 id={`exp-${group.id}`}>{group.label}</h2>
              <span>{String(group.items.length).padStart(2, '0')}</span>
            </div>
            <div className="xp-list">
              {group.items.map((item) =>
                item.positions ? <Org key={item.id} item={item} /> : <Role key={item.id} item={item} />,
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
