import { test } from 'node:test'
import assert from 'node:assert/strict'
import { loserPoints, quickScore, normalizeGameTo } from './quickScore.js'

test('game to 11: loser ends on 0–9 (win by 2)', () => {
  assert.deepEqual(loserPoints(11), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
  assert.equal(loserPoints(15).at(-1), 13)
  assert.equal(loserPoints(21).length, 20)
})

test('quick score puts the points on the right side', () => {
  assert.deepEqual(quickScore('A', 5, 11), { a: 11, b: 5 })
  assert.deepEqual(quickScore('B', 6, 11), { a: 6, b: 11 })
  assert.deepEqual(quickScore('B', 0, 21), { a: 0, b: 21 })
})

test('unknown game length falls back to 11', () => {
  assert.equal(normalizeGameTo('9'), 11)
  assert.equal(normalizeGameTo(null), 11)
  assert.equal(normalizeGameTo('15'), 15)
})
