import assert from 'node:assert/strict'
import test from 'node:test'
import { CYCLES, TOTAL, runs } from '../src/data/nexusTrace.js'

test('the recorded trace decodes to the run the page describes', () => {
  assert.equal(runs.mac.threads.length, 8)
  assert.equal(runs.software.threads.length, 8)
  // 1,152 retired instructions plus one stop per thread (Nexus docs/INTEGRATION.md)
  assert.equal(runs.mac.threads.flat().length, 1152 + 8)
  assert.equal(runs.mac.doneAt(0), 0)
  assert.equal(runs.mac.doneAt(CYCLES.mac), TOTAL)
  assert.equal(runs.software.doneAt(CYCLES.mac), 27)
  for (const { cycle } of [...runs.mac.threads.flat(), ...runs.software.threads.flat()]) {
    assert.ok(cycle >= 0 && cycle < CYCLES.mac)
  }
})

test('at most two instructions start in any cycle', () => {
  for (const run of Object.values(runs)) {
    const perCycle = {}
    for (const { cycle } of run.threads.flat()) perCycle[cycle] = (perCycle[cycle] || 0) + 1
    assert.ok(Math.max(...Object.values(perCycle)) <= 2)
  }
})
