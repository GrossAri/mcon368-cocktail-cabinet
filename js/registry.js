// The single place that lists what is on the cabinet.
// To add a game (Imitation, or the Wave 2 original): create a module that exports
// `meta` (see js/core/game.js for the Game contract) and add it to GAMES below.
import { meta as snake } from './games/snake.js';
import { meta as breakout } from './games/breakout.js';
import { meta as splat } from './games/splat.js';
import { meta as asteroids } from './games/asteroids.js';
import { meta as missile } from './games/missile.js';
import { meta as pong } from './games/pong.js';

export const GAMES = [snake, breakout, splat, asteroids, missile, pong];

// Games built as standalone pages in prototypes/ and shown inside the cabinet in an
// iframe. They keep their own controls, sound and mode selection; the shell only
// opens and unloads them. Porting them to the Game contract is future work.
export const EMBEDDED = [
  {
    id: 'imitation',
    title: 'Imitation',
    tagline: 'Human or computer? Chat, then guess who answered.',
    accent: '#8f7fae',
    embed: 'prototypes/imitation/index.html',
    modeNote: 'Choose the side inside the game: Practice (you judge the computer), Two-browser match (you and a friend take turns as judge and witness), or Flipped (the computer judges you).',
    rules: 'Chat with a hidden partner and decide whether it is a person or the built-in chatbot. A two-browser match pairs you with a friend by exchanging an invite code and a reply code.',
    controls: [['Mouse / keyboard', 'Use the buttons and the chat box inside the game'], ['Enter', 'Send a chat message']],
  },
  {
    id: 'echoheist',
    title: 'Echo Heist',
    tagline: 'Wave 2 original: your past routes come back to catch you.',
    accent: '#5ec8ff',
    embed: 'prototypes/wave2-original/index.html',
    modeNote: 'Human-only game (Wave 2 allows this for the eighth game); there is no flipped mode.',
    rules: 'Grab every gem and reach the exit. Each cleared round records your route as an Echo that replays in later rounds; touching an Echo or running out of time ends the run.',
    controls: [['Arrows / WASD', 'Move one tile'], ['Space', 'Wait a step'], ['P / Esc', 'Pause'], ['R', 'Restart run'], ['M', 'Mute']],
  },
];

export const CABINET = [...GAMES, ...EMBEDDED];

export const findGame = (id) => CABINET.find((g) => g.id === id);
