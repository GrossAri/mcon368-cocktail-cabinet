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

- **Mode:** normal (human plays the snake)
  **Observation:** Great.
  **Feel:** great
  **Status:** no action needed

- **Mode:** flipped (human places apples, computer plays the snake)
  **Observation:** The computer was way too good.
  **Feel:** too hard
  **Status:** addressed in cba2164
  **Polish note:** Flipped snake is now slower (+3 ticks/move), has a tighter hunger clock, slips 10% of moves, and only plans escape routes from level 5 (was 3). Normal mode untouched. Needs the student's replay to confirm the feel.

## Breakout

## Splat

## Asteroids

## Missile Command

## Pong

## Imitation

## Echo Heist

## Whole cabinet (menu, sound, controls, phone)
