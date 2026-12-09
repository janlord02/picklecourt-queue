import { test } from 'node:test'
import assert from 'node:assert/strict'
import { rangePresets, rankPlayers, loadHidden, saveHidden, shareText } from './topPlayers.js'

const p = (key, name, s, g, w) => ({ key, display_name: name, sessions_attended: s, games_played: g, wins: w })

test('presets cover this month, last month, 3 months and the year', () => {
  const r = Object.fromEntries(rangePresets(new Date(2026, 11, 9)).map((x) => [x.key, [x.from, x.to]]))
  assert.deepEqual(r.this_month, ['2026-12-01', '2026-12-31'])
  assert.deepEqual(r.last_month, ['2026-11-01', '2026-11-30'])
  assert.deepEqual(r.last_3_months, ['2026-10-01', '2026-12-31'])
  assert.deepEqual(r.this_year, ['2026-01-01', '2026-12-31'])
  assert.deepEqual(Object.fromEntries(rangePresets(new Date(2026, 0, 15)).map((x) => [x.key, x.from])).last_month, '2025-12-01')
})

test('hidden players drop out and the rest are re-ranked, ties share a rank', () => {
  const list = [p('u1', 'Org', 9, 30, 20), p('n:ana', 'Ana', 5, 20, 10), p('n:ben', 'Ben', 5, 20, 10), p('n:cy', 'Cy', 4, 9, 3)]
  assert.deepEqual(rankPlayers(list, new Set(['u1'])).map((x) => [x.rank, x.display_name]), [[1, 'Ana'], [1, 'Ben'], [3, 'Cy']])
  assert.deepEqual(rankPlayers(list).map((x) => x.rank), [1, 2, 2, 4])
})

test('hidden list is remembered per organizer', () => {
  const mem = new Map()
  const storage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) }
  assert.deepEqual([...loadHidden(7, storage).keys], [])
  saveHidden(7, { keys: new Set(['u7', 'n:ana']), meDecided: true }, storage)
  const back = loadHidden(7, storage)
  assert.deepEqual([...back.keys], ['u7', 'n:ana'])
  assert.equal(back.meDecided, true)
  assert.deepEqual([...loadHidden(8, storage).keys], [])
})

test('share text lists the top 10', () => {
  const rows = rankPlayers([p('a', 'Ana', 3, 9, 7), p('b', 'Ben', 1, 2, 1)])
  assert.equal(shareText(rows, { from: '2026-11-01', to: '2026-11-30', sessions: 4 }),
    '🏆 Top players · 2026-11-01 to 2026-11-30 (4 sessions)\n1. Ana — 3 sessions\n2. Ben — 1 session')
})
