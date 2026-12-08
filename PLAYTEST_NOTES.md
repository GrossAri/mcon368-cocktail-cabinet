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
  **Status:** addressed in cba2164 (slower, tighter hunger clock, occasional slips, plans only from level 5); student liked it so far

## Breakout
- **Mode:** normal
  **Observation:** Good. Could use smoother animation; maybe mouse control for the paddle.
  **Feel:** great
  **Status:** no action needed (suggestions only)

- **Mode:** flipped
  **Observation:** Computer couldn't compete. Deflector too low and wide; won in 90s. Start it higher/narrower, or have it rise/narrow as the CPU breaks bricks.
  **Feel:** too easy
  **Status:** addressed in 564c815: deflector starts higher (y 280) and narrower (90px), rises 2px and narrows 1px per brick the computer breaks; computer paddle slightly faster and more accurate

## Splat
- **Mode:** normal
  **Observation:** Easy to pass 25 columns. Needs ~20% harder, maybe rising levels.
  **Feel:** too easy
  **Status:** addressed in 564c815: faster scrolling and tighter gaps at every level (shared by both modes)

- **Mode:** flipped
  **Observation:** CPU passes 25 columns too easily. Make it harder for the CPU.
  **Feel:** too easy
  **Status:** addressed in 564c815: tighter gaps and faster scroll make it harder for the computer too (making its aim sloppier broke even easy layouts, so I left that alone)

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
  **Status:** addressed in 564c815: about 25% fewer and slower enemy missiles; rules now say the nearest battery fires automatically

- **Mode:** flipped
  **Observation:** Hard to tell when reload is done. Computer intercepts most missiles before mid-screen. ~10-15% easier.
  **Feel:** too hard, unclear
  **Status:** addressed in 564c815: reload meter with READY label; computer locks on, reacts and aims a bit worse

## Pong
- **Mode:** normal
  **Observation:** Ball starts very slow and never gets fast; CPU slightly too accurate. Keep speeding the ball up; slow CPU reaction a little.
  **Feel:** too hard
  **Status:** addressed in 564c815: ball serves faster, keeps speeding up each hit (cap 16, was 9); computer reacts a bit slower

- **Mode:** flipped
  **Observation:** Challenging but beatable once you learn the tricks. Keep the ball's angle steep; with a flat angle the computer can't be made to miss.
  **Feel:** great
  **Status:** no action needed

## Imitation
- **Observation:** On the Netlify preview, Firefox shows "can't open this page" (app.netlify.com refuses embedding). Couldn't reach flipped mode.
  **Feel:** bug
  **Status:** not a code bug: deploy previews are private, so the embedded page hit Netlify's login. Recheck on the public site

## Echo Heist
- **Observation:** Same embedding error.
  **Feel:** bug
  **Status:** not a code bug: same cause as Imitation. Recheck on the public site

## Whole cabinet
- **Observation:** No sound in any game, normal or flipped.
  **Feel:** bug
  **Status:** addressed in 564c815: sound effects for the six canvas games, plus a mute button (M). Echo Heist has its own sound; Imitation has none

## Review of 564c815 (student, summarized with permission)
- **Sound:** still no sound. **Status:** addressed in f96050b: sturdier audio unlock for Firefox/Safari, test beep on unmute. Recheck.
- **Breakout flipped:** better, but wins felt lucky; rallies between deflector and paddle felt endless. Wanted ball speed to keep rising, and bars to shrink as bricks break. Normal mode should also speed up with a higher ceiling. **Status:** addressed in f96050b: every paddle/deflector hit speeds the ball up (ceiling base+4, was base+2.2) in both modes; flipped: each brick narrows both the deflector and the computer paddle.
- **Splat:** still a bit easy both ways. Smaller gaps that start wide and shrink; flipped also closer columns (reload too long). **Status:** addressed in f96050b: gaps 170 shrinking 11/level to 112; flipped columns 185 px apart (was 220).
- **Missile Command flipped:** cities don't get destroyed. **Status:** addressed in 8fa54fa: a click on a city or battery sprite now aims at the ground beneath it (before, the missile burst in the air above the city and did nothing).
- **Everything else:** good; sound works in all games.
