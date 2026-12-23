import assert from 'node:assert/strict'
import test from 'node:test'
import { infer, multiply, samples, schedule, shrink } from '../src/data/nexusDigits.js'

// Expected values come from models/digits.py and benchmarks/draw_digit.py in the
// Nexus repo (commit d1c381a), the same reference the FPGA is checked against.
test('the browser network matches the reference the FPGA matches', () => {
  assert.equal(samples.length, 10)
  const results = samples.map(infer)
  // image 8 is a 5 that the real network also misreads
  assert.deepEqual(results.map((r) => r.digit), [7, 2, 1, 0, 4, 1, 4, 9, 6, 9])
  assert.deepEqual(results.slice(0, 3).map((r) => r.scores), [
    [-1423, -3688, -509, 738, -6330, -1340, -7108, 3039, -3213, -278],
    [-2244, 353, 3382, 689, -8989, 507, -1979, -6316, -2340, -7238],
    [-2232, 1729, -620, -1191, -1638, -1669, -583, -413, -392, -2000],
  ])
  assert.deepEqual(results[0].hidden, [0, 0, 0, 25, 30, 15, 19, 0, 0, 0, 14, 36, 21, 0, 11, 0, 8, 0, 20, 27, 10, 24, 6, 15, 34, 25, 17, 0, 8, 0, 17, 0])
})

test('a drawing shrinks to the same 14x14 picture as the Nexus drawing window', () => {
  const size = 280
  const ink = new Uint8Array(size * size)
  const box = (x0, x1, y0, y1) => {
    for (let y = y0; y < y1; y++) ink.fill(1, y * size + x0, y * size + x1)
  }
  box(70, 190, 60, 84)
  box(166, 190, 60, 230)
  const stem = [...Array(5).fill(0), 0, 0, 52, 127, 0, 0, 0, 0, 0]
  const want = [
    ...Array(42).fill(0),
    0, 4, 60, 60, 60, 60, 60, 60, 60, 0, 0, 0, 0, 0,
    0, 7, 120, 120, 120, 120, 120, 123, 127, 0, 0, 0, 0, 0,
    ...Array(8).fill(stem).flat(),
    0, 0, 0, 0, 0, 0, 0, 28, 67, 0, 0, 0, 0, 0,
  ]
  const got = shrink(ink, size)
  assert.equal(got.length, 196)
  assert.deepEqual(got, want.concat(Array(196 - want.length).fill(0)))
  assert.equal(infer(got).digit, 7)
  assert.ok(shrink(new Uint8Array(size * size), size).every((v) => v === 0))
})

test('the dynamic tiles split for small numbers and join for big ones', () => {
  const [small, big] = [[7, -8], [8, 1]]
  const lengths = (...pairs) => schedule(pairs).length
  assert.equal(lengths(small, small, small, small), 1)
  assert.equal(lengths(big, big, big, big), 4)
  assert.equal(lengths(small, small, big, small), 3)
  assert.equal(lengths(small, big, small, small), 3)
  assert.equal(lengths(small, big, small, big), 4)

  const expected = [5980, 6067, 5912, 6102, 6026, 5947, 6005, 5978, 6054, 6046]
  samples.forEach((pixels, i) => {
    const { hidden } = infer(pixels)
    const work = multiply(pixels, hidden)
    assert.deepEqual([work.one, work.dynamic, work.four], [6592, expected[i], 1648])
    // with 4-bit numbers every group splits, so the tiles match four multipliers
    assert.equal(multiply(pixels, hidden, 4).dynamic, 1648)
    assert.equal(work.walk.reduce((n, s) => n + s.pairs.length, 0), 196)
  })
})
