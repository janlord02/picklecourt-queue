import { test } from 'node:test'
import assert from 'node:assert/strict'
import { RATING_OPTIONS, formatRating, ratingLevelName } from './ratings.js'

test('every level has a Low and a High', () => {
  assert.equal(RATING_OPTIONS.length, 14)
  assert.deepEqual(RATING_OPTIONS.slice(2, 4).map((o) => [o.value, o.label]), [[2.5, '2.5 · Low Novice'], [2.75, '2.75 · High Novice']])
  assert.equal(RATING_OPTIONS.at(-1).label, '5.5+ · High Expert')
  const values = RATING_OPTIONS.map((o) => o.value)
  assert.deepEqual(values, [...values].sort((a, b) => a - b))
})

test('level names include Low / High', () => {
  assert.equal(ratingLevelName(2.5), 'Low Novice')
  assert.equal(ratingLevelName(2.75), 'High Novice')
  assert.equal(ratingLevelName(2.9), 'High Novice')
  assert.equal(ratingLevelName(3.0), 'Low Improver')
  assert.equal(ratingLevelName(1.5), 'Low Beginner')
  assert.equal(ratingLevelName(6), 'High Expert')
})

test('formatRating keeps quarter steps exact', () => {
  assert.equal(formatRating(2.75), '2.75')
  assert.equal(formatRating(3.5), '3.5')
  assert.equal(formatRating(3), '3.0')
  assert.equal(formatRating(3.87), '3.9')
  assert.equal(formatRating(null), '')
})

