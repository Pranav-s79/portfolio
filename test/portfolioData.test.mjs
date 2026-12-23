import assert from 'node:assert/strict'
import test from 'node:test'

import {
  STATUS_LABEL,
  architectureMeta,
  additionalProjects,
  experience,
  featuredProjects,
  profile,
  projectBySlug,
  projects,
  research,
  resumeDownloads,
  routeMeta,
  sections,
  shelfItems,
} from '../src/data/portfolio.js'

test('home profile uses the current focus and contact details', () => {
  assert.equal(profile.focus, 'Silicon · AI/ML · Infrastructure')
  assert.equal(profile.email, 'pranav.senthilkumar79@gmail.com')
  assert.deepEqual(
    shelfItems.map((item) => item.label),
    ['Experience', 'Research', 'Projects', 'Skills'],
  )
  assert.deepEqual(resumeDownloads, [
    { label: 'Hardware resume', href: 'resumes/resume-hardware.pdf' },
    { label: 'Software resume', href: 'resumes/resume-software.pdf' },
  ])
  assert.equal(sections['/resume'], undefined)
  assert.equal(routeMeta['/resume'], undefined)
})

test('featured set is the selected projects, in order, with POLITE and the data logger held back', () => {
  assert.deepEqual(
    featuredProjects.map((p) => p.title),
    ['NEXUS Multithreaded Processor', 'RV32I RISC-V Processor', 'CrossLayer', 'Regdrift', 'Haptic Portal'],
  )
  assert.equal(projectBySlug('mcu-datalogger'), null)
})

test('every listed project has a tagline of five words or fewer', () => {
  for (const p of [...featuredProjects, ...additionalProjects]) {
    assert.ok(p.tagline && p.tagline.split(/\s+/).length <= 5, p.slug)
  }
})

test('project slugs are unique and URL-safe', () => {
  const slugs = projects.map((p) => p.slug)
  assert.equal(new Set(slugs).size, slugs.length)
  for (const s of slugs) assert.match(s, /^[a-z0-9-]+$/)
})

test('every project has a known status', () => {
  for (const p of projects) assert.ok(STATUS_LABEL[p.status], `${p.slug} status "${p.status}"`)
})

test('every featured project has a short case study', () => {
  const words = (t) => t.trim().split(/\s+/).length
  for (const p of featuredProjects) {
    const cs = p.caseStudy
    assert.ok(cs, p.slug)
    assert.match(cs.question, /\?$/, `${p.slug} research question`)
    assert.ok(words(cs.question) <= 16, `${p.slug} research question is one line`)
    assert.match(p.oneLine, /^[^.]{1,80}\.$/, `${p.slug} summary is one line`)
    assert.ok(cs.how && words(cs.how) <= 35, `${p.slug} how it works stays short`)
    assert.equal(cs.decisions, undefined, `${p.slug} has no key decisions section`)
    assert.ok(cs.now || cs.learned?.length, `${p.slug} current status or results`)
    assert.ok(Array.isArray(cs.next), `${p.slug} next steps`)
    assert.ok(p.facts?.length >= 2, `${p.slug} needs at least two key facts`)
    assert.ok(p.statusNote, `${p.slug} status note`)
  }
})

test('POLITE stays in the data but is never shown or routed', () => {
  const polite = projects.find((p) => p.slug === 'polite-accelerator')
  assert.ok(polite?.hidden)
  assert.equal(projectBySlug('polite-accelerator'), null)
  assert.ok(!additionalProjects.includes(polite))
})

test('only featured projects resolve to a case-study route', () => {
  for (const p of featuredProjects) assert.equal(projectBySlug(p.slug), p)
  for (const p of additionalProjects) assert.equal(projectBySlug(p.slug), null)
  assert.equal(projectBySlug('nope'), null)
})

test('research entries stay short: a paragraph and three results', () => {
  for (const r of research) {
    assert.ok(r.about.split(/\s+/).length <= 45, `${r.slug} about`)
    assert.equal(r.metrics.length, 3, `${r.slug} metrics`)
  }
})

test('external links are https', () => {
  for (const p of projects) {
    for (const url of [p.repo, p.demo].filter(Boolean)) assert.match(url, /^https:\/\//, `${p.slug}: ${url}`)
  }
})

test('every section route has metadata', () => {
  for (const path of Object.keys(sections)) {
    assert.ok(routeMeta[path]?.title, path)
    assert.ok(routeMeta[path]?.description, path)
  }
})

test('experience roles are worded as agreed, one or two short sentences each', () => {
  const byId = Object.fromEntries(experience.map((e) => [e.id, e]))
  assert.equal(byId['aggies-create-consultancy'].role, 'Consultancy Team Member')
  assert.equal(byId['aggies-create-consultancy'].org, 'Aggies Create')
  assert.equal(byId['aggies-create-consultancy'].client, 'Shallow Sports Boats')
  assert.match(byId['aggies-create-consultancy'].summary, /building a boat/)
  assert.doesNotMatch(JSON.stringify(byId['aggies-create-consultancy']), /intern/i)
  const rev = byId['rev-silicon']
  assert.deepEqual(
    rev.positions.map((p) => [p.title, p.when]),
    [
      ['Architecture', 'Aug 2026 – Present'],
      ['Treasurer', 'Aug 2026 – Present'],
    ],
  )
  assert.match(rev.positions[0].summary, /^Contributed to POLITE/)
  // a contribution, not the team lead's role; no submission date
  assert.doesNotMatch(JSON.stringify(rev), /led|leading|GDSII|nov|25/i)
  for (const e of experience) {
    for (const line of e.positions ? e.positions.map((p) => p.summary).filter(Boolean) : [e.summary]) {
      assert.ok(line, `${e.id} summary`)
      assert.ok(line.split(/\s+/).length <= 24, `${e.id}: "${line}" is short`)
    }
    for (const k of ['about', 'notes', 'groups']) assert.equal(e[k], undefined, `${e.id} has no ${k}`)
  }
})

test('NEXUS is featured, in progress, and owns the only architecture explorer', async () => {
  const nexus = projectBySlug('nexus')
  assert.ok(nexus)
  assert.equal(nexus.status, 'in-progress')
  assert.ok(nexus.diagram)
  assert.deepEqual(
    featuredProjects.filter((p) => p.architecture).map((p) => p.slug),
    ['nexus'],
  )
  assert.equal(architectureMeta(nexus).title, 'NEXUS architecture')
  assert.equal(nexus.featured, 1)
  assert.equal(nexus.when, 'Dec 2026 – Present')
  // the speedups and the time are derived from the measured cycle counts
  const { CYCLES, toMs } = await import('../src/data/nexusDigits.js')
  assert.equal(nexus.facts[0].value, `${Math.round(CYCLES.dot.software / CYCLES.dot.mac)}×`)
  assert.ok(nexus.facts.some((f) => f.value === `${toMs(CYCLES.digit.mac).toFixed(2)} ms`))
  assert.match(nexus.caseStudy.learned.flat().join(' '), new RegExp(`${(CYCLES.digit.software / CYCLES.digit.mac).toFixed(1)}×`))

  const { blocks, nodes } = await import('../src/data/nexusArchitecture.js')
  const drawn = new Set(nodes.map(([id]) => id))
  assert.deepEqual([...drawn].sort(), Object.keys(blocks).sort(), 'every block is drawn and described')
})
