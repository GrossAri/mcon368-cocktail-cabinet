# Requirements audit — `integration/wave1-2`

Audited 2026-12-06 against `WAVE1_REQUIREMENTS.md` and `WAVE2_REQUIREMENTS.md` (Canvas snapshots; newer instructor instructions win).

**Status words.** **PASS** = shown by an automated test or by reading the code, with the evidence named. **FAIL** = missing or contradicted. **UNTESTED** = needs a human or something this session could not reach. **STUDENT** = an action only the student may take; no agent performs it.

Nothing here is human playtesting. "PASS" for gameplay means *automated* evidence only. Fun, fairness as experienced, and feel are always UNTESTED.

## What is on the branch

| Source | Contents | How it reaches the cabinet |
|---|---|---|
| PR #2 `claude/kind-einstein-5pu5ws` | Cabinet shell (`index.html`, `js/main.js`) and six canvas games: Snake, Breakout, Splat, Asteroids, Missile Command, Pong (Pong is the 7th, "student's choice" slot) | Native, via `js/registry.js` `GAMES` |
| PR #1 `claude/great-lovelace-fyopve` | Imitation (`prototypes/imitation/`) | Embedded iframe, `EMBEDDED` in `js/registry.js` |
| `claude/trusting-gates-j0jntb` (no PR) | Echo Heist, the Wave 2 original game (`prototypes/wave2-original/`) | Embedded iframe, `EMBEDDED` in `js/registry.js` |

## Test runs on this branch (2026-12-06, headless Chromium in a Linux cloud container)

| Suite | Command | Result |
|---|---|---|
| Engine logic and simulation tests | `npm test` | 124 / 124 pass |
| Cabinet browser smoke test (all 8 games open, 6 games in both modes, embeds load, deep links, phone width, no console/page errors including inside iframes) | `npm run test:browser` | 27 / 27 pass |
| Imitation unit | `cd prototypes/imitation && node --test tests/unit.test.js` | 6 / 6 pass |
| Imitation e2e (two separate Chromium processes, real WebRTC on loopback, `?fast=1&stun=0`) | `PLAYWRIGHT_PATH=… node tests/e2e.js` | 7 / 7 pass |
| Echo Heist rules and solver | `node prototypes/wave2-original/tests/core.test.js` | 13 / 13 pass |
| Echo Heist browser (standalone page) | see `prototypes/wave2-original/README.md` | 9 / 9 pass, 0 console errors |
| Ad-hoc probe: Imitation two-browser pairing **inside the integrated cabinet** (`/#imitation/normal`, no test flags), run twice | `node tools/imitation-cabinet-probe.cjs "$PWD"` | Both runs connected (about 0.8 s). Matchmaking waits were 5.3 s and 6.9 s. Run 1 was bot-routed; run 2 was human-routed and the judge's message reached the other browser. 0 errors. |

A separate check confirmed that the smoke test's `console`/`pageerror` listeners do catch errors thrown inside a same-origin iframe. Its "no errors" result therefore covers the embedded games too.

## Wave 1

