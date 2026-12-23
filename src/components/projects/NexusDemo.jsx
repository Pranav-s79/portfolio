import { useEffect, useMemo, useRef, useState } from 'react'
import { CYCLES, SIDE, infer, multiply, samples, shrink, toMs } from '../../data/nexusDigits.js'

const PAD = 420 // canvas side; the pen is 24/280 of it, as in the Nexus drawing window
const STEP_MS = 500

const num = (n) => String(n).replace('-', '−')
const count = (n) => n.toLocaleString('en-US')
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function useInView(ref) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
    seen.observe(ref.current)
    return () => seen.disconnect()
  }, [ref])
  return inView
}

function Picture({ pixels, at, label }) {
  return (
    <svg className="nd-square nd-picture" viewBox={`0 0 ${SIDE} ${SIDE}`} role="img" aria-label={label}>
      {pixels.map((v, i) => v > 0 && <rect key={i} x={i % SIDE} y={Math.floor(i / SIDE)} width="1" height="1" opacity={v / 127} />)}
      {at !== undefined &&
        [0, 1, 2, 3].map((k) => (
          <rect key={`at${k}`} className="nd-picture__at" x={(at + k) % SIDE} y={Math.floor((at + k) / SIDE)} width="1" height="1" />
        ))}
    </svg>
  )
}

function Bars({ title, rows }) {
  const max = Math.max(...rows.map((r) => r.value))
  return (
    <div className="nd-bars">
      <h3>{title}</h3>
      <dl>
        {rows.map((r) => (
          <div key={r.label}>
            <dt>{r.label}</dt>
            <dd>{r.text}</dd>
            <span className={r.on ? 'nd-bar nd-bar--on' : 'nd-bar'} style={{ '--size': r.value / max }} aria-hidden="true" />
          </div>
        ))}
      </dl>
    </div>
  )
}

function DrawStep({ pixels, setPixels, scores, digit, blank }) {
  const pad = useRef(null)
  const last = useRef(null)
  const isSample = useRef(true)
  const [sample, setSample] = useState(0)
  const pen = () => pad.current.getContext('2d', { willReadFrequently: true })

  useEffect(() => {
    const small = document.createElement('canvas')
    small.width = small.height = SIDE
    const image = new ImageData(SIDE, SIDE)
    samples[sample % samples.length].forEach((v, i) => (image.data[i * 4 + 3] = v * 2))
    small.getContext('2d').putImageData(image, 0, 0)
    pen().clearRect(0, 0, PAD, PAD)
    pen().drawImage(small, 0, 0, PAD, PAD)
    isSample.current = true
    setPixels(samples[sample % samples.length])
  }, [sample, setPixels])

  const clear = () => {
    pen().clearRect(0, 0, PAD, PAD)
    isSample.current = false
    setPixels(shrink([], PAD))
  }

  const draw = (e) => {
    const box = pad.current.getBoundingClientRect()
    const to = [((e.clientX - box.left) / box.width) * PAD, ((e.clientY - box.top) / box.height) * PAD]
    const from = last.current ?? to
    const ctx = pen()
    ctx.lineWidth = (PAD * 24) / 280
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(...from)
    ctx.lineTo(to[0] + 0.1, to[1])
    ctx.stroke()
    last.current = to
    const { data } = ctx.getImageData(0, 0, PAD, PAD)
    const ink = new Uint8Array(PAD * PAD)
    for (let i = 0; i < ink.length; i++) ink[i] = data[i * 4 + 3] > 127
    setPixels(shrink(ink, PAD))
  }

  const low = Math.min(...scores)
  const span = Math.max(...scores) - low

  return (
    <div className="nd-grid">
      <div>
        <h3>Your digit</h3>
        <div className="nd-square nd-pad">
          <canvas
            ref={pad}
            width={PAD}
            height={PAD}
            role="img"
            aria-label="Drawing area. Draw a digit with a mouse or finger, or use the test image button."
            onPointerDown={(e) => {
              if (e.button !== 0) return
              e.currentTarget.setPointerCapture(e.pointerId)
              if (isSample.current) clear()
              draw(e)
            }}
            onPointerMove={(e) => last.current && draw(e)}
            onPointerUp={() => (last.current = null)}
            onPointerCancel={() => (last.current = null)}
          />
          {blank && <span aria-hidden="true">Draw here</span>}
        </div>
        <div className="nd-actions">
          <button type="button" className="btn" onClick={clear}>
            Clear
          </button>
          <button type="button" className="btn" onClick={() => setSample((s) => s + 1)}>
            Test image
          </button>
        </div>
      </div>
      <div>
        <h3>What the chip sees</h3>
        <Picture pixels={pixels} label="The digit shrunk to 14 by 14 pixels" />
      </div>
      <div>
        <h3>Its answer</h3>
        <div className="nd-answer">
          <ol aria-hidden="true">
            {scores.map((s, d) => (
              <li key={d} className={!blank && d === digit ? 'is-top' : undefined}>
                <span>{d}</span>
                <span className="nd-bar" style={{ '--size': blank ? 0 : (s - low) / span }} />
              </li>
            ))}
          </ol>
          <output aria-label="Answer">{blank ? '?' : digit}</output>
        </div>
      </div>
    </div>
  )
}

