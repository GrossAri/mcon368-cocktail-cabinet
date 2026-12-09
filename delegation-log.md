# Claude delegation log

One entry per task delegated to Claude: what was asked, what Claude produced, how it was verified. Entries record what happened; the student should review each one and add their own checks.

## Phase map (reconstructed from Git history and PRs, 2026-12-09)

Repository: `GrossAri/mcon368-cocktail-cabinet`. The three Oct 23 Claude sessions below kept no log of their own. Their entries are reconstructed from commit messages and PR descriptions, which record what each session reported verifying. The student's own testing in those phases is not recorded in Git.

| Phase | Dates | What happened | Record |
|---|---|---|---|
| Setup (student) | Oct 23 | Repo created, README, requirement snapshots uploaded | commits `6458a26`..`1e5f411` |
| **Wave 1** | Oct 23 | Claude sessions in parallel: cabinet + six games, and Imitation | PR #2, PR #1; entries below |
| **Wave 2**: original game | Oct 23 | Echo Heist built in its own folder | commit `38a71d2`, `prototypes/wave2-original/README.md` |
| Integration (Wave 1 + 2) | Dec 5-6 | All three workstreams merged into one cabinet; requirements audit | PR #3, `AUDIT.md`, entry below |
| **Wave 2**: improve the seven | Dec 6-8 | Student playtested; Claude tuned difficulty, added sound, fixed bugs | PR #4, `PLAYTEST_NOTES.md`, entry below |

Note: the repository's first commit is Oct 23, after both Canvas due dates (Oct 5 and Oct 12), so Git holds no snapshot of the cabinet "as of the Wave 1 submission on Oct 5".

---

## 2026-10-23: Wave 1 core: cabinet shell and six games (PR #2, reconstructed)

**Delegated to:** Claude Code cloud session (branch `claude/kind-einstein-5pu5ws`).

**Task:** Build the shared cabinet UI and the six non-Imitation games, each playable in normal and flipped roles, as a static site.

**AI output:** Cabinet shell (menu, mode toggle, rules, pause/restart/flip, touch pad, deep links). Snake, Breakout, Splat, Asteroids, Missile Command and Pong (game of choice), each with a real role reversal. A shared game contract and registry. Docs in `docs/`. `netlify.toml`. Commits `370a72d`, `df42e49`.

**How it was verified:** by Claude, as reported in PR #2: `npm test` 124/124, using seeded simulations that show every flipped mode is winnable and losable. `npm run test:browser` 24/24 in headless Chromium. PR #2 says no manual playtesting had been done at that point.

---

## 2026-10-23: Wave 1 Imitation prototype (PR #1, reconstructed)

**Delegated to:** Claude Code cloud session (branch `claude/great-lovelace-fyopve`).

**Task:** Build Imitation as an isolated prototype in `prototypes/imitation/`: two-browser play, practice against the built-in bot, a flipped mode, and matchmaking that doesn't connect instantly.

**AI output:** WebRTC two-browser match with manual invite/reply codes (no server), a hidden coin flip routing the judge to the partner or the bot after the same random 4-10 s wait, Practice mode, and a Flipped mode where the computer judges you. Commit `55a133c`.

**How it was verified:** by Claude, as reported in PR #1: unit tests 6/6, and e2e 7/7 over three runs with two separate browser processes on one machine. Reported as blocked: Claude in the browser (the bot is a local rule-based chatbot), automatic stranger matchmaking, and cross-network testing.

---

## 2026-10-23: Wave 2 original game, Echo Heist (reconstructed)

**Delegated to:** Claude Code cloud session (branch `claude/trusting-gates-j0jntb`, no PR).

**Task:** Invent an original game as an isolated prototype in `prototypes/wave2-original/`.

**AI output:** Echo Heist. Each cleared round records your route as an "Echo" that replays and hunts you in later rounds. It has its own sound with mute and volume, touch controls, and level-select URL parameters for testing. Commit `38a71d2`.

**How it was verified:** by Claude, per the commit and its README: rule tests with an exact solver (13/13 when re-run on Dec 6) and a browser test (9/9, 0 console errors).

---

## 2026-12-06 — Integrate the three workstreams and audit against the requirements

**Delegated to:** Claude Code (cloud session), on the student's instructions.

**Task (as given by the student):** Create a new branch `integration/wave1-2` from `main` (no push to `main`, no merging PRs on GitHub). Merge PR #2 (`claude/kind-einstein-5pu5ws`, Wave 1 core), bring in PR #1 (`claude/great-lovelace-fyopve`, Imitation) and `claude/trusting-gates-j0jntb` (no PR) into the cabinet UI. Check that every game loads without console errors. Write `AUDIT.md` (each requirement pass/fail/untested) and this log entry. Open one PR to `main`, not merged. Audit and integrate only; no new features.

