import { LIVING } from "./tags";
import {
  Archer,
  Bandit,
  Champion,
  Monk,
  Piper,
  RageKnight,
  Rat,
  RoyalGuard,
  ShellKnight,
  TheKing,
  Villager,
  Wizard,
  Bomber,
  Scout,
  Gravedigger,
  Cleric,
  Exorcist,
  Witch,
  Ogre,
  Golem,
} from "./objects";
import { randomInt } from "./helpers";
import { GameObject } from "./game";

// Signals (positive signals are spawn counters)
const END_OF_LEVEL = 99;
const END_OF_WAVE = 98;

// Spawn IDs
const VILLAGER = 0;
const ARCHER = 1;
const MONK = 2;
const CHAMPION = 3;
const PIPER = 4;
const RAGE_KNIGHT = 5;
const ROYAL_GUARD = 6;
const SHELL_KNIGHT = 7;
const WIZARD = 8;
const THE_KING = 9;
const RAT = 10;
const MOB = 11;
const BANDIT = 12;
const BOMBER = 13;
const SCOUT = 14;
const GRAVEDIGGER = 15;
const CLERIC = 16;
const EXORCIST = 17;
const WITCH = 18;
const OGRE = 19;
const GOLEM = 20;

type Spawn = () => GameObject;

const LOOKUP: Spawn[] = [
  Villager,
  Archer,
  Monk,
  Champion,
  Piper,
  RageKnight,
  RoyalGuard,
  ShellKnight,
  Wizard,
  TheKing,
  Rat,
  Villager,
  Bandit,
  Bomber,
  Scout,
  Gravedigger,
  Cleric,
  Exorcist,
  Witch,
  Ogre,
  Golem,
];

const DELAYS: Record<string | number, () => number> = {
  [RAT]: () => randomInt(500),
  [VILLAGER]: () => randomInt(200),
  [BANDIT]: () => randomInt(200),
  [SCOUT]: () => randomInt(300),
  [MOB]: () => -randomInt(500),
};