| # | Requirement | Status | Evidence / note |
|---|---|---|---|
| 1.1 | One web page with seven games: Snake, Breakout, Splat, Asteroids, Missile Command, Imitation, one of the student's choice | **PASS** | All on one menu (`index.html`); smoke test "menu lists all eight games". The 7th game is **Pong**, chosen by the Wave 1 agent. The **student must confirm** it is their choice. |
| 1.2 | Every game works in normal and flipped modes | **PASS** (automated) | Six engine games: contract, 4000-tick random-input and browser tests in both modes. Imitation: Practice (human judges the bot), Flipped (computer judges the human) and Two-browser (human vs human) tested in its e2e. |
| 1.3 | A human or the computer on either side | **PASS** (by design + tests) | The six games swap roles per mode (`docs/GAMES.md`; tests such as "flipped: human cannot steer", "human cannot fly the ship"). |
| 1.4 | Games are fun | **UNTESTED** | Needs human play. |
| 1.5 | Games are fair | **UNTESTED** (partial automated evidence) | The simulations show both outcomes are reachable, e.g. "a smart human CAN win", "idle loses", "computer-built layouts are always passable on every seed". That shows winnability, not perceived fairness. |
| 1.6 | Start easy and gradually get harder | **PASS** (code + tests); feel **UNTESTED** | Level/wave ramps in every engine game (e.g. `snake.js` speed per level, `missile.js` waves, `splat.js` `speedFor`); tests "speed increases with level", "waves get faster and bigger". Echo Heist: shorter clock and more gems per vault. Imitation has no difficulty curve. |
| 1.7 | Computer opponents genuinely follow the rules (no scripted wins, no skipped collisions) | **PASS** (automated, engine games) / n.a. Imitation | Tests: asteroids "computer pilot obeys the same limits: rotation, speed cap, gun cooldown"; breakout "computer paddle respects its speed cap"; missile "defender fires real interceptors: finite speed, limited ammo, reload…", "does not skip collisions"; pong "computer paddle never exceeds its speed cap"; snake "flipped AI obeys the same rules"; splat "computer bird uses exactly the human flap physics". These cover the checked properties only, not every rule in every state. |
| 1.8 | Snake flip: human places apples, computer controls the snake | **PASS** | snake tests + browser click test |
| 1.9 | Breakout flip: computer plays against the human | **PASS** | Human controls a one-way deflector; the computer plays the paddle (breakout tests) |
| 1.10 | Splat flip: human lays out columns, computer navigates without cheating | **PASS** | splat tests (same physics, reachable band) |
| 1.11 | Asteroids flip: computer flies and fires, human sends asteroids | **PASS** | asteroids tests |
| 1.12 | Missile Command: a meaningful flip | **PASS** (design judgement is the student's) | Human attacks, computer defends with real interceptors |
| 1.13 | Imitation: against AI or a real person in a separate browser | **PASS** (automated, same machine) | e2e plus the in-cabinet probe above. Both used two Chromium processes on **one machine over loopback**. |
| 1.14 | Imitation connects two browsers for real human interaction | **PASS on one machine / UNTESTED across networks** | Pairing is **manual** (copy an invite code, paste back a reply code); there is no automatic stranger matchmaking (needs signalling infrastructure; see `prototypes/imitation/README.md`). Different machines/networks, STUN/NAT, Firefox/Safari and phones are **untested**. A human must test with two real devices. |
| 1.15 | Matchmaking must not connect instantly in a way that reveals the AI | **PASS** (mechanism) / believability **UNTESTED** | `game.js:154`: the same random 4–10 s wait for both routes in a pair match; the probe saw 5.3 s and 6.9 s. Practice mode openly says the opponent is the bot. Whether a human can tell the bot apart is untested; the README says an attentive player probably can. |
| 1.16 | Student's own game: a meaningful flip | **PASS** (design judgement is the student's) | Pong flipped: the human is the ball (pong tests) |
| 1.17 | Static HTML/CSS/JS only, no custom server | **PASS** | No build step, no functions/backend; `netlify.toml` publishes `/` |
| 1.18 | No Anthropic API key | **PASS** | No keys or secrets in the repo (inspected; no `anthropic`/`sk-` strings in shipped code) |
| 1.19 | AI runs through Claude in the student's browser | **FAIL** | The Imitation opponent is a local rule-based chatbot (`prototypes/imitation/js/bot.js`), clearly labelled. The Imitation agent found no documented way for a static page on another domain to call Claude without a key. **Ask the instructor** what "Claude in the browser" is meant to be. |
| 1.20 | Netlify deploy from GitHub with automatic updates on push | **UNTESTED** (partly evidenced) | GitHub shows Netlify checks and deploy previews on PRs #1 and #2, so the site is linked to this repo. Production deploys of `main` were not checked and nothing was deployed by this session. |
| 1.21 | Served at a domain the student owns (not only netlify.app) | **UNTESTED** | No custom-domain evidence available here. STUDENT. |
| 1.22 | Discuss on course Slack; reply to classmates | **STUDENT** | Not done by any agent |
| 1.23 | Claude delegation log with task, output, verification | **PASS** (exists) | `delegation-log.md`; the student should review it and add their own entries |
| 1.24 | Canvas submission (URL, repo, log) | **STUDENT** | |

## Wave 2

