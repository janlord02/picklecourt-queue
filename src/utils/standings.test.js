import { test } from 'node:test'
import assert from 'node:assert/strict'
import { unrankedPairs, standingsSections, teamRows, teamName, playerCount, podiumOf } from './standings.js'

// Locked pairs ranked as winners take one spot together (1st = Juan + Pedro,
// 2nd = the next team), not 1st Juan / 2nd Pedro.
const p = (id, name, partner, pname, w, l, g = null) => ({ player_id: id, display_name: name, locked_partner_id: partner, locked_partner_name: pname, wins: w, losses: l, games_played: w + l, play_group_id: g })

test('locked pairs fold into team rows', () => {
  // Screenshot case: 1 Jhoy, 2 Tatz (pair), 3 Joane, 4 Nancy (pair), 5 Guia, 6 Shem (pair), 7 Carz (solo)
  const lb = [p(1,'Jhoy',2,'Tatz',7,0), p(2,'Tatz',1,'Jhoy',7,0), p(3,'Joane',4,'Nancy',5,1), p(4,'Nancy',3,'Joane',5,1), p(5,'Guia',6,'Shem',4,2), p(6,'Shem',5,'Guia',4,2), p(7,'Carz',null,null,3,3)]
  const rows = standingsSections(lb)[0].rows
  assert.deepEqual(rows.map(teamName), ['Jhoy + Tatz','Joane + Nancy','Guia + Shem','Carz'])
  assert.deepEqual(rows[0].member_ids, [1,2])
  assert.equal(playerCount(rows), 7)
  const pod = podiumOf(rows)
  assert.deepEqual(pod.map(e => [e.place, teamName(e.row)]), [[2,'Joane + Nancy'],[1,'Jhoy + Tatz'],[3,'Guia + Shem']])
  // Partner not in the ranked list (left / unranked) stays a single row.
  assert.deepEqual(teamRows([p(1,'Ana',9,'Ben',3,0)]).map(teamName), ['Ana'])
  // Groups: teams fold inside each group.
  const g = standingsSections([p(1,'A',2,'B',2,0,10), p(3,'C',null,null,1,1,11), p(2,'B',1,'A',2,0,10)], [{id:10,sort_order:0},{id:11,sort_order:1}])
  assert.deepEqual(g.map(s => s.rows.map(teamName)), [['A + B'],['C']])
  // No locked pairs: unchanged order.
  assert.deepEqual(teamRows([p(1,'X',null,null,2,0), p(2,'Y',null,null,1,1)]).map(r=>r.player_id), [1,2])
})

test('by default locked pairs are not winners: listed once as "not ranked"', () => {
  // Option off: the API sends no locked pairs in `leaderboard`, only in
  // `leaderboard_unranked`, so the standings have no teams at all.
  const rows = standingsSections([p(7, 'Carz', null, null, 3, 3)])[0].rows
  assert.deepEqual(rows.map(teamName), ['Carz'])
  const unranked = unrankedPairs([p(1, 'Juan', 2, 'Pedro', 7, 0), p(2, 'Pedro', 1, 'Juan', 7, 0)])
  assert.deepEqual(unranked.map((u) => u.names), ['Juan + Pedro'])
})

test('players left off the leaderboard list on their own, pairs stay pairs', async () => {
  const { hiddenPlayers } = await import('./standings.js')
  const rows = [
    p(1, 'Juan', 2, 'Pedro', 7, 0), p(2, 'Pedro', 1, 'Juan', 7, 0),
    { ...p(3, 'Ana', null, null, 3, 1), leaderboard_hidden: true },
    { ...p(4, 'Ben', null, null, 2, 2), leaderboard_hidden: true },
  ]
  assert.deepEqual(unrankedPairs(rows).map((u) => u.names), ['Juan + Pedro'])
  assert.deepEqual(hiddenPlayers(rows).map((u) => u.names), ['Ana', 'Ben'])
})

test('win rate, ranking rule and tiebreak note', async () => {
  const { winRate, rankingRule, tieBreakNote } = await import('./standings.js')
  assert.equal(winRate({ wins: 12, games_played: 15 }), '80%')
  assert.equal(winRate({ wins: 0, games_played: 0 }), '')
  assert.equal(rankingRule('score'), 'Most wins · then more games · then point difference · then time on court')
  assert.equal(rankingRule('win_loss'), 'Most wins · then more games · then time on court')
  const mins = (m) => `${m}m`
  const rows = [
    { wins: 8, games_played: 13, point_diff: 20, minutes_played: 90 },
    { wins: 6, games_played: 12, point_diff: 5, minutes_played: 80 },
    { wins: 6, games_played: 12, point_diff: -3, minutes_played: 78 },
    { wins: 5, games_played: 15, point_diff: -9, minutes_played: 99 },
  ]
  assert.equal(tieBreakNote(rows, 0, 'score', mins), '')
  assert.equal(tieBreakNote(rows, 1, 'score', mins), '+5 pts')
  assert.equal(tieBreakNote(rows, 2, 'score', mins), '-3 pts')
  assert.equal(tieBreakNote(rows, 2, 'win_loss', mins), '78m on court')
  assert.equal(tieBreakNote(rows, 3, 'win_loss', mins), '')
  // Same wins, games and points: time on court decided it, so it's shown too.
  const level = [
    { wins: 6, games_played: 12, point_diff: 4, minutes_played: 80 },
    { wins: 6, games_played: 12, point_diff: 4, minutes_played: 70 },
  ]
  assert.equal(tieBreakNote(level, 0, 'score', mins), '+4 pts · 80m on court')
  assert.equal(tieBreakNote(level, 1, 'score', mins), '+4 pts · 70m on court')
})
