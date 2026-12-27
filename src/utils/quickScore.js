// Quick-pick final scores for the result sheet. A game is played to
// `gameTo` points (11, 15 or 21), win by 2, so the losing side ends on
// 0 … gameTo − 2. Longer games (12–10, 13–11…) are typed in.
export const GAME_TO_OPTIONS = [11, 15, 21]
export const GAME_TO_KEY = 'queue:gameTo'

export function normalizeGameTo(value) {
  const n = Number(value)
  return GAME_TO_OPTIONS.includes(n) ? n : 11
}

/** Losing side's possible points: [0, 1, …, gameTo − 2]. */
export function loserPoints(gameTo) {
  const to = normalizeGameTo(gameTo)
  return Array.from({ length: to - 1 }, (_, i) => i)
}

/** { a, b } for "team `winner` won gameTo – loser". */
export function quickScore(winner, loser, gameTo) {
  const to = normalizeGameTo(gameTo)
  return winner === 'A' ? { a: to, b: loser } : { a: loser, b: to }
}
