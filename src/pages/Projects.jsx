import { useEffect, useRef, useState } from 'react'
import { additionalProjects, featuredProjects } from '../data/portfolio.js'
import { toHref } from '../routing.js'
import ProjectModal from '../components/projects/ProjectModal.jsx'
import StatusMark from '../components/projects/StatusMark.jsx'
import { DatapathGlyph, HapticGlyph, LoggerGlyph, NexusGlyph } from '../components/diagrams/Diagrams.jsx'
import { IconExternal, IconGitHub } from '../components/icons.jsx'

const VISUALS = {
  'riscv-processor': <DatapathGlyph />,
  nexus: <NexusGlyph />,
  crosslayer: (
    <pre className="term term--card" aria-hidden="true">
      <span className="term__dim">$ crosslayer suite reference</span>
      {'\n'}  MET  baseline     PASS
      {'\n'}  MET  silent_drop  FAIL
      {'\n'}  MET  reorder      FAIL
      {'\n'}<span className="term__ok">result    PASSED</span>
    </pre>
  ),
  regdrift: (
    <pre className="term term--card" aria-hidden="true">
      <span className="term__dim">$ regdrift check v1.svd v2.svd</span>
      {'\n'}<span className="term__bad">BREAKING (4)</span>
      {'\n'}  RD001  STATUS moved 0x8 → 0xC
      {'\n'}  RD005  CTRL.EN renamed
      {'\n'}<span className="term__dim">exit 1</span>
    </pre>
  ),
  'haptic-portal': <HapticGlyph />,
  'mcu-datalogger': <LoggerGlyph />,
}

function useLink(navigate) {
  return (to) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    navigate(to)
  }
}

// One card shape for every featured project: picture, title, one line, tools.
function Card({ project: p, onLink }) {
  const href = `/projects/${p.slug}`
  return (
    <article className="pcard">
      <div className="pcard__visual">{VISUALS[p.slug]}</div>
      <div className="pcard__body">
        <p className="pcard__meta">
          <StatusMark status={p.status} withLabel />
          <span className="pcard__when">{p.when}</span>
        </p>
        <h3 className="pcard__title">
          <a href={toHref(href)} onClick={onLink(href)} className="stretch">
            {p.title}
          </a>
        </h3>
        <p className="pcard__one">{p.oneLine}</p>
        <ul className="chips" aria-label="Built with">
          {p.stack.slice(0, 3).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <span className="pcard__arrow" aria-hidden="true">
          →
        </span>
      </div>
    </article>
  )
}

export default function Projects({ navigate }) {
  const onLink = useLink(navigate)
  const [showMore, setShowMore] = useState(() => window.location.hash === '#additional')
  const [openSlug, setOpenSlug] = useState(null)
  const moreHeading = useRef(null)
  const justOpened = useRef(false)

  const open = additionalProjects.find((p) => p.slug === openSlug) || null
  const openIndex = open ? additionalProjects.indexOf(open) : -1
  const step = (d) => {
    const next = additionalProjects[openIndex + d]
    if (next) setOpenSlug(next.slug)
  }

  const toggleMore = () => {
    const next = !showMore
    setShowMore(next)
    justOpened.current = next
    // keep the state in the URL so the expanded list survives a refresh
    window.history.replaceState(window.history.state, '', next ? '#additional' : window.location.pathname)
  }

  // arriving at /projects#additional (e.g. from a case study's "More" link)
  useEffect(() => {
    if (window.location.hash === '#additional') moreHeading.current?.scrollIntoView({ block: 'start' })
  }, [])

  useEffect(() => {
    if (showMore && justOpened.current) {
      justOpened.current = false
      moreHeading.current?.focus({ preventScroll: true })
      moreHeading.current?.scrollIntoView({ block: 'start' })
    }
  }, [showMore])

  return (
    <div className="page page--wide">
      <header className="page-head">
        <h1 className="page__title">Projects</h1>
      </header>

      <section className="featured" aria-labelledby="featured-title">
        <h2 className="sr-only" id="featured-title">
          Featured
        </h2>

        <div className="pgrid">
          {featuredProjects.map((p) => (
            <Card key={p.slug} project={p} onLink={onLink} />
          ))}
          <div className="pcard pcard--soon">
            <p className="pcard__soon-title">More projects incoming</p>
          </div>
        </div>

        <div className="featured__more">
          <button
            type="button"
            className="more-btn"
            aria-expanded={showMore}
            aria-controls="additional"
            onClick={toggleMore}
          >
            {showMore ? 'Hide additional projects' : 'Additional projects'}
            <span className="more-btn__arrow" aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </section>

      <section className="additional" id="additional" hidden={!showMore} aria-labelledby="additional-title">
        <h2 className="section-title" id="additional-title" tabIndex={-1} ref={moreHeading}>
          Additional projects
        </h2>
        <ul className="plist">
          {additionalProjects.map((p) => (
            <li className="plist__row" key={p.slug}>
              <span className="plist__when">{p.when}</span>
              <div className="plist__main">
                <h3 className="plist__title">
                  <button type="button" className="stretch" aria-haspopup="dialog" onClick={() => setOpenSlug(p.slug)}>
                    {p.title}
                  </button>
                </h3>
                <p className="plist__one">{p.oneLine}</p>
              </div>
              <span className="plist__links">
                {p.status === 'in-progress' && <StatusMark status={p.status} withLabel />}
                {p.repo && (
                  <a
                    className="icon-btn"
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.title} source on GitHub`}
                  >
                    <IconGitHub size={16} />
                  </a>
                )}
                {p.demo && (
                  <a className="icon-btn" href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} website`}>
                    <IconExternal size={15} />
                  </a>
                )}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {open && (
        <ProjectModal
          project={open}
          onClose={() => setOpenSlug(null)}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
          hasPrev={openIndex > 0}
          hasNext={openIndex >= 0 && openIndex < additionalProjects.length - 1}
        />
      )}
    </div>
  )
}
