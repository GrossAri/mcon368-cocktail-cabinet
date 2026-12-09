# Wave 2 improvement log

Every improvement to the existing seven games since Wave 1, game by game.

**Baseline.** The Wave 1 cabinet as integrated in PR #3 (Dec 5), before any playtesting. Git has no snapshot dated Oct 5 (the repository starts Oct 23), so that is the earliest Wave 1 state this log can compare against.

**How the changes were found.** The student played every game as the human and in flipped mode and wrote what felt wrong in `PLAYTEST_NOTES.md`. Claude made the changes in PR #4, in three rounds, and the student replayed each round on the Netlify deploy preview. Automated tests (125 unit, 27 browser) were kept passing throughout; they check that the computer still obeys the rules and that every level stays winnable.

## Whole cabinet
- **Sound in every game:** there was none before. Added sound effects to the six canvas games (bounces, hits, bricks, shots, explosions, apples, flaps, points) and win/lose sounds. Sound starts on the first click or key press, including in Firefox and Safari.
- **Mute control:** a Sound on/off button, and the M key. A beep confirms when sound is switched on.
- **Imitation and Echo Heist in the cabinet:** both now open inside the cabinet page; Imitation was a separate page in Wave 1.

## Snake
- **Flipped (too hard):** the student found the computer snake reacted instantly and never starved.
  - The snake moves slower (3 extra ticks per move).
  - It starves sooner: 44 moves without food at level 1, down from 68.
  - It misjudges 10% of its moves (a random turn).
  - It plans escape routes only from level 5 (was level 3); before that it chases the apple greedily.
- **Normal:** unchanged. The student rated it great.

## Breakout
- **Flipped (too easy, the computer couldn't compete):**
  - Your deflector starts higher (y 280, was 330) and narrower (90px, was 110).
  - Each brick the computer breaks lifts the deflector 2px (up to y 190) and narrows it (down to 56px). It also narrows the computer's paddle (100px down to 64px).
  - The computer paddle moves faster (3.4 + 0.4 per level, was 2.8 + 0.35) and aims more precisely. It also speeds up along with the ball.
- **Both modes (rallies felt endless, the ball topped out too slow):**
  - Every paddle hit and deflection speeds the ball up.
  - The top speed is higher: base + 4, was base + 2.2.
- **Normal:** the student rated it good. Smoother animation and mouse control were noted as suggestions only; the mouse already moves the paddle.

## Splat
- **Normal (a bit too easy):** gaps start wide (170px) and shrink 11px per level to 112px (was 10px per level to 120px).
- **Flipped (too easy for the computer; reload too long):**
  - Columns come closer together (185px apart, was 220), so your next column is ready sooner and the bird has less time to react.
  - The same shrinking gaps as normal.
- **Both modes:** an automated fairness test confirms every layout the computer builds can still be flown through.

## Asteroids
- **Normal and flipped:** no difficulty change. The student found flipped nicely balanced, and normal hard but fair for a browser game.
- **Sound added:** shots, breaking rocks, ship hits.

## Missile Command
- **Normal (very hard):**
  - About 25% fewer enemy missiles per wave (5 + 2 per wave, was 6 + 3).
  - The missiles fall slower (0.48 + 0.065 per wave, was 0.55 + 0.08).
  - The rules now say the nearest battery fires automatically, so there's no launcher switching to learn.
- **Flipped (hard, and the reload was unclear):**
  - A reload bar at the top turns green and says READY when your next missile can fly, or says "Out of missiles".
  - The computer defender is about 10-15% weaker: it locks on later, reacts slower and aims less precisely.
- **Flipped (bug):** clicking on a city's buildings didn't destroy the city. The missile burst in the air above it. A click near the ground now aims at the ground, so clicking a city or battery hits it.

## Pong
- **Normal (the ball started agonizingly slow and never got fast; the computer was a little too accurate):**
  - The ball serves faster (5, was 4).
  - It speeds up more on every hit (+0.45, was +0.3).
  - Its top speed is much higher (16, was 9).
  - The computer reacts a little slower (every 11 ticks, was 8).
- **Flipped:** unchanged. The student found it challenging but beatable once you learn to keep the ball's angle steep.

## Imitation
- **Cabinet:** now opens inside the cabinet page (Wave 1: a separate prototype page). No gameplay changes.
- **Hosting error:** an error seen on the private deploy preview ("app.netlify.com will not allow Firefox to display the page") came from Netlify's preview login, not the game. The student confirmed it does not appear on the public site.

## Not changed (known limits)
- Imitation's opponent is a built-in rule-based chatbot, not Claude; the game says so.
- The six canvas games have no level-select or cheat code. Echo Heist (the original game) does.
- Sound on phones, and Imitation across two real devices on different networks, were not tested.
