# Playtest notes

The student's own comments on difficulty and play experience, written while playing the cabinet. These are the student's observations, not agent test results.

**For the `polish` session:** read this file before changing any game. Handle only entries whose Status is `open`, and only for the games named in them. When you act on one, change its Status to `addressed in <commit>` and add one line saying what you changed. Do not edit the student's wording.

**For the student:** add new entries at the bottom of the matching game's section, using the template below. Commit the file to the branch the polish session will start from.

Where played: the Netlify preview of PR #3, or `npm start` locally. Say which in each entry if it matters.

## Entry template

```
- **Mode:** normal | flipped
  **Observation:** what happened and how it felt
  **Feel:** too easy | too hard | unclear | boring | great | bug
  **Status:** open
```

## Snake
- **Mode:** normal
  **Observation:** Great.
  **Feel:** great
  **Status:** no action needed

- **Mode:** flipped
  **Observation:** Computer way too good. Reacted instantly and never starved.
  **Feel:** too hard
  **Status:** addressed in cba2164 (slower, tighter hunger clock, occasional slips, plans only from level 5); replay to confirm

## Breakout
- **Mode:** normal
  **Observation:** Good. Could use smoother animation; maybe mouse control for the paddle.
  **Feel:** great
  **Status:** no action needed (suggestions only)

- **Mode:** flipped
  **Observation:** Computer couldn't compete. Deflector too low and wide; won in 90s. Start it higher/narrower, or have it rise/narrow as the CPU breaks bricks.
  **Feel:** too easy
  **Status:** open

## Splat
- **Mode:** normal
  **Observation:** Easy to pass 25 columns. Needs ~20% harder, maybe rising levels.
  **Feel:** too easy
  **Status:** open

- **Mode:** flipped
  **Observation:** CPU passes 25 columns too easily. Make it harder for the CPU.
  **Feel:** too easy
  **Status:** open

## Asteroids
- **Mode:** normal
  **Observation:** Hard, but naturally so in a browser.
  **Feel:** great
  **Status:** no action needed

- **Mode:** flipped
  **Observation:** Nicely balanced; bursts of small rocks can beat it.
  **Feel:** great
  **Status:** no action needed

## Missile Command
- **Mode:** normal
  **Observation:** Very hard; switching launchers is tricky. ~25% easier.
  **Feel:** too hard
  **Status:** open

- **Mode:** flipped
  **Observation:** Hard to tell when reload is done. Computer intercepts most missiles before mid-screen. ~10-15% easier.
  **Feel:** too hard, unclear
  **Status:** open

## Pong
- **Mode:** normal
  **Observation:** Ball starts very slow and never gets fast; CPU slightly too accurate. Keep speeding the ball up; slow CPU reaction a little.
  **Feel:** too hard
  **Status:** open

- **Mode:** flipped
  **Observation:** Challenging but beatable once you learn the tricks. Keep the ball's angle steep; with a flat angle the computer can't be made to miss.
  **Feel:** great
  **Status:** no action needed

## Imitation
- **Observation:** On the Netlify preview, Firefox shows "can't open this page" (app.netlify.com refuses embedding). Couldn't reach flipped mode.
  **Feel:** bug
  **Status:** open

## Echo Heist
- **Observation:** Same embedding error.
  **Feel:** bug
  **Status:** open

## Whole cabinet
- **Observation:** No sound in any game, normal or flipped.
  **Feel:** bug
  **Status:** open