function TileStep({ pixels, hidden }) {
  const root = useRef(null)
  const inView = useInView(root)
  const [bits, setBits] = useState(8)
  const [tick, setTick] = useState(0)
  const [playing, setPlaying] = useState(() => !calm())
  const work = useMemo(() => multiply(pixels, hidden, bits), [pixels, hidden, bits])
  const { joined, pairs, at } = work.walk[tick % work.walk.length]

  useEffect(() => {
    if (!playing || !inView) return
    const timer = setInterval(() => setTick((t) => t + 1), STEP_MS)
    return () => clearInterval(timer)
  }, [playing, inView])

  return (
    <div className="nd-grid" ref={root}>
      <div>
        <h3>Scanning your digit</h3>
        <Picture pixels={pixels} at={at} label="The digit, with the four pixels being multiplied marked" />
        <div className="nd-actions">
          <button type="button" className="btn" onClick={() => setPlaying((p) => !p)}>
            {playing ? 'Pause' : 'Play'}
          </button>
        </div>
      </div>
      <div>
        <h3>{joined ? 'Big numbers: joined' : 'Small numbers: split'}, {pairs.length} {pairs.length === 1 ? 'multiply' : 'multiplies'}</h3>
        <div className={joined ? 'nd-square nd-tiles is-joined' : 'nd-square nd-tiles'}>
          {[0, 1, 2, 3].map((t) => (
            <span key={t} className={joined || pairs[t] ? 'is-busy' : undefined}>
              {!joined && pairs[t] && `${num(pairs[t][0])} × ${num(pairs[t][1])}`}
            </span>
          ))}
          {joined && (
            <strong>
              {num(pairs[0][0])} × {num(pairs[0][1])}
            </strong>
          )}
        </div>
        <div className="nd-actions nd-switch" role="group" aria-label="Number size">
          {[8, 4].map((b) => (
            <button key={b} type="button" className="btn" aria-pressed={bits === b} onClick={() => setBits(b)}>
              {b}-bit numbers
            </button>
          ))}
        </div>
      </div>
      <Bars
        title="Modeled steps for this digit"
        rows={[
          { label: 'One fixed multiplier', value: work.one },
          { label: 'Dynamic tiles', value: work.dynamic, on: true },
          { label: 'Four fixed (final chip)', value: work.four },
        ].map((r) => ({ ...r, text: count(r.value) }))}
      />
    </div>
  )
}

function TogetherStep({ pixels, hidden, digit, blank }) {
  const root = useRef(null)
  const inView = useInView(root)
  const { inkiest } = useMemo(() => multiply(pixels, hidden), [pixels, hidden])
  const cards = [
    ['CPU', 'Loads 4 pixels', inkiest.map(([a]) => a)],
    ['CPU', 'Loads 4 weights', inkiest.map(([, b]) => b)],
    ['Multiply unit', 'Multiplies all 4', inkiest.map(([a, b]) => a * b)],
    ['CPU', 'Picks the digit', [blank ? '?' : digit]],
  ]
  const ms = (cycles) => ({ value: cycles, text: `${toMs(cycles).toFixed(2)} ms` })

  return (
    <div className={inView ? 'nd-together is-on' : 'nd-together'} ref={root}>
      <ol className="nd-cards">
        {cards.map(([who, what, values]) => (
          <li key={what} className={who === 'CPU' ? undefined : 'is-unit'}>
            <strong>{who}</strong>
            <span>{what}</span>
            <span className="nd-values">
              {values.map((v, i) => (
                <b key={i}>{num(v)}</b>
              ))}
            </span>
          </li>
        ))}
      </ol>
      <Bars
        title="Average time per digit on the FPGA"
        rows={[
          { label: 'With the multiply unit', on: true, ...ms(CYCLES.digit.mac) },
          { label: 'CPU alone', ...ms(CYCLES.digit.software) },
        ]}
      />
    </div>
  )
}

const DEMOS = ['Draw a digit', 'Dynamic hardware', 'Working together']

// One digit, three looks: the answer, the dynamic multiplier NEXUS set out to
// test, and the CPU and multiply unit that shipped.
export default function NexusDemo() {
  const [demo, setDemo] = useState(0)
  const [pixels, setPixels] = useState(samples[0])
  const result = useMemo(() => infer(pixels), [pixels])
  const blank = !pixels.some(Boolean)

  return (
    <section className="nd" aria-labelledby="demos">
      <header className="nd-head">
        <h2 id="demos">Demos</h2>
        <div className="nd-tabs" role="group" aria-label="Choose a demo">
          {DEMOS.map((name, i) => (
            <button key={name} type="button" aria-pressed={demo === i} onClick={() => setDemo(i)}>
              {name}
            </button>
          ))}
        </div>
      </header>
      {/* all three stay mounted, so a drawing carries from one to the next */}
      <div hidden={demo !== 0}>
        <DrawStep pixels={pixels} setPixels={setPixels} blank={blank} {...result} />
      </div>
      <div hidden={demo !== 1}>
        <TileStep pixels={pixels} hidden={result.hidden} />
      </div>
      <div hidden={demo !== 2}>
        <TogetherStep pixels={pixels} blank={blank} {...result} />
      </div>
    </section>
  )
}
