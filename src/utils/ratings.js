// Skill levels follow the standard pickleball self-rating scale. Labels and
// descriptions exist so organizers who don't know the numbers can still
// place a walk-in correctly.
// Each level has a Low and a High half (e.g. Low Novice 2.5, High Novice
// 2.75) so organizers can place players more precisely within a level.
const LEVELS = [
  { value: 2.0, name: 'Beginner', description: 'New to pickleball — still learning rules and scoring' },
  { value: 2.5, name: 'Novice', description: 'Can keep short rallies going, limited shot control' },
  { value: 3.0, name: 'Improver', description: 'Steadier serves and returns, learning court positioning' },
  { value: 3.5, name: 'Intermediate', description: 'Consistent rallies, starting to dink and vary pace' },
  { value: 4.0, name: 'Upper Intermediate', description: 'Controls pace and placement, patient at the kitchen' },
  { value: 4.5, name: 'Advanced', description: 'Strong strategy and shot selection, few unforced errors' },
  { value: 5.0, name: 'Expert', description: 'Tournament-level play' },
]

/** A rating as text: 2.75 → "2.75", 3.5 → "3.5", 3 → "3.0", 3.87 → "3.9". */
export function formatRating(rating) {
  if (rating == null || rating === '') return ''
  const r = Number(rating)
  if (Number.isInteger(r * 4)) return r % 0.5 === 0 ? r.toFixed(1) : r.toFixed(2)
  return r.toFixed(1)
}

export const RATING_OPTIONS = LEVELS.flatMap((level, i) => {
  const next = LEVELS[i + 1]
  const high = level.value + (next ? 0.25 : 0.5)
  return [
    { value: level.value, label: `${formatRating(level.value)} · Low ${level.name}`, description: level.description },
    {
      value: high,
      label: `${formatRating(high)}${next ? '' : '+'} · High ${level.name}`,
      description: next ? `Top of ${level.name} — nearly ${next.name}` : 'Top tournament level',
    },
  ]
})

/** Skill level name for a rating, e.g. 2.0 → "Beginner", 3.9 → "Intermediate". */
export function ratingLevelName(rating) {
  if (rating == null) return ''
  const r = Number(rating)
  const level = [...RATING_OPTIONS].reverse().find((o) => r >= o.value) || RATING_OPTIONS[0]
  return level.label.split('·')[1]?.trim() || ''
}

/** Who set a player's rating, in plain words. */
export function ratingSourceLabel(source) {
  return { self: 'self-rated', organizer: 'set by organizer', system: 'estimated' }[source] || ''
}

