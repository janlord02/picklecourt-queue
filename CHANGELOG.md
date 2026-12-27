# Changelog

All notable changes to the PickleCourt Queue (queuing) app. This project isn't
formally versioned yet (pre-1.0), so entries are grouped by month. Newest
first.

## 2026-12

- **Quick-pick scores** — in **Score** sessions the result sheet (End match / Edit result) lets the organizer pick the winning team, then tap the final score: 11–0 … 11–9. **Game to 11 / 15 / 21** switch (remembered on the device), win by 2; longer games (12–10…) are still typed in. A tap only fills the score boxes; **Save result** confirms (`src/utils/quickScore.js` + tests).

- **Score sessions: time on court breaks ties after point difference** — matches the backend ranking. The session and Live page hint reads "Ties on wins go to point difference, then time played"; the ranking rule ends "· then time on court"; on the TV standings, players also level on points show the minutes too ("+4 pts · 80m on court").

- **TV final standings: more details** — after a session ends, the TV board shows how it's ranked under **Final standings** ("Most wins · then more games · then time on court", or "point difference" for score sessions), win % for every player (podium "15 games · 80% won", a % column in the list), and a tiebreak tag only on players level on wins and games (minutes on court, or point difference like "-8 pts"). The right-hand columns line up. Ratings stay off the public board. `winRate`, `rankingRule`, `tieBreakNote` in `src/utils/standings.js` (+ tests).

- **Top players report** — Sessions → **Top players** ranks who joins the organizer's open play most often: This month, Last month, Last 3 months, This year or a custom range (and a venue filter for organizers with several). Ranked by sessions attended, then games, then wins (ties share a rank; top 3 get gold / silver / bronze), with games, W–L and the last date played. A player counts once per session they checked in to or played in. 👁 hides someone from the ranking — e.g. the organizer or co-hosts who also play — and the rest move up; hidden players are listed with **Show**. The organizer starts hidden ("You" tag). The hidden list is remembered per organizer on the device. **Copy top 10** copies a short list for a group chat. Needs the backend's `GET /play/reports/top-players`.

- **Courts tab: grid on wider screens** — 3 courts per row from 1100px, 2 from 700px (tablets), 1 on phones. The session page can be up to 1240px wide (was 760px); Queue, Players, Board and Recent results stay 728px and centred. Cards in a row share a height with their buttons lined up at the bottom.

- **Unlocked pairs and the leaderboard** — unlocking a pair that already played together asks whether they're ranked now that they play on their own: **Keep off the leaderboard** (default — their pair wins don't push them up) or **Rank them**. No question when they never played together or locked pairs are already ranked. Any player's ⋮ menu has **Leave off the leaderboard** / **Put back on the leaderboard** (e.g. a coach filling in); they keep queuing and playing. The Players tab tags them **Not ranked**, and the Board and the TV's final standings list them under "Left off the leaderboard · not ranked". Needs the backend's `leaderboard_hidden` (run `php artisan migrate`).

- **Skill levels: Low and High** — every level has a Low and a High step: Low Beginner 2.0 · High Beginner 2.25 · Low Novice 2.5 · High Novice 2.75 · … · Low Expert 5.0 · High Expert 5.5+. Used everywhere a level is picked (add player, add group, guest join, Edit skill level). Quarter ratings show exactly (2.75, not 2.8; `formatRating`). Existing ratings don't change — 2.5 now reads "Low Novice".

- **Recent results: Show all** — the Courts tab's Recent results showed only the latest 5; a **Show all (N)** link under the list expands it in place and **Show less** collapses it. Every row keeps its Edit result button.

## 2026-11

- **Locked pairs rank as one team** — locked pairs are still left out of the winners by default (listed as "Locked pairs · not ranked"); this only changes sessions where the organizer turned on the "Rank locked pairs" option. With it on, a fixed pair took two places (1st Juan, 2nd Pedro — partners), pushing the real 2nd team down. A ranked locked pair now takes one spot together: 1st = Juan 🔗 Pedro, 2nd = Karl 🔗 Paul. Applies to the Board (organizer + player Stats), the TV's final standings and the recap image (team names on two lines on its podium). The player count still counts both partners; your own team is bolded for either partner. A partner who left or isn't ranked keeps a single row. Files: `src/utils/standings.js` (`teamRows`, `teamName`, `playerCount`), `SessionLeaderboard.vue`, `recapImage.js`. Tests: `src/utils/standings.test.js` (`npm test`).

- **Standings show games played** — every row on the Board, the podium, the TV's final standings and the shared recap image now show how many games the player played ("5 games · 80% · 12m"). With the same wins, the player who played more games now ranks higher (backend change), so players can see why they're placed where they are.

## 2026-10

