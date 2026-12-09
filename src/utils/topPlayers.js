// Top players report (Sessions → Top players): date presets, ranking after
// the organizer hides people (e.g. themselves), and the saved hidden list.

const pad = (n) => String(n).padStart(2, '0')
export const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

/** Date ranges offered as chips. `today` is a local Date. */
export function rangePresets(today = new Date()) {
  const y = today.getFullYear()
  const m = today.getMonth()
  return [
    { key: 'this_month', label: 'This month', from: ymd(new Date(y, m, 1)), to: ymd(new Date(y, m + 1, 0)) },
    { key: 'last_month', label: 'Last month', from: ymd(new Date(y, m - 1, 1)), to: ymd(new Date(y, m, 0)) },
    { key: 'last_3_months', label: 'Last 3 months', from: ymd(new Date(y, m - 2, 1)), to: ymd(new Date(y, m + 1, 0)) },
    { key: 'this_year', label: 'This year', from: ymd(new Date(y, 0, 1)), to: ymd(new Date(y, 11, 31)) },
  ]
}

/**
 * Players left in the ranking, with ranks. The server sends them in order
 * (sessions attended, then games, then wins); players level on all three
 * share a rank (1, 2, 2, 4).
 */
export function rankPlayers(players = [], hidden = new Set()) {
  const out = []
  let prev = null
  for (const p of players) {
    if (hidden.has(p.key)) continue
    const same = prev && prev.sessions_attended === p.sessions_attended && prev.games_played === p.games_played && prev.wins === p.wins
    out.push({ ...p, rank: same ? prev.rank : out.length + 1 })
    prev = out[out.length - 1]
  }
  return out
}

const storeKey = (userId) => `top_players_hidden:${userId || 'anon'}`

/**
 * People the organizer took out of the ranking, remembered on this device.
 * `meDecided` is set once they include or hide themselves, so the default
 * (the organizer hidden, since they usually play too) applies only once.
 */
export function loadHidden(userId, storage = globalThis.localStorage) {
  try {
    const raw = JSON.parse(storage?.getItem(storeKey(userId)) || '{}')
    return { keys: new Set(Array.isArray(raw.keys) ? raw.keys : []), meDecided: !!raw.meDecided }
  } catch {
    return { keys: new Set(), meDecided: false }
  }
}

export function saveHidden(userId, { keys, meDecided }, storage = globalThis.localStorage) {
  storage?.setItem(storeKey(userId), JSON.stringify({ keys: [...keys], meDecided: !!meDecided }))
}

/** Plain text to paste in a group chat. */
export function shareText(rows, { from, to, sessions }, limit = 10) {
  const head = `🏆 Top players · ${from} to ${to} (${sessions} ${sessions === 1 ? 'session' : 'sessions'})`
  const lines = rows.slice(0, limit).map((p) => `${p.rank}. ${p.display_name} — ${p.sessions_attended} ${p.sessions_attended === 1 ? 'session' : 'sessions'}`)
  return [head, ...lines].join('\n')
}
