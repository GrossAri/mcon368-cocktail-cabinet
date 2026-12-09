# Wave 2 delegation log: An Original Game + improving the seven

One entry per task delegated to Claude: what was asked, what Claude produced, how it was verified. Entries marked *reconstructed* were rebuilt from commit messages and PR descriptions because those sessions kept no log. Nearly all code was written by Claude; the student's role was directing the work and playtesting.

The game-by-game list of changes since Wave 1 is in [`wave2-improvement-log.md`](wave2-improvement-log.md). The Dec 6 integration (in the Wave 1 log) is also what placed Echo Heist in the cabinet.

---

## 2026-10-23: Wave 2 original game, Echo Heist (reconstructed)

**Delegated to:** Claude Code cloud session (branch `claude/trusting-gates-j0jntb`, no PR).

**Task:** Invent an original game as an isolated prototype in `prototypes/wave2-original/`.

**AI output:** Echo Heist. Each cleared round records your route as an "Echo" that replays and hunts you in later rounds. It has its own sound with mute and volume, touch controls, and level-select URL parameters for testing. Commit `38a71d2`.

**How it was verified:** by Claude, per the commit and its README: rule tests with an exact solver (13/13 when re-run on Dec 6) and a browser test (9/9, 0 console errors).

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