- **Header: Demo chip** — a lime **Demo** chip in the player header opens the queue app demo video on YouTube (https://youtu.be/YvRQUnGxRko) in a new tab; icon-only on small phones while the live-session pill is showing.
- **Courts run themselves: court referee links** — new **Courts** button in the tournament console lists every court (playing M12 / M15 up next / Free) with a **referee link** to copy (`/tournaments/:id/court/:court`) and a **Score** button. A referee opens their court's link once: it finds the match on that court, or gives the court the next match that can be played, and opens scoring. When the match ends, **Next match on Court N** gets the next one. If nothing can be played yet (every possible team is still on another court) the court screen says so and checks again by itself as matches end. New `pages/tournament/CourtPage.vue`; the referee screen has a court mode (`?court=`).
- **Fill free courts** — on the Matches tab (and in the Courts sheet) the host can give every empty court its next match in one tap. Earliest match first across divisions; a team is never put on two courts or on a court while it's still playing.
- **Sample teams (testing)** — **Teams tab → Sample teams** fills a division with made-up teams (realistic Filipino names, random ratings, seeded best first; teammates never share a first or last name). Default count fits the format (16 for pools → playoff, 8 single elimination, 6 round robin / double elimination). Lets a host try the whole flow — pools, courts, referee scoring, playoff — without typing teams.
- **Redo playoff** — under the playoff bracket (Standings tab), rebuilds the playoff from the final pool standings with the current settings, e.g. after turning on the bronze match too late. Only before a playoff match starts; pool results stay. The Courts and Board header buttons now have accessible names on phones (they're icon-only there).
- **Tournament formats in the order clubs use them** — per coach feedback, the division form lists **Pools → playoff** (tagged *Most common*; its caption now says the playoff is single elimination with crossover quarterfinals), then **Single elimination**, **Round robin**, and **Double elimination** last, tagged *Mini tournaments*. Picking double elimination shows what it costs (about 2 × teams − 1 matches vs teams − 1 for single elimination, with the real numbers once the division has teams). Single/double elimination icons fixed (the old names don't exist in the icon set and showed blank).
- **Crossover playoffs (pools → playoff)** — for the common club format (e.g. 20 teams in 4 pools of 5, everyone plays their 4 pool games, top 2 advance): division settings now have **Playoff pairing** — **Crossover** (default: each pool winner plays another pool's runner-up, A1 v C2 · B1 v D2 · C1 v A2 · D1 v B2; with 2 pools A1 v B2 · B1 v A2) or **By record** (the old behaviour, best v worst) — and, for crossover, **Fixed bracket** (two teams from one pool can only meet in the final) or **Random draw** (semifinal pairings drawn when the playoff starts, shown in the bracket right away). The hint says when crossover doesn't fit (needs the top 2 of 2, 4, 8 or 16 pools) and the playoff falls back to by-record. The division summary and the Standings tab show the plan ("Playoff: A1 v C2 · B1 v D2 · …"). **Paste teams straight into pools**: start a line with `A:` / `Pool A:` / `Bracket A:`; lines without one are spread by seed.
- **Tournament TV live monitor** — `/t/:code/tv`, made for a TV at the venue (open it from the console’s **Board** dialog → **Open TV monitor**, or **TV mode** on the public board). Top: one tile per court with the live match (division, round, both teams, big live score, serving dot, games, the call “4-2-1”, game N of M), else the next match assigned to that court, else **Open**. Below: a spotlight that rotates every 15 s through each division’s **standings**, **bracket / playoff** and **winners** (podium), scaled to fit the screen (no scrolling on a TV; bracket sections sit side by side). Clock, QR + code for phones, full-screen button, and a screen wake lock. Live via the same `tournament.{code}` channel. New `pages/tournament/TournamentMonitorPage.vue`, `monitorUrl()` in `utils/publicUrl.js`.
- **Bracket arrows** — brackets (console, public board, TV) now draw the flow from each match into the slot it feeds: **solid teal** once the winner has moved on, **dashed grey** for paths still to be played, **animated red** out of a match that’s live. Slot A enters the top half of the next card, slot B the bottom. Drops from the winners bracket into the losers bracket keep their “Loser of M6” label instead of a long cross-bracket arrow; byes and unneeded matches get no arrow. `BracketView` measures the cards (redraws on resize and on every score) and works inside the TV monitor’s scaled view. Match cards and standings now set their own text color so they read on dark screens.
- **Tournaments (beta, super admins only)** — new **Tournaments** entry on the organizer Sessions page (shown only to super admins until release) → `/organizer/tournaments`. A tournament has courts and one or more **divisions** (singles or doubles), each with a format: **Pools → playoff**, **Round robin**, **Single elimination** (top seeds get the byes, optional bronze match) or **Double elimination** (losers bracket, grand final + reset). Hosts paste teams (“Ana / Ben, 4.0” per line), seed them (by rating, random draw or up/down), make the bracket, then run **Matches** (live / up next / waiting / finished, warns when a team is still on court): assign a court and referee, **enter or correct a result**, or give a **walkover**. Pool standings (W-L, games, point diff; top N highlighted) and a **Start the playoff** button when pools finish; podium when a division ends. Game settings per division: to 7/9/11/15/21, win by 1/2, best of 1/3/5, side-out or rally scoring, longer final. **Hosts & referees** are added by email; referees only see scoring. New `TournamentsPage`, `TournamentPage`, components `tournament/MatchCard`, `BracketView`, `PoolStandings`, `utils/tournament.js`, `api/tournament.js`.
- **Referee scoring screen** — `/tournaments/:id/matches/:matchId/score`, full screen for court-side phones: pick who serves first, then tap the team that **won the rally** (same for singles and doubles). The server applies pickleball rules — side-out scoring with server 1/2 and the **0-0-2** start, or rally scoring — and shows the **call** (“4-2-1”), who is serving, games won, and **Switch ends** at 6 in the deciding game. **Undo** (also re-opens a match point tapped by mistake), **Fix score**, swap sides on screen, and **Next up** after the match. Two phones on one match can’t double-count a rally (stale taps are refused and the screen catches up).
- **Public tournament board** — `/t/:code` (no sign-in, share from the console’s TV button): on court now, up next, standings, brackets and results per division, live via the `tournament.{code}` channel with polling fallback (`useTournamentRealtime`; `pollTick` / `watchResync` are now exported from `usePlayRealtime`).
- **New session has the same settings as Edit session** — the **New open play session** form now also has **Let guests join from the QR** (on by default) and **Include locked partners in the winners** (off by default) under Results, saved with the session (`config.guest_self_join`, `config.rank_locked_pairs`). Before, only Results was there and the other two had to be changed afterwards in Edit session.
- **Smart queue = who really plays next** — in Smart sessions the Queue tab now lists players in the order Smart will call them, grouped under **Next game**, **Game 2**, … and **Later**, so whoever is #1–4 in their group is the next game (the court calls exactly them). Players see **You're in the next game** / **You're in game N of your line** under their number (account and guest screens), and the TV board shows the same headings. Screens also refresh about once a minute while open (`usePlayRealtime`), because Smart's wait-time rules shift as minutes pass. New `utils/queueGames.js`.

- **Players who left aren't winners** — anyone who played but then **checked out**, got **injured** or was marked **no-show** drops out of the standings and podiums (Board tab, player Stats, TV final standings, recap image) and is listed under **"Left the session · not ranked"** with their record and group. Check them in again and they're ranked again. Store exposes `leaderboardLeft`; `SessionLeaderboard` gets a `left` prop.

- **Group add shows example names** — the empty "Names — one per line" box now shows a sample list (Juan Dela Cruz, Maria Santos, Pedro Penduko, Ana Reyes). The label stays on top (`stack-label`); before, it covered the placeholder until you tapped the box.
- **Add players: one, a group, or from history** — the Players tab's **Add players** button opens a sheet with three tabs (new `AddPlayersSheet` component). **One player** is the form as before. **Group**: paste or type names, one per line; it shows "4 players will be added" with a chip for each name, removes repeated names and numbering/bullets copied from chats ("1.", "-", "•"), and lets you set one skill level for everyone (or leave it for later), the group and check-in. **History**: search and tick people from your earlier sessions (name, level, sessions played, last date; anyone already in this session is greyed out), or Select all, then add them in one go with their last skill level (account holders stay linked). Afterwards a notice says how many were added and which were skipped and why (already in the session, session full). New `bulkAddPlayers` / `getPlayerHistory` in `api/openPlay.js`.

- **Win / loss results (new default)** — ending a match now asks **"Who won?"** with one big button per team (players' names on it), so one tap records the result. Prefer scores? Tap **Enter the score instead** for that game, or set **Results: Score** for the whole session in **Edit session** or when creating a session (new *Results* switch: Win / Loss · Score; saved as `config.result_mode`). Editing a result works the same way (the current winner is highlighted). Games without scores show **W–L** / **L–W** (in team order) in Recent results, the Game log and the player Stats page, with the winners in bold. In win/loss sessions the standings show **time played** next to the win rate (it breaks ties on the record) and the player sheet shows a **Time played** tile instead of Avg diff. New helpers `resultText`, `formatMinutes` and `RESULT_MODE_OPTIONS` in `utils/format.js`; `scoreMatch` / `amendMatch` now take a result object.

- **Locked partners aren't winners by default** — players with a locked partner are left out of the standings and podiums (Board tab, player Stats, TV final standings, recap image) and listed under **"Locked pairs · not ranked"** (one line per pair with their record and group). New toggle in **Edit session**: *Include locked partners in the winners* (off by default; saved as `config.rank_locked_pairs`) ranks them like everyone else again. New `unrankedPairs` helper in `utils/standings.js`; store exposes `leaderboardUnranked`.
- **Winners per court group** — when a session uses court groups (e.g. Beginner / Novice), the standings are split by group, each ranked on its own with its own 🏆🥈🥉; players without a group come last under "No group". Sessions without groups look the same as before. Applies to the organizer's **Board** tab and the player **Stats** leaderboard (`SessionLeaderboard`), the **TV final standings** (one column per group, each with its own podium) and the **recap image** (one card per group, top 5 + "N more"). New `utils/standings.js` (`standingsSections`, `podiumOf`).
- **Invite players shows the QR code again** — the share dialog is loaded on demand and mounts already open, so its "draw when opened" watcher never fired and the QR box stayed empty. The QR is now drawn as soon as the canvas exists (and on the dialog's `@show`, and when the code changes), so it appears on first open too; Save QR image works again.
- **Player sheet shows the skill level, not "(organizer)"** — the rating line read like "2.0 (organizer)". It now shows the level name and, separately, who set it in plain words: "2.0 · Beginner · set by organizer", "· self-rated" or "· estimated"; unrated players show "Not rated yet". New helpers `ratingLevelName` / `ratingSourceLabel` in `utils/ratings.js`.
- **Court segregation groups** — split a session by level (e.g. Beginner on Courts 1–2, Novice on 3–5). Organizer: *⋮ → Groups & courts…* to add, rename or delete groups, change a group's color (tap the swatch) and assign each court to a group or *Open (anyone)*, with hints when a group has no court or when ungrouped players have no open court. *Set group…* in a player's menu (a locked partner moves with them) and a *Group* picker in *Add player*. A new `GroupChip` (group color + name) appears on every screen: court cards (*Open* tag for open courts), queue/players/sidelined rows, leaderboard, hand-pick and replace lists, the player's queue card ("#1 · Beginner line") and match lineup, the guest page and the TV board. The Queue tab and the TV board's waiting list split into one lane per group, each numbered on its own and labelled with its courts. The chip is the group's color as a pill with its name (solid on the TV board); in a mixed game on an open court, grouped players get a small name pill.
- **Status pills instead of dots** — court status (*Playing*, *Free*, *Up next*…), player status, session status and *Live* are now tinted pills (no leading dot) on the organizer console, player screens, sessions list and the TV board. Same colors as before.
- **Store-submission fixes (from the Store Submission Kit review)**
  - **Capacitor 8 / Android API 36:** native shell upgraded from Capacitor 7 to 8 (`cap migrate`): Android `compileSdk`/`targetSdk` 36 (Google Play requires API 36 since 31 Aug 2026), minSdk 24, Gradle 8.14.3, AGP 8.13; iOS deployment target 15.0 with the UIScene lifecycle (`SceneDelegate.swift`). Plugins bumped to v8 (app, haptics, keyboard, splash-screen, status-bar). Building now needs **Node 22+** and **Java 21** (Android Studio's bundled JBR).
  - **Android edge-to-edge:** Android 15/16 ignore status-bar colours, so Android uses the core `SystemBars` API (light icons; `insetsHandling: css`) and the dark header pads itself under the status bar. iOS keeps `StatusBar`.
  - **Privacy policy + account deletion pages in the app:** new public `/privacy` and `/delete-account` (`LegalPage.vue`) with the store-kit wording (adds guests' optional mobile number). Linked from Profile (signed in and out) and the sign-up screen ("By creating an account you agree to our Privacy policy"). The "Own a court?" banner is hidden on these pages.
  - **Deploy guide:** store URLs (`openplay.picklecourt.ph/privacy`, `/delete-account`), Xcode 26 / macOS Sequoia 15.6+ requirement, Node 22 + Java 21, Android edge-to-edge note, and that "you're up" alerts in the store app work while the app is open (locked-phone alerts need push notifications later).
- **Super admin: own sessions by default, "All sessions" toggle** — the organizer Sessions page (`/organizer`) used to list every session on the platform for a super admin. It now shows only the sessions they organize; an **All sessions** toggle (remembered for the tab) lists every session with its business name and a **Business** filter.
- **Native app feel, iOS/Android builds, free forever, in-app account deletion** — the app is now **PickleCourt Queue** everywhere (title, home-screen name, splash, store bundle `ph.picklecourt.queue`).
  - **Native shell (Capacitor 7):** `@capacitor/{core,app,haptics,status-bar,splash-screen,keyboard}`; `src/utils/native.js` + `boot/native.js` set the dark-green status bar, native keyboard resize, Android back button (back, or exit on home / sessions / login), refresh on resume, and hide the splash. New opaque app icon and dark-green splash with the PickleCourt mark (regenerated for Android + iOS via `@capacitor/assets`); `ITSAppUsesNonExemptEncryption=false` in `Info.plist`.
  - **Links work inside the app:** share links, join QR (console + TV board) and the reset-password email use `VITE_PUBLIC_APP_URL` (default `https://openplay.picklecourt.ph`) inside the native app instead of `localhost` (`utils/publicUrl.js`).
  - **Native UI/UX:** new signed-out welcome screen (photo hero, "100% free — forever, for everyone", Create free account / Log in, join-by-code as guest, organizer card using the marketing illustrations as small WebP files); page transitions, press feedback, no tap highlight / rubber-band, safe-area padding (notch + home bar), 56px bottom tab bar with active pill + tap-again to scroll to top, rounded bottom sheets (tall sheets for long forms), 44px touch targets, pull-to-refresh and skeleton loaders on home, play, guest, sessions and console, friendlier empty states, haptics on key actions.
  - **Performance:** the console no longer re-renders every second (each court timer ticks on its own via `CourtTimer`); court/player lookups use maps instead of repeated list scans; the TV board ticks every 10 s; the QR and recap-image libraries and the Share dialog load only when used; unused `mdi-v7` and `material-icons` fonts removed (CSS ~541 KB → ~250 KB).
  - **Free forever:** Profile plan reads "100% Free — free forever, for everyone" (was "Early access").
  - **Delete account:** Profile → Delete account (password confirm) — required by Apple and Google.
  - **Deploy guide:** `docs/MOBILE_DEPLOY.md` — step-by-step iOS + Android publishing for first-timers, with costs.

- **Guest self-join (with organizer approval), session history & duplicate, CSV export, undo, installable app**
  - **Guest self-join:** logged-out visitors on a join link see **Log in to join** or **Join as guest (no account)** (hidden when the organizer turns it off). A guest enters name + optional mobile + skill level; their phone keeps a private token (`play_guest_tokens`) and opens **My spot** (`/guest/:code`, `GuestPlayPage`): "Waiting for the organizer to approve you" → queue position / up next / "You're up!" takeover with I'm ready, check in / break / check out, the same "you're up" alerts + keep-screen-on as members, session ended/cancelled states, and a declined screen that survives a refresh. Signed-in users can **Move my games to my account**; others get **Create account** (returns to their spot).
  - **Organizer approvals:** a highlighted "N guests want to join" card at the top of the console (any tab) with **Approve** (checks them straight into the queue) / **Decline**; same actions in the player ⋮ menu (Decline confirms); "Needs approval" status chip; **Let guests join from the QR (you approve each one)** toggle in Edit session (`config.guest_self_join`).
  - **Sessions list:** **Live / Upcoming / Past** tabs (opens on Live when something is live) and **Duplicate** per session (new date/time/name; copies format, courts and settings — not players).
  - **Export CSV** (players, games) from the console ⋮ menu — also on ended sessions.
  - **Undo** toast (6 s) after check-out / no-show / injured (reinstates) and after cancelling a waiting match (re-stages the same teams on the same court).
  - **Installable:** `manifest.webmanifest` (standalone, theme colour, 192/512 + maskable icons rendered from the 1000px PickleCourt mark), sharper 180px apple-touch-icon, iOS web-app meta.
- **Audit fixes: courtside reliability, player alerts, TV kiosk, session lifecycle** — from the queue-app audit (backend counterpart in the backend changelog).
  - **Never silently stale:** screens refetch when the phone wakes / tab becomes visible, the device comes back online, or the socket reconnects (`usePlayRealtime` `watchResync`); requests time out after 15 s instead of spinning forever; organizer console + player page show an "offline / last updated" banner with Retry (`SyncStatusBanner`); the store tracks `lastSyncedAt`.
  - **Console safety:** per-court busy guard so a double tap on Call / Start / Cancel can't fire twice; one-at-a-time guard on the edit-teams / replace / choose / partner-lock / rename sheets; **Cancel** on a waiting match and **Check out / No-show / Injured** now ask to confirm; the console leaves with a message if you're removed as host or the session is deleted (was a blank page).
  - **Session lifecycle:** **Go live** for draft sessions too; **Cancel session** (⋮ menu, confirm); **Reopen** an ended session within 24 h; edit hidden on ended/cancelled sessions; session forms validate end-after-start, max players 2–200 (not below current players), no past dates on create; create form resets; **Organize as** selector (incl. *Personal*) when you belong to a business/club.
  - **Share:** new **Invite players** button in the console — join QR, code, link with Copy / Share / Save QR image (`ShareSessionDialog`).
  - **Unpaid** tag on players from booking-app events who haven't paid (Players + Queue tabs).
  - **Player:** "you're up" chime + vibration + system notification when backgrounded, enabled by a tap (Turn on alerts / Check in), and an opt-in **Keep screen on** (screen wake lock) (`utils/calledAlert.js`); missed calls alert after the phone wakes; **Session ended** (record + leaderboard) and **Session cancelled** screens; retry card instead of a blank page when loading fails.
  - **Join / home:** join page distinguishes not-found vs connection error (Retry), not-open-yet / ended / cancelled, and shows **Full** before tapping; joins send the session code (now required for unlisted sessions); times show HH:MM; code box ignores spaces; empty home offers **Host your own open play**.
  - **TV board:** cancelled / deleted session screens (no more "Scan to join" on a dead session), QR only while joinable, "Reconnecting… last updated" badge, **full-screen** button, screen kept awake, nightly self-reload, "+N more waiting", draft shows "starting soon", voice button labelled; slower safety poll (realtime handles the rest). Display names are now "First L." from the API.
  - **Accounts:** logout / switching account via a handoff link forgets the previous user's session, business and socket; expired handoff links sign out and say so; 401s clear in-memory login too; `/login?redirect=` is honoured when already signed in; **Reset password** page (`/reset-password`) — forgot-password emails now link back to this app; register validates mobile; organizer copy fixed.
  - **Deploys:** an old open tab that hits a missing lazy-route file reloads once instead of going blank.
- **SEO & link previews** — `index.html` now carries fixed SEO for PickleCourt Queue: title "PickleCourt Queue — Pickleball Open Play & Matchmaking App", description, keywords, canonical, full Open Graph + Twitter tags with a new **1200×630 share image** (`public/og-image.png`: "Open play, organized." with a live-courts board), and `WebApplication` structured data. New 180×180 `apple-touch-icon.png` (was the 128px favicon). Per-screen document titles (e.g. "Session console · PickleCourt Queue", "Join open play · PickleCourt Queue"). Crawlers routed to the backend get the matching values (incl. session-named join-link previews) from `QueueAppSeo` — keep the two in sync.
- **Locked pairs on the boards** — client question: "what if the winner is locked in partner, how does it look on the board?"
  - **Winners/Challengers now follow the pair.** The TV board's two W/L columns and the organizer's Winners/Challenger tags decided per player, so a winner locked to a fresh walk-in showed under *Winners* while their partner showed under *Challengers* — but the engine plays them together from the challengers pool. Both now use the engine's rule (winners only if both partners won), via the new `src/utils/pairs.js`.
  - **🔗 pair marker on courts and standings.** Court cards (organizer `MatchTeams` and the TV) join a locked pair with a link icon instead of "·" / "+"; the leaderboard (organizer Board tab, player Stats, TV final standings) shows a partner pill under each partnered player's name. Players still rank individually.
  - TV W/L columns: the player's own name keeps priority over the partner pill (the pill shrinks instead of squeezing the name to one letter).
- **Fix: phone auto-zoom when tapping an input** — on iPhones, Safari zoomed the page in whenever an input was focused (login, search, every form), because Quasar's field text is 14px and iOS auto-zooms anything under 16px. A global rule in `src/css/app.scss` sets input/textarea/select text (incl. `.q-field__native` / `.q-field__input`) to 16px on touch devices only (`(hover: none) and (pointer: coarse)`); desktop keeps 14px, and pinch-to-zoom is left enabled (no `maximum-scale` / `user-scalable=no`).
- **Edit a player's skill level in a session** — the organizer's ⋮ player menu (Courts / Queue / Players tabs of `/organizer/sessions/{id}`) gains **Edit skill level** (caption shows the current rating, e.g. "Now 2.8"). It opens a picker with the standard levels used by Add player (2.0 Beginner … 5.0+ Expert), preselecting the closest level to the player's current rating, and saves via `PATCH /play/sessions/{id}/players/{playerId}` `{ rating }` (stored with `rating_source = organizer`). Available in any player state; a change mid-game only affects matchmaking from the next match. New `updatePlayerRating()` in `src/api/openPlay.js`. No backend change — the endpoint already accepted organizer ratings.
- **Players tab: search + "Not checked in" filter** — the organizer session console (`/organizer/sessions/{id}`, `LivePage`) Players tab gains a **Search player name** box (case- and accent-insensitive, e.g. "jose" finds "José") and a **Not checked in (N)** chip that narrows the list to registered players who haven't arrived yet, so hosts can find someone fast for check-in or any other player action. Shows "X of Y" while filtering and a "No players match" empty state.
- **Dev defaults point at the API on :8003** — `VITE_API_URL` in `.env.example`, the `axios` boot fallback, the `quasar.config.js` devServer `/api` proxy target (Capacitor live reload) and the `quasarEnv` comment now default to `http://localhost:8003` instead of `:8000`, matching the booking frontend and the backend `APP_URL` (port 8000 on the dev machine is no longer this backend). Quasar inlines `VITE_*` when `quasar dev` starts, so after editing `.env` **restart the dev server** or it keeps calling the old port.

## 2026-09

- **Production build config (`.env.production`)** — added a production env file for the queue app (it previously had none, so a `quasar build` inherited the localhost dev `.env` and broke every request + the websocket in production). Sets `VITE_API_URL=https://api.picklecourt.ph` (mirrors the booking frontend's prod build) and a production Reverb block (TLS/443); the prod `VITE_REVERB_APP_KEY`/`VITE_REVERB_HOST` are left as TODOs to fill from the production backend — realtime safely falls back to polling until they're set. The local dev port (`quasar.config` devServer `9101`) is dev-only and never affects production, which is served on `openplay.picklecourt.ph`.
- **Live board: PickleCourt branding + "Own a court?" promo** — the TV/kiosk board (`DisplayPage`) gains a new `DisplayPromo` bottom footer: a **PickleCourt logo button on the left** and a centered **"Powered by PickleCourt"** that links to picklecourt.ph. The logo opens a lead-gen pop-out card ("Own a court? List your court on PickleCourt PH" → Request a Free Demo, picklecourt.ph) which also auto-opens a few seconds after load; while the card is open the footer logo button hides, and it reappears (to re-open the card) once dismissed. The footer is fixed at the bottom on desktop; on mobile/narrow boards (≤800px) it sits in normal flow at the bottom of the page instead of floating over the content.
- **Live board: real "On deck" + format-aware waiting list** — the TV/kiosk board (`DisplayPage`) now marks the true next game: any court whose match is **staged/called** (not yet playing) gets a glowing **ON DECK** badge — accurate for every format, because the engine has already resolved the correct pool/balanced teams onto that court. The waiting aside is renamed honestly (**"Up next"** only for FIFO, **"Waiting"** otherwise, since Smart re-orders by priority and Winners & Losers pulls from a pool, so "top of the list" isn't literally next). For **Winners & Losers** the aside now splits into two feeder columns — **Winners** and **Challengers** — matching how courts actually fill. Frontend-only; uses fields already in the display payload.
- **Manual match — "Choose players"** — during the **first roll-out** (before any game has finished), each free court shows a **Choose players** button beside **Start next** (organizer console → Courts). It opens a sheet to hand-pick the opening match (tap players in order, showing wait time, locked-partner and Winners/Challenger tags) instead of the auto-suggest engine, with a live match preview and a one-tap **Swap** that cycles the three doubles pairings. Once the first game completes it disappears — later rounds fill via auto **Start next**. Works for all session formats — the format only steers *auto* matchmaking; a manual match stages exactly who you pick (`created_by: 'manual'`). Skipping longer-waiting players surfaces the same "review before continuing" advisory (with their wait times).
- **Live board shows lock-in & Winners/Challenger** — the TV/kiosk board's **Up next** list (`DisplayPage`) now mirrors the console Queue tab: a locked-partner pill (with the partner's name) and, in Winners & Losers sessions, a Winners/Challenger pool tag on each waiting player.
- **Replace-player dialog shows lock-in & pool tags** — the "Who's coming in?" candidate list (Replace a player…) now shows the same locked-partner and Winners/Challenger indicators as the Queue tab, so you don't accidentally split a locked pair when subbing.
- **"Review before continuing" now shows wait times** — the fairness override dialog's queue-jump warning lists each longer-waiting player with how long they've waited (e.g. "3 waiting players have been waiting longer than Dee (2m): Ana (18m), Ben (15m), …"), so the call is made with the numbers in view.
- **QR landing: prominent live-board button + no double check-in** — the join page (`/join/:code`) now makes **View live board** a real button (was a faint grey link), and when a signed-in player who's *already checked in* scans the QR again it drops the "Check in" button entirely — showing "You're already checked in" with **View live board** / **Go to my queue** instead — so re-scanning can't duplicate their name. (Relies on the backend `already_joined` flag.)
- **Edit a guest's name** — the player action menu (session → Players) gains an **Edit name** action for guest players (a quick prompt). It's shown grayed out with a "From account" caption for registered users, whose name comes from their account.
- **Host invitations: labeled button + validation fix** — the organizer console's invite-host control now shows an icon **+ "Host"** label (was icon-only), and its email field no longer flashes "Email is required" after a successful invite (validation is reset when the field clears).
- **Host invitations — invite & accept** — organizers can add a co-host to a
  queue session by email: an **Invite host** button in the console header
  (`LivePage`) opens a sheet to invite and to see/remove current hosts. The
  invited person accepts from a new **Host invitations** section on their
  profile (`/me`), or via the emailed **`/invite/:token`** landing page — which
  funnels a not-yet-registered invitee through sign-up (with the invited email)
  then straight back to accept. On accept they're taken to the organizer console
  for that session and get full control (matchmaking, courts, scoring) of that
  one session. New `InviteAcceptPage.vue`; API helpers in `src/api/openPlay.js`
  (`listSessionHosts`/`inviteSessionHost`/`removeSessionHost`,
  `getInvitation`/`listMyInvitations`/`acceptInvitation`/`declineInvitation`).
- **"Own a court?" lead-gen banner** — the queue app gets its version of
  the booking frontend's RegisterCourtBanner: a dismissible card docked
  bottom-right ("OWN A COURT? · List your court on PickleCourt now" with
  a "Request for a Free Demo" button → picklecourt.ph, new tab). Player
  surfaces only — never the organizer console or the venue TV board.
  Dismissal is remembered for 3 days; docks above the bottom tab bar on
  phones, corner on desktop, always under dialogs.
- **Score inputs made fat-finger-proof** — the result dialog now opens at
  0–0 (it used to prefill 11–0, silently recording an 11–0 win if saved
  untouched), the fields accept digits only with a hard two-character cap
  (`mask="##"` + numeric keypad — no "e", minus signs, or 111 typos), and
  focusing a field selects its value so typing replaces the 0. Equal
  scores are rejected client-side before the request.

## 2026-08

- **Anyone can organize — "Organizing as" removed** — the wizard has no
  business/club picker anymore: staff and affiliated club admins get
  their business attached silently (first context option), everyone else
  creates a personal session with zero friction and zero errors. The
  Organizer console link on Profile now shows for every signed-in user
  ("Create and run your own sessions") and the Plan card shows for
  everyone; per-session access stays enforced server-side.
- **Fix: club owners blocked from creating sessions** — the wizard now
  loads `GET /play/organizer/context` and shows an "Organizing as" picker
  covering businesses you staff AND your clubs' approved venue
  affiliations ("Dink Masters · at Paddle UP" when a club has several
  venues); the selection sends the right business_id + club_id. Accounts
  linked to nothing see an explanatory notice instead of the dead-end
  "No business context" error. The picker is properly REQUIRED: submit
  validation ("Pick who you are organizing for"), auto-default that
  survives late context loads, and a disabled Create button when the
  account has no options.
- **Deployment tooling** — `docs/DEPLOY.md` documents the full CloudPanel
  (DigitalOcean) process: DNS, static site + SPA fallback vhost, SSL,
  backend one-time steps (QUEUE_APP_URL, CORS origin, migrations), GitHub
  deploy key, and verification/rollback. `deploy/deploy-queue.sh` is the
  one-command deploy (copy once to /root): clone-or-pull → npm ci →
  quasar build → rsync into the site docroot; first run writes a
  production `.env` template and stops until it's filled in.
- **Plan card is now data-driven** — it checks the business memberships
  carried in the login/handoff payload (`auth.businesses`): members of a
  platform business (i.e., PickleCourt booking subscribers) see a lime
  **100% Free** tag with "Included with {business}'s PickleCourt booking
  subscription — unlimited sessions, forever"; organizer accounts with no
  business (e.g., club admins) keep the teal "Early access · Free" tag.
- **Header pill truncation, live-row icon, Plan card** — the header
  session pill now caps at ~34vw on phones so long names ellipsize
  ("Seeded Op…") instead of crowding the logo. The Profile page's
  current-session row gets a real icon (flash bolt with a pulsing red
  live dot — the bare `.live-dot` had no styles outside `.live-tag`, so
  it rendered invisible). Organizer profiles gain a **Plan** card:
  "Early access · Free — unlimited sessions; businesses subscribed to
  PickleCourt booking keep the queue app 100% free" (client-side
  placeholder until subscriptions ship).
- **"Me" is now "Profile" (everywhere) + richer profile page** — the tab,
  header link and page title all say Profile. The page itself grew up:
  the identity card gains an Organizer/Player role tag and, once you've
  played, an all-time strip (games · record · win rate · sessions from
  `/play/me/stats`); the menu gains a pulsing current-session row (back
  to your queue), a Stats & session history shortcut, and a small brand
  footer line. Sign in / My sessions / Organizer console unchanged.
- **Responsive navigation** — on desktop widths (≥1024px) the player nav
  moves into the header as pill links beside the logo (Home · Play ·
  Stats · Profile, active in lime) and the bottom thumb bar disappears
  (with its reserved page padding); mobile and tablet keep the bottom
  tabs, where the short "Me" label stays.
- **Ended sessions are read-only + recap layout fixes** — once a session
  is ended/cancelled, the console hides every operational control: Fill
  courts, Start next (free courts say "Session over"), Add court, Add
  player, court ⋮ menus and player action menus — only the board, results
  and sharing remain (the backend already refused these; now the UI
  doesn't offer them). The recap image no longer collides with itself:
  the champion's medal/name stack has real headroom (fixed podium band)
  and the canvas height is computed from the content, so long standings
  push the footer down instead of being overprinted by it.
- **Podium layout (2nd · 1st · 3rd) everywhere standings show** — the
  shared `SessionLeaderboard` (organizer Board tab + player Stats) now
  tops the list with a podium: first place tallest in the middle on a
  lime step, silver/bronze beside, then ranks 4+ as the usual rows. The
  share/recap image draws the same podium above its standings list. And
  the TV board turns into a results screen when the session ends: QR and
  courts/queue are replaced by a big FINAL STANDINGS podium + list (the
  header meta switches to "session ended · N games played").
- **End blocked while courts are busy** — pressing End with games still on
  court now shows "Courts still busy: N games are still on court — score
  or cancel each game first" instead of the end-confirm (the backend
  refuses too). Prevents accidentally wiping unscored results; cancelling
  a whole session remains the emergency abort that releases everyone.
- **Shareable end-of-session recap image** — when a session ends, the
  organizer console shows a "Session ended" banner with **Share results**
  (Web Share API — the native sheet on mobile, straight into
  Messenger/Viber/WhatsApp) and **Download** (PNG). The card is rendered
  client-side on a canvas (`src/utils/recapImage.js`): brand header with
  the QUEUE badge, session name/date/games/players, and the final
  standings (medals for the top 3, win % + W–L per player, top 12 with a
  "+N more" line), 1080×1350 so chat apps show it uncropped. No backend
  involved — built from the state already on the page.
- **Stats tab: all-time career + session history** — the tab was
  session-scoped only (every session started you at 0–0, which read as a
  bug once you'd played many nights). Now: an **All-time** card (games,
  W–L, win rate, sessions played, average wait per game) aggregated
  across every session via new `GET /play/me/stats`; the current-session
  block is labeled with the session's name; and a tappable **Session
  history** list (your record per session, newest first) — tapping one
  points the state mirror at it so the leaderboard/recent-games sections
  replay that night. Account holders only by nature — guest rows have no
  user link to follow.
- **Header live-session pill + Home "Your sessions"** — the confusing
  radio-icon + raw join code in the player header became a lime
  pulsing-dot pill showing the session's NAME (tap → Play tab; the radio
  icon read as Bluetooth/nearby broadcast). Home now lists **Your
  sessions** (via `?joined=1`) above the tenant-scoped public browse, so
  the session you're in always appears with a Resume/Open button — even
  when the public browse is empty (localhost, or another business's
  domain) — and joined sessions are no longer duplicated in the browse
  list below.
- **Add courts mid-session** — the Courts tab gains an "Add court" button
  (bottom sheet, name prefilled "Court N+1"): a court that frees up at the
  venue joins the session immediately, shows on every board, and the
  engine proposes matches onto it right away. Backend endpoint existed;
  regression test asserts the new court is open and usable.
- **Cross-app sign-in + responsive TV board** — opening any queue-app URL
  with `?handoff=CODE` (from the booking admin's "Queue app" button)
  redeems the one-time code for a token and lands the admin signed in;
  the code is stripped from the URL. The TV board header now wraps on
  phones — the QR card drops below the title instead of clipping off the
  right edge — with tighter page padding under 600px.
- **Fix: QUEUE badge misaligned on the TV board** — `.display-logo`
  carried a 10px bottom margin inside the centered brand row, so flexbox
  centered its margin-box and the wordmark sat ~5px above the badge. The
  margin moved to the wrapping `.display-brand` row and the badge's 1px
  baseline nudge was removed — the badge now sits dead-center against the
  wordmark everywhere.
- **Winners & Losers pools format** — the format picker (create wizard +
  edit sheet, now shared `src/utils/formats.js`) gains "Winners & Losers
  pools (winners play winners)": winners feed the winners' court, losers
  and new players rotate in on the challenger court, with FIFO fairness
  inside each pool and automatic mixing when a pool can't fill a court.
  Organizer queue rows show a Winners/Challenger pool tag, and "Why this
  match?" explains the pool that formed each game.
- **Frontend audit fixes** — opening an organizer link you can't manage now
  redirects with a message instead of a blank page, and the console no
  longer permanently steals the player-side active-session pointer
  (restored on leave); navigating between two live sessions remounts the
  page (keyed router-view) so actions can't hit the previous session's id;
  "I'm ready" refetches once and reports honestly instead of silently
  no-oping when tapped before the first state load; stale state responses
  can no longer overwrite fresher ones (fetch sequencing); the TV board
  shows a proper "no session found" card for a bad code instead of an
  infinite spinner (and styles the result-pending dot); no-show and
  injured players see an explanation and next step instead of a bare
  status chip; the join-session card no longer flashes during cold start;
  `?redirect=` is sanitized to in-app paths on login/register; expired
  sessions return you to the page you were on after re-login; the voice
  picker re-queries device voices when opened (iOS Safari).
- **Format-change confirm + splash icon handoff** — switching a session's
  match format now shows a confirm first ("Games in progress and called
  matches finish as they are. Up Next matches go back to the queue (wait
  time kept) and will be re-suggested by <new format>."), and on save the
  backend releases staged Up Next matches so the new engine rebuilds them.
  On the splash screen the icon now disappears the moment the wordmark
  finishes loading (it was only a placeholder — showing both was
  redundant).
- **Auth pages redesigned + forgot password + QUEUE badge** — login and
  register were rebuilt as a proper mobile-app shell: dark brand gradient
  page, centered wordmark with a new lime `QUEUE` suffix badge
  (`.brand-badge` — also added to the player header and TV board so the
  app reads "PickleCourt QUEUE" everywhere), tagline, floating white card
  ("Welcome back" / "Create your account") with even `form-stack` rhythm
  (the old `q-gutter-md` spacing was uneven), lime footer links between
  the two pages that preserve `?redirect=`, and the standalone icon
  removed (wordmark only). New "Forgot password?" link opens a reset
  dialog wired to the existing `POST /password/forgot` (neutral
  "if an account exists…" confirmation).
- **Account registration** — the app is fully standalone now: a Create
  account page (`/register`, name/email/mobile/password) signs the player
  in immediately via the existing `POST /register`, linked from the login
  page and the signed-out Me tab. One account works across the queuing and
  booking apps; venue owners who subscribe to PickleCourt see their
  organizer tools appear automatically (roles come from the login payload).
- **"My sessions" chooser replaces "Leave current session view"** — the
  old Me-tab item only cleared the local view pointer and looked like it
  dumped you out of everything. It's now a My sessions sheet
  (`GET /play/sessions?joined=1`): every open/live session you're a player
  in, with your status per session — tap one to open it in the Play tab
  ("Viewing" tag marks the current one), or **Leave** exactly that session
  (a real check-out with a confirm; your games/wait history survive if you
  return). A quiet "Just stop viewing (stay in the queue)" option keeps the
  old view-only behavior.
- **Edit session (inside the live page)** — sessions are no longer
  frozen after creation: a pencil button beside the TV/voice icons opens
  an Edit session sheet (name, date, start/end time, match format,
  max players). Switching format warns that it applies to new matches
  only — games in progress are unaffected. Backend PATCH now also
  accepts `date`/`start_time`/`end_time`.
- **Named skill levels in Add player** — the skill picker no longer shows
  bare numbers: each level has a name and one-line description ("3.5 ·
  Intermediate — consistent rallies, starting to dink and vary pace"),
  rendered as two-line options; the selected value shows "3.5 ·
  Intermediate". Levels live in `src/utils/ratings.js` for reuse in the
  upcoming player self-rating flow.
- **Responsive "Call again"** — on called matches the re-call action is a
  round outlined bell (tooltip) on phones, and a full outlined
  "🔔 Call again" button from tablet width up (`$q.screen.gt.xs`); the fixed
  icon+label version wrapped into a tall uneven block on mobile widths.
- **Organizer header: session name + real Player-view button** — the header
  title now shows the live session's name (and "Your sessions" on the list)
  instead of the static "Organizer" label; the duplicate name inside the
  page was removed. "Player view" became an outlined button with a person
  icon (it was flat text with no tap affordance) and uses a router link.
- **Player session cards + fairness override dialog** — tapping a player in
  the organizer Queue or Players tab opens a session card
  (`PlayerDetailSheet`): W–L, win %, current streak (W3/L2, computed from
  history), average wait per game (new `total_wait_seconds` accumulator,
  banked when a match starts), average point differential, current wait,
  game-by-game history (partner, opponents, score, W/L), and
  played-with/against counts — via new
  `GET /play/sessions/{id}/players/{playerId}`. Manual overrides now warn
  first: Edit teams flags non-locked pairs repeating a partnership (from
  `pair_history` now included in organizer state), Replace flags queue jumps
  ("N players have been waiting longer than X") and repeat partnerships —
  the "Please review before continuing" dialog lists the reasons, and
  proceeding sends `fairness_ack` which the backend records in the activity
  log (`fairness_override`, causer + reasons). Locked pairs are exempt from
  repeat-partner warnings (repeating is the point).
- **Fix: announcer spoke on page refresh** — `useCallAnnouncer` primed itself
  on the transient empty state before the first fetch, so when the real
  state loaded, already-called matches looked new and were re-announced.
  Priming now waits for the first actually-loaded state (`isLoaded` guard on
  both the organizer page and the TV board); announcements fire only on a
  Call / Call again press.
- **Rename courts** — court ⋮ menu gains "Rename court…" (bottom sheet,
  prefilled with the current name). New names default to "Court 1/2/3…" from
  the wizard and flow through immediately to the organizer board, the TV
  display, and voice announcements ("Center Court. Jen and Sam, versus…") —
  the announcer reads the court label live from state. Backend already
  supported `label` on the court PATCH; regression test asserts a rename
  reaches active matches' `court_label`.
- **"Call again" button (manual re-call, no auto-repeat)** — automatic
  repetition was replaced with an explicit outline "Call again" button on
  called matches: each press bumps `called_at` server-side (same
  `POST /matches/{id}/call` endpoint, now re-callable while status is
  `called`), re-fires the personal "you're up" pings, and every
  voice-enabled device (organizer phone, venue TV) announces once per press
  (`useCallAnnouncer` keys announcements on `id:called_at`). The repeat
  interval setting was removed from the voice sheet.
- **Voice announcements (device text-to-speech)** — when a match is called,
  the device announces it out loud: "Court 2. Jen and Sam, versus Mark and
  Kevin. Please proceed to Court 2." Built on the Web Speech API
  (`src/composables/useAnnouncer.js`) — no server audio. Settings are
  per-device (localStorage): enable toggle, voice/accent picker from the
  device's installed voices, speech speed, and a test button
  (`VoiceSettingsSheet`). Organizer live page gets a speaker button beside
  the TV icon; the TV board gets a floating speaker button (the venue TV is
  the natural announcer). Announcements fire whenever a match transitions to
  "called" — regardless of which device pressed Call — with dedupe and no
  announcements for matches already called at page load.
- **Visible partner-lock tags** — locked pairs now show as a teal `🔗 Name`
  pill (`.pair-tag`) on organizer queue/player rows instead of faint caption
  text, and the player's own Play tab shows "Locked with X" under their queue
  position.
- **Realtime resilience** — all live views (player, organizer, TV board) now
  poll every 20s whenever the websocket is disconnected or Reverb is
  unconfigured, so bad venue wifi degrades to slightly-delayed instead of
  silently stale. The format picker shows only the two available formats
  (roadmap "coming soon" entries were removed at the user's request).
- **Edit teams, replace player, partner lock (organizer)** — real-life
  overrides, all reachable from the UI now. Court ⋮ menu gains **Edit teams**
  (bottom sheet with the 3 possible splits of the same four players, current
  one marked) and **Replace a player…** (pick who's out, then who's in — the
  queue in fairness order plus cooling-down players). Player ⋮ menus gain
  **Lock partner… / Unlock partner**: locked pairs always land on the same
  team in generated matches (the engine already honored this) and show a 🔗 +
  partner name on queue/player rows; locks break anytime. Backend: new
  `POST /play/matches/{id}/teams` (same-four-players validation), player
  PATCH accepts a lock change without a state-transition action, and the
  smart seeder now locks Jen + Sam as a demo pair.
- **Court overflow menu: state-aware, never empty** — the court card's ⋮ menu
  used to open blank on playing courts (its items only covered
  available/maintenance/closed). It now adapts per state — available: Set
  maintenance / Close court; maintenance/closed: Reopen; playing: **Cancel
  match (no result)** with a confirm (abandon for injury/rain — players
  return to the queue with wait priority intact) — and the button hides when
  there are no actions.
- **TV board redesign + QR fix** — `/display/:code` court cards rebuilt in
  the app's design language: hairline-bordered dark surfaces (the colored
  top-border strips are gone), a head row with court name, status dot and a
  live mm:ss timer for playing courts, hairline `vs` divider in lineups, and
  a lime "Free" state. Fixed the join QR never rendering: the canvas
  existence check ran before the DOM had rendered it — now it draws once
  after `nextTick`. Queue rows get tabular numerals and name truncation.
- **Design system pass (whole app)** — replaced the ad-hoc styling with a
  small design system in `src/css/app.scss`: CSS tokens (ink/muted/faint
  text, hairline `--line`, sage `--page`, brand colors), ONE surface style
  (white card, 1px hairline border, 16px radius — the colored left-border
  court cards are gone), status communicated by small colored dots
  (`StatusChip` rewritten; the pastel pill chips are gone), a strict button
  hierarchy (one filled primary per view, quiet outlines, plain-text
  destructive; global sentence-case + 12px radius on all `q-btn`), tabular
  numerals for scores/timers/waits, section labels that sit above cards,
  grouped list rows with hairline separators instead of card-per-row, bottom
  sheets with grabber handles, structured court cards (head / body / sunken
  action bar), a hairline `vs` divider in match lineups, a quieter
  "Why this match?" disclosure, unified empty states, and a gradient
  "You're up" takeover. Session/court status badges (LIVE etc.) became quiet
  pulsing-dot tags. Applied across every page: organizer Live/Sessions,
  player Home/Play/Stats/Profile/Join, login, and dialogs.
- **Organizer "Board" tab (leaderboard + game log)** — the live session page
  gains a fourth tab beside Courts/Queue/Players: session leaderboard (rank
  medals, win %, W–L) and a full game log with the winning team bolded and an
  edit-result shortcut per game. The leaderboard is now a shared
  `SessionLeaderboard` component, also used by the player Stats tab.
- **Organizer console lists all your sessions** — `SessionsPage` now calls
  `GET /play/sessions?mine=1`, so every session you organize appears
  regardless of tenant/domain (previously the list was tenant-scoped, which
  on localhost resolved to the main-app business and hid sessions belonging
  to your own business).
- **Deep teal promoted to primary + balanced dialog forms** — `$primary` is
  now the header/footer deep teal `#0c2b23` (all buttons, links, spinners
  and the queue hero match the app chrome); the wordmark teal `#2c8670`
  moved to `$secondary`, lime stays `$accent`. Dialog forms (create session,
  add player) now use a `.form-stack` class — uniform 14px vertical rhythm,
  `hide-bottom-space` on validated fields, `q-col-gutter` for the time row —
  replacing the uneven `q-gutter-sm` spacing; courts stepper buttons are
  primary-outlined.
- **Brand-colored header + bottom nav** — the player header and bottom tab
  bar both use the deep brand teal `#0c2b23` (matching the TV board and the
  `theme-color` meta), with the full-color wordmark in the header and lime
  `#c7f000` for the active tab. Dev CORS: the backend's
  `CORS_ALLOWED_ORIGINS` now includes `http://localhost:9100` (this app's
  dev port).
- **Branding: logo, icon, splash, palette** — wired `src/assets/logo.png`
  (wordmark) and `src/assets/picklecourt-icon.png` into the app: white player
  header with the wordmark, organizer header + login page with the icon,
  favicons generated at 16/32/96/128 into `public/icons/` (sips, from the
  icon PNG). Theme now uses the colors sampled from the logo — teal `#2c8670`
  as `$primary`, lime `#c7f000` as `$accent`, deep teal `#0c2b23` as `$dark`
  (`src/css/quasar.variables.scss`); the TV board (`/display/:code`) was
  re-skinned to the dark-teal + lime palette and shows the wordmark. New
  splash flow: a static pre-JS loader in `index.html` (icon + spinner, visible
  from first paint) hands off seamlessly to `src/components/AppSplash.vue`
  (icon + wordmark, min 900ms / max 2500ms, waits for the auth fetch in
  between), removed by `App.vue` on mount.
- **Toolchain pinned to the booking app's matrix** — `quasar@2.18.6`, npm
  `overrides` for `vite@7.3.1`, `sass`/`sass-embedded@1.97.3`,
  `esbuild@0.27.3`. Fresh resolutions pulled vite 8 / sass-embedded 1.103
  (native binaries need macOS 14+; this dev machine is on 13) and esbuild
  0.27.7 (breaks the es2022/safari14 transpile of Quasar chunks).
- **Initial app: open play queuing MVP** — Quasar 2 / Vue 3 / Pinia scaffold
  mirroring the booking frontend's conventions (`src/utils/quasarEnv.js` env
  layer, axios boot with tenant headers, lazy `src/utils/echoClient.js`
  Reverb client, setup-style stores; dev server on port 9100). Player app
  with bottom nav (Home · Play · Stats · Me): session browse/join, QR
  join-code landing (`/join/:code`), check-in, live queue position hero with
  estimated wait range, full-screen "YOU'RE UP" takeover driven by the
  personal `.play.called` broadcast (vibration included), I'M READY acks,
  timed breaks ("break time doesn't count as waiting"), check-out, session
  stats and leaderboard. Organizer console: create-session wizard (smart or
  FIFO format, court count), live court board with the staged
  Up Next → Call → Start → Score flow, engine suggestions with
  "Why this match?" explanations and match-balance percentage, fill-all-open-
  courts, court maintenance/close, queue actions (break / no-show / injured /
  check-out / reinstate / skip cooldown), walk-in & guest registration, and
  result corrections. Public chrome-free TV board (`/display/:code`) with
  courts, queue and a scannable session QR. All state comes from
  `GET /api/play/sessions/{id}/state`; `.play.updated` broadcasts on
  `play-session.{id}` / `play-display.{code}` trigger debounced refetches.
