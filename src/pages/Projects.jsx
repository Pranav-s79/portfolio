import { useState } from 'react'
import { additionalProjects, featuredProjects } from '../data/portfolio.js'
import { toHref } from '../routing.js'
import ProjectModal from '../components/projects/ProjectModal.jsx'
import StatusMark from '../components/projects/StatusMark.jsx'
import { DatapathGlyph, LoggerGlyph, ThreadsGlyph } from '../components/diagrams/Diagrams.jsx'

const VISUALS = {
  nexus: <ThreadsGlyph />,
  'riscv-processor': <DatapathGlyph />,
  crosslayer: (
    <pre className="term term--card">
      <span className="term__dim">$ crosslayer suite</span>
      {'\n'}baseline     PASS
      {'\n'}silent_drop  FAIL
      {'\n'}reorder      FAIL
      {'\n'}<span className="term__bad">all as expected</span>
    </pre>
  ),
  regdrift: (
    <pre className="term term--card">
      <span className="term__dim">$ regdrift check v1 v2</span>
      {'\n'}<span className="term__bad">BREAKING</span>
      {'\n'}STATUS   0x8 → 0xC
      {'\n'}CTRL.EN  renamed
    </pre>
  ),
  'mcu-datalogger': <LoggerGlyph />,
}

// A real photo when the project has one, otherwise its drawing.
function Visual({ project: p }) {
  const photo = p.mediaGallery?.[0]
  if (!photo) {
    return (
      <div className="panel" aria-hidden="true">
        {VISUALS[p.slug]}
      </div>
    )
  }
  return (
    <div className="panel panel--photo">
      <img src={import.meta.env.BASE_URL + photo.src} alt="" width={photo.w} height={photo.h} loading="lazy" decoding="async" />
    </div>
  )
}

export default function Projects({ navigate }) {
  const [openSlug, setOpenSlug] = useState(null)
  const openIndex = additionalProjects.findIndex((p) => p.slug === openSlug)
  const step = (d) => setOpenSlug(additionalProjects[openIndex + d]?.slug ?? openSlug)
  const link = (path) => ({
    href: toHref(path),
    onClick: (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
      e.preventDefault()
      navigate(path)
    },
  })

  return (
    <div className="page page--wide">
      <header className="page-head">
        <h1 className="page__title">Projects</h1>
      </header>

      {featuredProjects.map((p) => (
        <article className="proj" key={p.slug}>
          <Visual project={p} />
          <div>
            <h2 className="proj__title">
              <a className="stretch" {...link(`/projects/${p.slug}`)}>
                {p.title}
              </a>
            </h2>
            <p className="proj__one">{p.tagline}</p>
            <p className="meta proj__meta">
              <StatusMark status={p.status} withLabel />
              {p.when}
            </p>
          </div>
          <p className="proj__fact">
            <strong>{p.facts[0].value}</strong>
            {p.facts[0].label}
          </p>
        </article>
      ))}

      <section className="group" aria-labelledby="additional">
        <h2 className="section-title" id="additional">
          More projects
        </h2>
        <div className="tiles">
          {additionalProjects.map((p) => (
            <article className="tile" key={p.slug}>
              <h3>
                <button type="button" className="stretch" aria-haspopup="dialog" onClick={() => setOpenSlug(p.slug)}>
                  {p.title}
                </button>
              </h3>
              <p>{p.tagline}</p>
              {p.result && (
                <p className="meta">
                  <strong>{p.result.value}</strong> {p.result.label}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      {openIndex >= 0 && (
        <ProjectModal
          project={additionalProjects[openIndex]}
          onClose={() => setOpenSlug(null)}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
          hasPrev={openIndex > 0}
          hasNext={openIndex < additionalProjects.length - 1}
        />
      )}
    </div>
  )
}