const LEVELS = [
  // Level 1
  4, VILLAGER, END_OF_WAVE,
  4, VILLAGER, END_OF_WAVE,
  2, VILLAGER, 1, ARCHER, END_OF_WAVE,
  2, VILLAGER, 1, ARCHER, 4, VILLAGER, END_OF_LEVEL,

  // Level 2
  2, ARCHER, 4, VILLAGER, END_OF_WAVE,
  3, ARCHER, 4, VILLAGER, END_OF_WAVE,
  8, VILLAGER, 2, ARCHER, END_OF_WAVE,
  1, CHAMPION, END_OF_LEVEL,

  // Level 3
  1, MONK, END_OF_WAVE,
  4, BANDIT, END_OF_WAVE,
  2, BANDIT, 1, MONK, END_OF_WAVE,
  2, ARCHER, 1, MONK, END_OF_WAVE,
  4, VILLAGER, 2, BANDIT, 2, ARCHER, 1, MONK, END_OF_LEVEL,

  // Level 4
  1, SHELL_KNIGHT, END_OF_WAVE,
  4, VILLAGER, 3, BANDIT, END_OF_WAVE,
  1, SHELL_KNIGHT, 1, MONK, 1, END_OF_WAVE,
  2, ARCHER, 1, MONK, 1, SHELL_KNIGHT, END_OF_WAVE,
  8, VILLAGER, END_OF_WAVE,
  1, SHELL_KNIGHT, 1, CHAMPION, 1, SHELL_KNIGHT, END_OF_LEVEL,

  // Level 5 - Pied Piper (Miniboss)
  1, RAT, END_OF_WAVE,
  3, RAT, END_OF_WAVE,
  7, RAT, 1, PIPER, END_OF_LEVEL,

  // Level 6
  4, BANDIT, END_OF_WAVE,
  1, RAGE_KNIGHT, END_OF_WAVE,
  4, BANDIT, 1, CHAMPION, 2, ARCHER, END_OF_WAVE,
  4, BANDIT, 1, RAGE_KNIGHT, END_OF_WAVE,
  2, RAGE_KNIGHT, 1, MONK, END_OF_WAVE,
  1, WIZARD, END_OF_LEVEL,

  // Level 7 - Angry Mob
  20, MOB, 1, RAGE_KNIGHT, 20, MOB, 1, RAGE_KNIGHT, 20, MOB, END_OF_WAVE,
  20, MOB, 1, RAGE_KNIGHT, 20, MOB, 1, RAGE_KNIGHT, 20, MOB, END_OF_WAVE,
  3, CHAMPION, END_OF_LEVEL,

  // Level 8
  10, BANDIT, 1, MONK, 10, BANDIT, 1, MONK, END_OF_WAVE,
  10, BANDIT, 1, WIZARD, 1, SHELL_KNIGHT, END_OF_WAVE,
  5, BANDIT, 3, ARCHER, 3, RAGE_KNIGHT, END_OF_WAVE,
  1, CHAMPION, 1, WIZARD, 1, CHAMPION, END_OF_LEVEL,

  // Level 9 - Guards Approaching
  1, VILLAGER, END_OF_WAVE,
  2, ROYAL_GUARD, END_OF_WAVE,
  2, ARCHER, END_OF_WAVE,
  10, ROYAL_GUARD, END_OF_WAVE,
  10, ROYAL_GUARD, 2, MONK, 10, ROYAL_GUARD, END_OF_WAVE,
  2, ROYAL_GUARD, 1, SHELL_KNIGHT, 1, CHAMPION, 1, MONK, END_OF_WAVE,
  2, ROYAL_GUARD, 1, SHELL_KNIGHT, 1, CHAMPION, 1, WIZARD, END_OF_LEVEL,

  // Level 10 - The King (Boss Fight)
  1, THE_KING, END_OF_LEVEL,

  // ---- Act II (Pineapple Arcade addition) ----
  // Level 11 - Bandit Ambush (scouts and bombers join in)
  6, BANDIT, 4, SCOUT, END_OF_WAVE,
  8, BANDIT, 2, BOMBER, 2, ARCHER, END_OF_WAVE,
  6, BANDIT, 1, RAGE_KNIGHT, 2, MONK, 3, BOMBER, END_OF_LEVEL,

  // Level 12 - Wall of Shells
  2, SHELL_KNIGHT, END_OF_WAVE,
  4, ARCHER, 2, SHELL_KNIGHT, END_OF_WAVE,
  3, SHELL_KNIGHT, 1, WIZARD, 2, GRAVEDIGGER, END_OF_LEVEL,

  // Level 13 - The Pipers Return
  10, RAT, END_OF_WAVE,
  15, RAT, 1, PIPER, END_OF_WAVE,
  10, RAT, 2, PIPER, END_OF_LEVEL,

  // Level 14 - Holy Order
  3, MONK, END_OF_WAVE,
  2, CHAMPION, 2, MONK, END_OF_WAVE,
  2, CLERIC, 2, CHAMPION, 1, MONK, END_OF_WAVE,
  4, MONK, 2, CHAMPION, 2, CLERIC, 1, WIZARD, END_OF_LEVEL,

  // Level 15 - Torches and Pitchforks
  30, MOB, END_OF_WAVE,
  30, MOB, 2, RAGE_KNIGHT, 30, MOB, END_OF_WAVE,
  2, CHAMPION, 2, RAGE_KNIGHT, END_OF_LEVEL,

  // Level 16 - Witching Hour
  2, WIZARD, 2, WITCH, END_OF_WAVE,
  4, ARCHER, 2, EXORCIST, 3, WITCH, END_OF_WAVE,
  3, WIZARD, 2, EXORCIST, 2, SHELL_KNIGHT, 2, WITCH, END_OF_LEVEL,

  // Level 17 - Berserkers
  3, RAGE_KNIGHT, END_OF_WAVE,
  6, BANDIT, 3, RAGE_KNIGHT, END_OF_WAVE,
  4, RAGE_KNIGHT, 2, MONK, END_OF_WAVE,
  1, OGRE, 4, BOMBER, END_OF_LEVEL,

  // Level 18 - The Royal Army
  12, ROYAL_GUARD, END_OF_WAVE,
  10, ROYAL_GUARD, 4, ARCHER, 2, MONK, END_OF_WAVE,
  15, ROYAL_GUARD, 2, CHAMPION, 1, WIZARD, END_OF_WAVE,
  1, GOLEM, 6, ROYAL_GUARD, 2, CLERIC, END_OF_LEVEL,

  // Level 19 - Everyone At Once
  8, VILLAGER, 4, BANDIT, 3, ARCHER, END_OF_WAVE,
  2, SHELL_KNIGHT, 2, RAGE_KNIGHT, 2, MONK, END_OF_WAVE,
  1, PIPER, 8, RAT, 2, WIZARD, 2, CHAMPION, END_OF_WAVE,
  4, SCOUT, 2, WITCH, 2, EXORCIST, 1, OGRE, 2, GRAVEDIGGER, END_OF_LEVEL,

  // Level 20 - The King's Revenge
  6, ROYAL_GUARD, END_OF_WAVE,
  1, THE_KING, 2, CHAMPION, END_OF_LEVEL,
];