| # | Requirement | Status | Evidence / note |
|---|---|---|---|
| 2.1 | 8th game with genuinely original gameplay | **PASS** (exists) / originality **UNTESTED** | Echo Heist: your past winning routes replay as hazards. Its README notes precedent (ghost-replay/time-loop games); the student must argue what is new. |
| 2.2 | In the same cabinet at the same domain | **PASS** cabinet / domain **UNTESTED** | Echo Heist card on the menu; smoke test opens it |
| 2.3 | Human-only play acceptable for game 8 | **PASS** | No flipped mode; the menu says so |
| 2.4 | Fun, office-safe, intuitive; new players understand the controls and the win condition | **UNTESTED** | The content looks office-safe (gems, vault, no violence/text content). Controls and goal appear on the title screen and the cabinet panel. Intuitiveness needs a first-time player. |
| 2.5 | **Sound in every original game** | **FAIL** | Only Echo Heist has sound (`audio.js`, WebAudio, mute + volume). The six engine games and Imitation have **no audio**. `js/core/audio.js` does not exist yet (`docs/INTEGRATION.md` step 5). |
| 2.6 | The student personally tests every game in normal and flipped mode | **UNTESTED / STUDENT** | Automated tests do not replace this (stated in the assignment) |
| 2.7 | Fix problems; games fair, enjoyable, understandable, clear about available resources | **UNTESTED** | HUDs show score/level/wave plus per-game resources, e.g. Ammo, Energy, Cities, Pilot ships, Deflections, Returns left, "Snake starves in" (`hud()` in each `js/games/*.js`). Whether that is clear to players is untested. |
| 2.8 | Game-by-game log of actual improvements since the Wave 1 submission | **FAIL** | No improvement log exists. The Wave 1 baseline/submission is unknown, so none may be invented; it must be written from real changes after a known baseline. |
| 2.9 | (Recommended) level select or cheat code to test advanced levels | **FAIL** engine games / **PASS** Echo Heist | Echo Heist: `?vault=3&round=5`. The six engine games have no level select or start-level option. Imitation has no levels (n.a.). |
| 2.10 | (Recommended) computer-vs-computer simulations to evaluate fairness | **PARTIAL** | Seeded simulations exist inside the unit tests: a scripted pilot vs the computer, e.g. "a pilot using only the four buttons can clear the game", "a bird using the flap pilot clears 25 columns on every seed"; Echo Heist's solver proves every round survivable. No fairness report or win-rate statistics. |
| 2.11 | Post the 8th game's link on Slack; review four classmates' games with scores | **STUDENT** | |
| 2.12 | Canvas submission (URL, game name, improvement log) | **STUDENT** | |

## Fail / untested summary

**FAIL**
1. 1.19 AI via Claude in the browser (Imitation uses a local chatbot).
2. 2.5 Sound in every game (only Echo Heist has sound).
3. 2.8 Game-by-game improvement log missing.
4. 2.9 Level select / start-level option missing in the six engine games.

**UNTESTED (needs a human or the student's accounts)**
- 1.4, 1.5, 1.6 (feel), 2.4, 2.7: fun, fairness as experienced, difficulty curve, intuitiveness, clarity of resources.
- 1.14 Imitation across two real devices/networks (only same-machine loopback verified), Firefox/Safari, phones.
- 1.15 whether the bot can be told apart from a person.
- 1.20, 1.21, 2.2 Netlify production deploy and custom domain.
- 2.1 originality argument; 2.6 student playtest of every game in both modes.
- The embedded games inside the cabinet at phone width (the standalone Echo Heist phone test passes; the in-cabinet iframe at phone size was not checked).

## Integration notes and known trade-offs
- Imitation and Echo Heist run in a same-origin `<iframe>`, unmodified. While focus is inside the iframe, the shell's P/R/Esc keys don't apply; use the shell's Restart/Menu buttons or the game's own controls. The shell's Pause and Flip buttons are hidden for these two.
- Leaving an embedded game sets the iframe to `about:blank`, which closes Imitation's WebRTC link and stops Echo Heist's audio and timers.
- Imitation uses Google's public STUN server by default. It was unreachable from the test sandbox, so cross-network NAT traversal is unverified. Pairs behind strict NATs would need a TURN relay (hosted/paid; not added).
