// Decorative pictures for the research page. Each sits next to text that says
// the same thing, so they are hidden from assistive tech.

// ---------------------------------------------------------------- research
function Pair({ left, right, children }) {
  return (
    <svg className="pair" viewBox="0 0 400 206" aria-hidden="true" focusable="false">
      {children}
      <text className="pair__label" x="90" y="200" textAnchor="middle">
        {left}
      </text>
      <text className="pair__label" x="310" y="200" textAnchor="middle">
        {right}
      </text>
      <path className="pair__arrow" d="M190 90 h18 m-6 -6 l6 6 l-6 6" />
    </svg>
  )
}

// An invented smooth field with two block-shaped "buildings", not lab data.
const field = (x, y) => {
  const building = (x > 0.24 && x < 0.44 && y > 0.3 && y < 0.62) || (x > 0.62 && x < 0.82 && y > 0.12 && y < 0.38)
  return building ? 0.06 : 0.3 + 0.32 * Math.sin(3.1 * x + 2.2 * y) + 0.24 * Math.cos(5 * y - 2.4 * x)
}

function Field({ x0, n }) {
  const size = 160 / n
  return Array.from({ length: n * n }, (_, i) => {
    const c = i % n
    const r = Math.floor(i / n)
    // average 4x4 samples, so the coarse grid is a true reduction of the fine one
    let v = 0
    for (let a = 0; a < 16; a++) v += field((c + ((a % 4) + 0.5) / 4) / n, (r + (Math.floor(a / 4) + 0.5) / 4) / n) / 16
    return (
      <rect
        key={i}
        className="pair__cell"
        x={x0 + c * size}
        y={10 + r * size}
        width={size - 1}
        height={size - 1}
        fillOpacity={Math.min(0.95, Math.max(0.06, v))}
      />
    )
  })
}

export function DownscalingVisual() {
  return (
    <Pair left="Regional" right="Neighborhood">
      <Field x0={10} n={5} />
      <Field x0={230} n={20} />
    </Pair>
  )
}

function Bars({ x0, heights }) {
  return heights.map((h, i) => (
    <rect key={i} className="pair__cell" x={x0 + i * 23} y={170 - h} width="18" height={h} rx="2" fillOpacity={0.3 + h / 220} />
  ))
}

export function AnswersVisual() {
  return (
    <Pair left="One confident answer" right="How people answer">
      <Bars x0={12} heights={[3, 3, 5, 8, 148, 6, 3]} />
      <Bars x0={232} heights={[34, 62, 88, 70, 96, 58, 30]} />
    </Pair>
  )
}