// Endless mode (level 21+): build each level on the fly, harder every time.
const TIERS = [
  [VILLAGER, BANDIT, ARCHER, SCOUT, BOMBER, GRAVEDIGGER],
  [MONK, CHAMPION, SHELL_KNIGHT, CLERIC, WITCH, EXORCIST],
  [RAGE_KNIGHT, ROYAL_GUARD, WIZARD, OGRE, GOLEM],
];

function endlessLevel(n: number) {
  let k = n - 20, out: number[] = [];
  // exactly 3 waves per endless level, so the power-up shop opens every 3 waves
  for (let w = 0; w < 3; w++) {
    for (let t = 0; t < TIERS.length; t++) {
      let tier = TIERS[t];
      let count = Math.max(0, Math.round((2 + k / 2) / (t + 1) + randomInt(3) - 1 - (t ? 2 - Math.min(2, k / 4) : 0)));
      if (count) out.push(count, tier[randomInt(tier.length)]);
    }
    if (w < 2) out.push(END_OF_WAVE);
  }
  if (k % 5 === 0) out.push(1, THE_KING, 4, ROYAL_GUARD); // boss every 5th endless level
  else if (k % 5 === 3) out.push(12 + k, RAT, 1, PIPER);
  else if (k % 4 === 2) out.push(20 + 2 * k, MOB);
  else if (k % 4 === 1) out.push(1 + (k / 6 | 0), GOLEM, 2 + (k / 4 | 0), CLERIC);
  else if (k % 4 === 3) out.push(3 + (k / 3 | 0), WITCH, 2, EXORCIST);
  else out.push(1 + (k / 3 | 0), CHAMPION, 1 + (k / 5 | 0), OGRE);
  out.push(END_OF_LEVEL);
  return out;
}

let timer = 0;
let cursor = 0;

export function isLevelFinished() {
  return LEVELS[cursor] === END_OF_LEVEL && isCleared();
}

export function isComplete() {
  return false; // the campaign now runs into endless mode
}

export let nextLevel = () => {
  cursor++;
  game.level++;
  if (cursor >= LEVELS.length) LEVELS.push(...endlessLevel(game.level + 1));
  if (game.level === 10) game.dialogue = ["", "The King had fallen... but his army had not.", "         ACT II: The Kingdom Strikes Back"];
  if (game.level === 20) game.dialogue = ["", "The King fell. Again.", "     ENDLESS NIGHT: how long can Norman last?"];
  game.onLevelStart();
};

// ?level=N in the page URL starts at that level (for testing)
export function skipToLevel(n: number) {
  while (game.level < n - 1) {
    while (LEVELS[cursor] !== END_OF_LEVEL) cursor++;
    cursor++;
    game.level++;
    if (cursor >= LEVELS.length) LEVELS.push(...endlessLevel(game.level + 1));
  }
}

export function updateLevel(dt: number) {
  let cmd = LEVELS[cursor];
  if ((timer -= dt) > 0) {}
  else if (cmd === END_OF_WAVE) isCleared() && cursor++;
  else if (cmd === END_OF_LEVEL) {}
  else if (cmd) {
    LEVELS[cursor]--; // Decrement quantity
    let id = LEVELS[cursor + 1];
    let unit = LOOKUP[id]();
    game.spawn(unit);
    timer = unit.updateSpeed + (DELAYS[id]?.() || 0);
  } else {
    cursor += 2;
  }
}

function isCleared() {
  return !game.objects.some(object => object.is(LIVING));
}
