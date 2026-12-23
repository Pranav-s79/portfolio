// The NEXUS digit classifier, integer for integer (models/digits.py in the Nexus
// repo), plus the rule its dynamic multiplier used (rtl/execution/nexus_mac.sv).
import { B1, B2, IMAGES, SHIFT, W1, W2 } from './nexusWeights.js'

// Board measurements, Basys 3 at 12.5 MHz (Nexus docs/INTEGRATION.md).
// digit: mean of the same 100 test images.
export const CYCLES = {
  dot: { mac: 837, software: 14218 },
  digit: { mac: 8455, software: 31425 },
}
export const toMs = (cycles) => cycles / 12500

export const SIDE = 14

const bytes = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0))
const rows = (all, size) => Array.from({ length: all.length / size }, (_, i) => Array.from(all.subarray(i * size, (i + 1) * size)))
const w1 = rows(new Int8Array(bytes(W1).buffer), SIDE * SIDE)
const w2 = rows(new Int8Array(bytes(W2).buffer), w1.length)

export const samples = rows(bytes(IMAGES), SIDE * SIDE)

const dot = (row, values) => row.reduce((sum, w, i) => sum + w * values[i], 0)

export function infer(pixels) {
  const hidden = w1.map((row, r) => Math.min(127, Math.max(0, (dot(row, pixels) + B1[r]) >> SHIFT)))
  const scores = w2.map((row, r) => dot(row, hidden) + B2[r])
  return { hidden, scores, digit: scores.indexOf(Math.max(...scores)) }
}

// A size x size drawing (nonzero = ink) to 14x14 pixels of 0..127. Like MNIST, the
// longer side fills 20/28 of the picture and the ink is centered on its mean.
export function shrink(ink, size) {
  const out = new Array(SIDE * SIDE).fill(0)
  let n = 0, sumX = 0, sumY = 0
  let minX = size, maxX = 0, minY = size, maxY = 0
  for (let i = 0; i < ink.length; i++) {
    if (!ink[i]) continue
    const x = i % size
    const y = (i - x) / size
    n++
    sumX += x
    sumY += y
    if (x < minX) minX = x
    if (x > maxX) maxX = x
    if (y < minY) minY = y
    if (y > maxY) maxY = y
  }
  if (!n) return out
  const cell = (1.4 * (Math.max(maxX - minX, maxY - minY) + 1)) / SIDE
  const left = sumX / n - (SIDE / 2) * cell
  const top = sumY / n - (SIDE / 2) * cell
  for (let i = 0; i < ink.length; i++) {
    if (!ink[i]) continue
    const x = i % size
    const col = Math.floor((x - left) / cell)
    const row = Math.floor(((i - x) / size - top) / cell)
    if (col >= 0 && col < SIDE && row >= 0 && row < SIDE) out[row * SIDE + col]++
  }
  return out.map((count) => Math.round(Math.min(count / cell ** 2, 1) * 127))
}

const isSmall = (v) => v >= -8 && v <= 7

// Four multiplications on the dynamic tiles, in order. Neighbors that fit in 4 bits
// share a step; a bigger one joins all four tiles and takes a step alone.
export function schedule(pairs) {
  const steps = []
  for (const pair of pairs) {
    const joined = !pair.every(isSmall)
    const last = steps.at(-1)
    if (!joined && last && !last.joined) last.pairs.push(pair)
    else steps.push({ joined, pairs: [pair] })
  }
  return steps
}

const groupsOf4 = (row, values, cut) =>
  Array.from({ length: row.length / 4 }, (_, g) => [0, 1, 2, 3].map((k) => [cut(values[g * 4 + k]), cut(row[g * 4 + k])]))

// Every multiplication in one digit on three designs. bits = 4 keeps only the top
// half of each number. walk is the tiles' path across the picture for the hidden
// value that lights up most.
export function multiply(pixels, hidden, bits = 8) {
  const cut = bits === 4 ? (v) => v >> 4 : (v) => v
  const groups = [...w1.map((row) => groupsOf4(row, pixels, cut)), ...w2.map((row) => groupsOf4(row, hidden, cut))]
  const busiest = groups[hidden.indexOf(Math.max(...hidden))]
  const four = groups.flat().length
  return {
    one: four * 4,
    dynamic: groups.flat().reduce((sum, pairs) => sum + schedule(pairs).length, 0),
    four,
    walk: busiest.flatMap((pairs, g) => schedule(pairs).map((step) => ({ ...step, at: g * 4 }))),
    // the four pixels with the most ink, for the CPU handoff
    inkiest: busiest.reduce((best, pairs) => {
      const ink = (p) => p.reduce((sum, [a]) => sum + a, 0)
      return ink(pairs) > ink(best) ? pairs : best
    }),
  }
}
