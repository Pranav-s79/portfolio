import { useEffect, useId, useRef, useState } from 'react'
import { CYCLES, TOTAL, runs } from '../../data/nexusTrace.js'

const END = CYCLES.mac
const PLAY_MS = 6000
const ROW = 11

const path = (threads, mul) =>
  threads
    .flatMap((ticks, t) => ticks.filter((k) => k.mul === mul).map((k) => `M${k.cycle + 0.5} ${t * ROW + 1.5}v8`))
    .join('')

const STRIPS = [
  { label: 'With the multiply unit', run: runs.mac },
  { label: 'Without it', run: runs.software },
].map((s) => ({ ...s, other: path(s.run.threads, false), mul: path(s.run.threads, true) }))

function Strip({ label, run, other, mul, at }) {
  const clip = useId()
  const ticks = (
    <>
      <path className="trace__tick" d={other} />
      <path className="trace__tick trace__tick--mul" d={mul} />
    </>
  )
  return (
    <div className="trace__strip">
      <p>
        <span>{label}</span>
        <span>
          <strong>{run.doneAt(at)}</strong> / {TOTAL} multiplies
        </span>
      </p>
      <svg viewBox={`0 0 ${END} ${ROW * 8}`} preserveAspectRatio="none" aria-hidden="true">
        <clipPath id={clip}>
          <rect width={at} height={ROW * 8} />
        </clipPath>
        <g opacity="0.22">{ticks}</g>
        <g clipPath={`url(#${clip})`}>{ticks}</g>
      </svg>
    </div>
  )
}

// A recorded run of the CPU. It plays once when scrolled into view; after
// that, dragging anywhere across the two strips moves through time.
export default function NexusTrace() {
  const [at, setAt] = useState(END)
  const root = useRef(null)
  const frame = useRef(0)
  const stop = () => cancelAnimationFrame(frame.current)

  const play = () => {
    stop()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setAt(END)
    let start
    const tick = (now) => {
      start ??= now
      const next = Math.min(END, Math.round(((now - start) / PLAY_MS) * END))
      setAt(next)
      if (next < END) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }

  useEffect(() => {
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        seen.disconnect()
        play()
      },
      { threshold: 0.6 },
    )
    seen.observe(root.current)
    return () => {
      seen.disconnect()
      stop()
    }
  }, [])

  return (
    <section className="trace" aria-labelledby="trace-title">
      <h2 className="case__h2" id="trace-title">
        Same math, same {END} cycles
      </h2>
      <p className="trace__key">Each row is a thread and each mark is an instruction. A copper mark finishes four multiplies with the unit, one without.</p>

      <div className="trace__stage" ref={root}>
        {STRIPS.map((s) => (
          <Strip key={s.label} {...s} at={at} />
        ))}
        <span className="trace__head" style={{ left: `${(at / END) * 100}%` }} aria-hidden="true" />
        <input
          type="range"
          min="0"
          max={END}
          value={at}
          aria-label="Clock cycle"
          aria-valuetext={`Cycle ${at}. ${STRIPS.map((s) => `${s.label}: ${s.run.doneAt(at)} of ${TOTAL}`).join('. ')}`}
          onChange={(e) => {
            stop()
            setAt(Number(e.target.value))
          }}
        />
      </div>

      <div className="trace__foot">
        <p className="meta">
          Recorded in simulation, with cycle counts that match the board. Without the unit, the full run takes{' '}
          {CYCLES.software.toLocaleString('en-US')} cycles.
        </p>
        <p className="trace__cycle">Cycle {at}</p>
        <button type="button" className="textlink" onClick={play}>
          Replay
        </button>
      </div>
    </section>
  )
}
