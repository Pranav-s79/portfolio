import { useState } from 'react'
import { toHref } from '../routing.js'
import { blocks, groups, nodes, wires } from '../data/nexusArchitecture.js'

function BlockDiagram({ selected, onSelect }) {
  return (
    <svg className="nx-svg" viewBox="0 0 1000 1148" role="group" aria-label="NEXUS block diagram. Select a block to read about it.">
      <defs>
        <marker id="nx-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto-start-reverse">
          <path d="M0 0L6 3L0 6Z" />
        </marker>
      </defs>
      <path className="nx-image" d="M16 88H984V492H668V1064H16Z" />
      <text className="nx-note" x="30" y="122">
        CPU + MAC, tested on the FPGA
      </text>
      {groups.map(([x, y, w, h, tone, title, note]) => (
        <g key={title} className={`nx-group nx--${tone}`}>
          <rect x={x} y={y} width={w} height={h} rx="12" />
          <text className="nx-group__title" x={x + 16} y={y + 27}>
            {title}
          </text>
          {note && (
            <text className="nx-note" x={x + 16} y={y + 48}>
              {note}
            </text>
          )}
        </g>
      ))}
      <g className="nx-static">
        <rect x="350" y="14" width="300" height="52" rx="8" />
        <text x="500" y="46">
          Host computer
        </text>
      </g>
      {wires.map(([d, ends, dashed]) => (
        <path
          key={d}
          className={dashed ? 'nx-wire nx-wire--dash' : 'nx-wire'}
          d={d}
          markerEnd="url(#nx-arrow)"
          markerStart={ends === 'both' ? 'url(#nx-arrow)' : undefined}
        />
      ))}
      {nodes.map(([id, x, y, w, h, tone, title, detail]) => (
        <g
          key={`${id}-${y}`}
          className={`nx-node nx--${tone}${selected === id ? ' is-selected' : ''}`}
          tabIndex={0}
          role="button"
          aria-pressed={selected === id}
          aria-label={title}
          onClick={() => onSelect(id)}
          onKeyDown={(e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return
            e.preventDefault()
            onSelect(id)
          }}
        >
          <rect x={x} y={y} width={w} height={h} rx="8" />
          <text x={x + w / 2} y={id === 'lanes' ? y + 25 : y + h / 2 + (detail ? -3 : 6)}>
            {title}
          </text>
          {detail && (
            <text className="nx-node__detail" x={x + w / 2} y={y + h / 2 + 17}>
              {detail}
            </text>
          )}
          {id === 'lanes' &&
            [0, 1].map((l) =>
              [0, 1, 2, 3].map((s) => (
                <g key={`${l}${s}`}>
                  <rect className="nx-cell" x={62 + s * 92} y={y + 38 + l * 50} width="84" height="40" rx="5" />
                  <text className="nx-node__detail" x={104 + s * 92} y={y + 63 + l * 50}>
                    8-bit
                  </text>
                </g>
              )),
            )}
        </g>
      ))}
      <text className="nx-note" x="340" y="1022" textAnchor="middle">
        The final CPU image uses two plain adders here
      </text>
    </svg>
  )
}

export default function NexusArchitecture({ project: p, navigate }) {
  const [selected, setSelected] = useState('mac')
  const [name, desc, fact] = blocks[selected]
  const back = `/projects/${p.slug}`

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
        <h1 className="case__title">NEXUS architecture</h1>
        <p className="case__lead">Select a block to see what it does.</p>
      </header>

      <div className="nx__body">
        <div className="dg-shell dg-scroll" tabIndex={-1}>
          <BlockDiagram selected={selected} onSelect={setSelected} />
        </div>
        <aside className="nx-detail" aria-live="polite">
          <h2>{name}</h2>
          <p>{desc}</p>
          <p className="nx-detail__fact">{fact}</p>
        </aside>
      </div>
    </article>
  )
}
