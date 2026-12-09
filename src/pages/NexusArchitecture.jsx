import { useId, useRef, useState } from 'react'
import { toHref } from '../routing.js'
import StatusMark from '../components/projects/StatusMark.jsx'
import {
  STAGES,
  blocks,
  defaultLanes,
  edgeLabels,
  edges,
  laneModes,
  laneOps,
  nexusSpecs,
  nodes,
  zones,
} from '../data/nexusArchitecture.js'

const STAGE_LABEL = Object.fromEntries(STAGES.map((s) => [s.id, s.label]))
const ARITH = ['ADD', 'SUB', 'SLT', 'SLTU']

// ---------------------------------------------------------------- datapath
function Datapath({ selected, onSelect }) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, '')
  const marker = (kind) => `url(#nx${raw}-${kind})`
  return (
    <div className="dg-scroll nx-scroll" tabIndex={-1}>
      <svg className="nx-svg" viewBox="0 0 1280 590" role="group" aria-label="NEXUS V1 datapath. Select a block to inspect it.">
        <defs>
          {['data', 'control', 'state'].map((k) => (
            <marker
              key={k}
              id={`nx${raw}-${k}`}
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path className={`nx-arrow nx-arrow--${k}`} d="M0 0.6 L7.4 4 L0 7.4 Z" />
            </marker>
          ))}
        </defs>

        {zones.map((z) => (
          <g key={z.label}>
            <rect className="nx-zone" x={z.x} y={117} width={z.w} height={401} rx="8" />
            <text className="nx-zone__label" x={z.x + 12} y={137}>
              {z.label.toUpperCase()}
            </text>
          </g>
        ))}

        {edges.map(([d, kind, both], i) => (
          <path
            key={i}
            className={`nx-edge nx-edge--${kind}`}
            d={d}
            markerEnd={marker(kind)}
            markerStart={both ? marker(kind) : undefined}
          />
        ))}
        {edgeLabels.map(([x, y, t, kind, anchor]) => (
          <text key={t} className={`nx-edge-label nx-edge-label--${kind}`} x={x} y={y} textAnchor={anchor}>
            {t}
          </text>
        ))}

        {nodes.map(([id, x, y, w, h, title, subs]) => {
          const isSel = selected === id
          const start = y + h / 2 - subs.length * 6
          return (
            <g
              key={`${id}-${x}-${y}`}
              className={isSel ? 'nx-node is-selected' : 'nx-node'}
              tabIndex={0}
              role="button"
              aria-pressed={isSel}
              aria-label={`${title}: inspect`}
              onClick={() => onSelect(id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelect(id)
                }
              }}
            >
              <rect x={x} y={y} width={w} height={h} rx="5" />
              <text className="nx-node__title" x={x + w / 2} y={start + 4} textAnchor="middle">
                {title}
              </text>
              {subs.map((s, i) => (
                <text key={s} className="nx-node__sub" x={x + w / 2} y={start + 18 + i * 13} textAnchor="middle">
                  {s}
                </text>
              ))}
            </g>
          )
        })}
      </svg>
    </div>
  )
}

function BlockDetail({ id }) {
  const b = blocks[id]
  return (
    <div className="nx-detail" aria-live="polite">
      <p className="nx-detail__kicker">{STAGE_LABEL[b.stage]}</p>
      <h3 className="nx-detail__title">{b.name}</h3>
      <p className="nx-detail__desc">{b.desc}</p>
      <dl className="nx-detail__grid">
        <div>
          <dt>V1 design</dt>
          <dd>{b.spec}</dd>
        </div>
        <div>
          <dt>Alternatives</dt>
          <dd>{b.alt}</dd>
        </div>
        <div>
          <dt>Trade-off</dt>
          <dd>{b.trade}</dd>
        </div>
      </dl>
      {b.ref && (
        <p className="nx-detail__ref">
          Reference:{' '}
          <a className="textlink" href={b.ref[1]} target="_blank" rel="noopener noreferrer">
            {b.ref[0]}
          </a>
        </p>
      )}
    </div>
  )
}