**AI output:**
- Branch `integration/wave1-2`, with three merge commits (one per source branch) and one integration commit.
- Branch contents found:
  - `kind-einstein-5pu5ws`: 30 files, +4107. Cabinet shell, six canvas games (Snake, Breakout, Splat, Asteroids, Missile Command, Pong), 124 Node tests, Playwright smoke test, docs, `netlify.toml`.
  - `great-lovelace-fyopve`: 10 files, +1038. Standalone Imitation in `prototypes/imitation/`: WebRTC with manual code exchange, local rule-based bot, flipped "computer judges you" mode, tests.
  - `trusting-gates-j0jntb`: 8 files, +1369. Standalone "Echo Heist" Wave 2 original game in `prototypes/wave2-original/`, with sound, a level-select URL and tests.
- Git merge conflicts: **none**. All three branches start from the same `main` commit and touch separate files.
- One semantic conflict was fixed. The root `package.json` declares `"type": "module"`, which made Echo Heist's CommonJS Node tests crash with `require is not defined`. Fix: `prototypes/wave2-original/package.json` with `"type": "commonjs"`. The game code was not changed.
- Cabinet integration: `js/registry.js` gained an `EMBEDDED` list (replacing the locked "coming soon" Imitation card). `js/main.js`, `index.html` and `css/cabinet.css` show those two games in a same-origin `<iframe>` instead of the canvas, and unload the iframe on returning to the menu. Two tests that asserted the old locked-card menu were updated; three browser checks were added for the embedded games.
- `AUDIT.md`, this entry, and `tools/imitation-cabinet-probe.cjs`.

**How it was verified (by Claude, automated, in a Linux cloud container with headless Chromium):**
- `npm test`: 124/124 pass.
- `npm run test:browser`: 27/27 pass. It opens all 8 games from the menu, runs the six engine games in both modes, opens Imitation (practice chat starts) and Echo Heist (keyboard reaches it, Restart reloads it, Menu unloads it), checks deep links and phone width, and reports no console or page errors. A separate probe confirmed that the test's error listeners do catch errors thrown inside an iframe.
- Imitation's own suites: unit 6/6, e2e 7/7 (two Chromium processes, real WebRTC on loopback).
- Echo Heist's own suites: core 13/13, browser 9/9 (0 console errors).
- `tools/imitation-cabinet-probe.cjs`, run twice: two separate Chromium processes opened the integrated cabinet at `#imitation/normal` with no test flags and paired through the iframe. Both connected. The matchmaking waits were 5.3 s and 6.9 s. In run 2 the round was routed to the human, and the judge's message appeared in the other browser.

**Not verified / limits:**
- No human playtesting; nothing here shows the games are fun or fair to play.
- Imitation was only tested on one machine (loopback). Two real devices on different networks were not tested.
- The step asking for a fresh clone in `C:\dev` (outside OneDrive) could not be done from the cloud session, which has no access to the student's PC. The work used a fresh checkout in the cloud container instead.
- No deploy, Slack, Canvas or email actions were taken.
- The student must review the diff before merging the PR. The student should also be able to explain the iframe integration in `js/main.js` (`showEmbed`).

---

## 2026-12-06 to 2026-12-08: Playtest polish (PR #4)

**Delegated to:** Claude Code (cloud session), on the student's instructions.

**Task:** Work through the student's own playtest notes in `PLAYTEST_NOTES.md` and fix each game the student flagged as too easy, too hard, unclear or buggy. Done on branch `claude/quirky-newton-q7h09q` as draft PR #4, in rounds: the student replayed each round on the Netlify deploy preview and sent new notes.

**AI output:**
- Round 1: flipped Snake made beatable. Breakout flipped: the deflector starts higher and narrower and shrinks as bricks break. Splat: faster scrolling and tighter gaps. Missile Command: easier in both modes, plus a reload meter. Pong normal: the ball keeps speeding up and the computer reacts slower. New Web Audio sound effects for the six canvas games, with a mute button (M).
- Round 2: Breakout rallies speed the ball up, and both bars shrink as bricks break. Splat gaps start wide and shrink each level, and flipped columns come closer together. Sturdier sound start-up for Firefox and Safari.
- Round 3: in flipped Missile Command, clicking a city sprite now hits the city (before, the missile burst in the air above it).
- `PLAYTEST_NOTES.md` rewritten into the entry template (draft approved by the student), with each entry's status recording the fixing commit.

**How it was verified:**
- By Claude (automated): `npm test` (125/125 at the end) and `npm run test:browser` (27/27) after each round. Fairness tests (every Splat layout passable, the computer obeys the rules, a skilled human can win) were kept passing; two thresholds were loosened where the computer now makes mistakes on purpose. A headless Chromium check confirmed that sounds play and that M mutes them.
- By the student (manual): replayed every changed game in both modes on the deploy preview, reported what still felt off, and confirmed sound works in all games and the final round is good.

**Not verified / limits:** fun and fairness for other players; sound on phones; Imitation across two real devices on different networks.
