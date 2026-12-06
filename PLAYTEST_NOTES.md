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
  **Observation:** The computer was way too good. Reacted instantly and never starved 
  **Feel:** too hard
  **Status:** addressed in cba2164
  **Polish note:** Flipped snake is now slower (+3 ticks/move), has a tighter hunger clock, slips 10% of moves, and only plans escape routes from level 5 (was 3). Normal mode untouched. Needs the student's replay to confirm the feel.

## Breakout
**Mode:** normal 
  **Observation:** Good.
  **Feel:** good
  **Status:** no immediate action needed
  - However could use smoother animations, currently a bit choppy
  - Possibly use a mouse to move the pad back and forth instead of arrows for smoother gameplay and feel

- **Mode:** flipped 
  **Observation:** The computer could not compete. Deflector easily gatekept the ball from passing, and it was far too close to the bottom of the screen, making winning easy in 90 seconds
  - Perhaps start the deflector bar higher, make it narrower, or have it gradually rise and/or narrow each time the CPU successfully destroys a brick 
  **Feel:** too easy
  **Status:** open
  
## Splat
** Both computer and user is really easy to pass 25 columns. Need to make it harder for CPU to pass, but from user's end it only needs about a 20% increase in difficulty for a casual user. Maybe increasingly hard levels 

## Asteroids
** User:
- Difficult, but it's naturally hard from a browser. I'm not very good, and I couldn't beat it

** CPU/Flipped:
- Nicely balanced. It's much better at navigation, but with short bursts of small rocks it can be defeated. No change necessary 

## Missile Command

** User:
- Very difficult. I couldn't quite get the hang of switching between interceptor launchers. I would make this roughly 25% easier  

** CPU/Flipped:
- A bit hard to tell when reloading is done. Computer was very good at avoiding missile strikes, as they rarely went past 50% of the screen before being intercepted. At the end, as it ran out of interceptors, it was a bit easier, but still hard to aim. I would adjust 10-15% easier 

## Pong
** User:
- This was pretty difficult I think I have more problem with the gameplay than the difficulty of the computer which was that the ball starts out extremely agonizingly slow and gradually speeds up but never gets really fast so a decent human being and a computer can both defend it and the computers a little bit too accurate I think so maybe have the ball speed up more and more I never really slow down or reach a static speed I make the computer's reaction slightly slower 

** CPU/Flipped:
- It's definitely pretty hard because the computer is very good and not only always reacting perfectly towards the end with its speed but also deflecting the ball so as its at a flatter angle making it harder to curve it properly I was able to beat it after a couple attempts but I do think maybe 10 to 15% easier is more reasonable for a casual user No other real complaints for this mode 
- Update: I just tried a slightly different strategy and got a little bit better at it so you could say I'm now better than the casual user or maybe even significantly so but I just shut it out on a next attempt and beat the whole thing in about 90 seconds. Take what you want there 

## Imitation
<img width="967" height="645" alt="image" src="https://github.com/user-attachments/assets/d0b7f725-4323-4ef6-931d-a8d08028b3ac" />
- Got this error:

"Firefox Can’t Open This Page

To protect your security, app.netlify.com will not allow Firefox to display the page if another site has embedded it. To see this page, you need to open it in a new window.
What can you do about it?

To protect your security, app.netlify.com will not allow Firefox to display the page if another site has embedded it. To see this page, you need to open it in a new window."
- Also couldn't switch to flipped mode before the error, so idk if the error only shows up only for regular mode

## Echo Heist
- Same error for echo heist 
## Whole cabinet (menu, sound, controls, phone)
- No sound for any games, regular or flipped