// ---------------------------------------------------------------- lanes
function Lane({ index, cfg, onChange }) {
  const parts = laneModes[cfg.mode]
  return (
    <div className="nx-lane">
      <div className="nx-lane__head">
        <h3>Lane {index}</h3>
        <label className="nx-select">
          <span className="sr-only">Lane {index} split</span>
          <select value={cfg.mode} onChange={(e) => onChange({ ...cfg, mode: Number(e.target.value) })}>
            {laneModes.map((m, i) => (
              <option key={m.join('+')} value={i}>
                {m.join(' + ')} bits
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="nx-parts">
        {parts.map((bits, j) => {
          const op = cfg.ops[j]
          return (
            <div key={j} className="nx-part" style={{ gridColumn: `span ${bits / 8}` }}>
              <div className="nx-part__slices">
                {Array.from({ length: bits / 8 }).map((_, k) => (
                  <span key={k} className="nx-slice">
                    8b
                  </span>
                ))}
              </div>
              <label className="nx-part__op">
                <span className="nx-part__bits">{bits}-bit</span>
                <select
                  aria-label={`Lane ${index}, ${bits}-bit partition ${j + 1} operation`}
                  value={op}
                  onChange={(e) => {
                    const ops = [...cfg.ops]
                    ops[j] = e.target.value
                    onChange({ ...cfg, ops })
                  }}
                >
                  {laneOps.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <span className="nx-part__out">{ARITH.includes(op) ? 'carry / borrow out' : 'result out'}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function LaneExplorer() {
  const [lanes, setLanes] = useState(defaultLanes)
  const ops = lanes.reduce((n, l) => n + laneModes[l.mode].length, 0)
  return (
    <div className="nx-lab">
      <p className="nx-lab__intro">
        Each lane is four 8-bit slices. Split them and pick an operation for each piece.
      </p>
      <div className="nx-lanes">
        {lanes.map((cfg, i) => (
          <Lane key={i} index={i} cfg={cfg} onChange={(next) => setLanes(lanes.map((l, j) => (j === i ? next : l)))} />
        ))}
      </div>
      <div className="nx-lab__foot">
        <p className="nx-lab__count">
          <strong>{ops}</strong> operation{ops === 1 ? '' : 's'} packed into 2 lanes
        </p>
        <button type="button" className="btn" onClick={() => setLanes(defaultLanes())}>
          Reset
        </button>
      </div>
      <p className="nx-note">
        <strong>Capacity is not throughput.</strong> This is one packed cycle, not a simulation.
      </p>
    </div>
  )
}

// ---------------------------------------------------------------- page
const VIEWS = [
  ['datapath', 'Datapath'],
  ['lanes', 'Lane explorer'],
]

export default function NexusArchitecture({ project: p, navigate }) {
  const [view, setView] = useState('datapath')
  const [selected, setSelected] = useState('lane')
  const tabRefs = useRef([])
  const back = `/projects/${p.slug}`

  const onTabKey = (e, i) => {
    const keys = { ArrowRight: 1, ArrowLeft: -1 }
    if (!(e.key in keys)) return
    e.preventDefault()
    const j = (i + keys[e.key] + VIEWS.length) % VIEWS.length
    setView(VIEWS[j][0])
    tabRefs.current[j]?.focus()
  }

  return (
    <article className="page page--wide nx">
      <a
        className="case__back"
        href={toHref(back)}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
          e.preventDefault()
          navigate(back)
        }}
      >
        ← {p.short}
      </a>

      <header className="nx__head">
        <p className="case__meta">
          <StatusMark status={p.status} withLabel />
          <span className="case__meta-sep" aria-hidden="true" />
          <span>V1 design snapshot</span>
        </p>
        <h1 className="case__title">NEXUS architecture</h1>
        <p className="case__lead">
          The V1 datapath. Select any block to see how it works.
        </p>
      </header>

      <dl className="stats stats--five">
        {nexusSpecs.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="nx__tabs" role="tablist" aria-label="Architecture views">
        {VIEWS.map(([id, label], i) => (
          <button
            key={id}
            ref={(el) => (tabRefs.current[i] = el)}
            type="button"
            role="tab"
            id={`nx-tab-${id}`}
            aria-selected={view === id}
            aria-controls={`nx-panel-${id}`}
            tabIndex={view === id ? 0 : -1}
            className="nx__tab"
            onClick={() => setView(id)}
            onKeyDown={(e) => onTabKey(e, i)}
          >
            {label}
          </button>
        ))}
      </div>

      <section className="nx-panel" id="nx-panel-datapath" role="tabpanel" aria-labelledby="nx-tab-datapath" hidden={view !== 'datapath'}>
        <div className="nx-panel__head">
          <ul className="nx-legend" aria-label="Legend">
            <li>
              <i className="nx-key" />
              Data
            </li>
            <li>
              <i className="nx-key nx-key--control" />
              Control / credits
            </li>
            <li>
              <i className="nx-key nx-key--state" />
              State update
            </li>
          </ul>
          <p className="nx-panel__hint">Functional connections, not cycle timing.</p>
        </div>
        <Datapath selected={selected} onSelect={setSelected} />
        <p className="dg-hint">Scroll sideways to see the whole datapath →</p>
        <BlockDetail id={selected} />
      </section>

      <section className="nx-panel" id="nx-panel-lanes" role="tabpanel" aria-labelledby="nx-tab-lanes" hidden={view !== 'lanes'}>
        <LaneExplorer />
      </section>

      <p className="nx__scope">
        Target: Artix-7 on a Basys 3, 100 MHz. Not yet benchmarked.
      </p>
    </article>
  )
}
