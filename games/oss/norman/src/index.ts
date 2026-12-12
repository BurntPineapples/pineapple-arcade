import * as sprites from "./sprites.json";
import { init, updateParticles, updateTweens } from "./engine";
import { Game, INTRO, PLAYING, SHOPPING, WIN } from "./game";
import { render, screenToSceneCoords } from "./renderer";
import { Cast, Resurrect } from "./actions";
import { angleBetweenPoints } from "./helpers";
import { Player } from "./objects";
import { isComplete, isLevelFinished, skipToLevel, updateLevel } from "./levels";
import { Studious, Bleed, Bouncing, Tearstone, Ceiling, Drunkard, Salvage, Chilly, Hunter, Knockback, Rain, Seer, Doubleshot, Streak, Weightless, Electrodynamics, Impatience, Giants, Avarice, Hardened, Allegiance, Triplecast, Piercing, Martyr, Ossuary, Storm, Gravecaller, Executioner, GraveRobber, Vampirism, Greed, Overclock, SecondWind, BoneRain, Focus, Permafrost, Plague, Boons, Inferno, Ricochet, SoulSiphon, Haunt, BoneWall, FrostNova, Meteor, Hex, SoulShield, Boomerang, Overkill } from "./rituals";
import { buy, enterShop, selectShopIndex, shop } from "./shop";
import { dust } from "./fx";
import { BPM, play } from "./sounds";
import { March } from "./behaviours";

let player = Player();
player.sprite = sprites.skull;
let game = new Game(player);
let paused = false;

const ARROW_UP = 38;
const ARROW_DOWN = 40;
const SPACE = 32;
const ENTER = 13;
const KEY_P = 80;

const INTRO_DIALOGUE = [
  "Norman wasn't a particularly popular necromancer...",
  "         The other villagers hunted him.",
  "     Sometimes they even finished the job (@)",
  "  But like any self-respecting necromancer...",
  "        Norman just brought himself back.",
];

const OUTRO_DIALOGUE = [
  "",
  "It was over.",
  "Norman was able to study peacefully.",
  "But he knew that eventually, they'd be back.",
  "THE END",
];

onpointerup = () => {
  if (game.state === INTRO) {
    play();
    game.state = PLAYING;
    game.player.sprite = sprites.norman_arms_down;
  }

  Cast();
}

onpointermove = ({ clientX, clientY }) => {
  let p1 = player.center();
  let p2 = screenToSceneCoords(clientX, clientY);
  game.spell.targetAngle = angleBetweenPoints(p1, p2);
}

onkeydown = ({ which: key }) => {
  if (game.state === PLAYING) {
    if (key === SPACE) Resurrect();
    if (key === KEY_P) paused = !paused;
  } else if (game.state === SHOPPING) {
    if (key === ARROW_UP) selectShopIndex(-1);
    if (key === ARROW_DOWN) selectShopIndex(+1);
    if (key === ENTER) buy();
  }
}

let normanIsBouncing = false;

function update(dt: number) {
  updateDialogue(dt);
  render(dt);
  if (paused) return;

  if (game.state === PLAYING) {
    updateLevel(dt);
  }

  if (game.state !== INTRO) {
    game.update(dt);
  }

  updateTweens(dt);
  updateParticles(dt);


  if (game.state === PLAYING && isLevelFinished()) {
    if (isComplete()) {
      onWin();
    } else {
      game.onLevelEnd();
      enterShop();
    }
  }

  if (game.level === 2 && !normanIsBouncing) {
    game.player.addBehaviour(new March(game.player, 0));
    game.player.updateClock = 100;
    game.player.updateSpeed = 60_000 / BPM * 2;
    normanIsBouncing = true;
  }
}

function onWin() {
  game.state = WIN;
  game.dialogue = OUTRO_DIALOGUE;
}

let dialogueTimer = 0;

function updateDialogue(dt: number) {
  if ((dialogueTimer += dt) > 4000) {
    game.dialogue.shift()
    dialogueTimer = 0;

    // If the player watched the whole dialogue, remind them to click to start
    if (game.state === INTRO && game.dialogue.length === 0) {
      game.dialogue.push("                (Click to begin)");
    }
  }
}

game.addRitual(Streak);
game.addRitual(Boons);

shop.rituals = [
  Bouncing,
  Ceiling,
  Rain,
  Doubleshot,
  Hunter,
  Weightless,
  Knockback,
  Drunkard,
  Seer,
  Tearstone,
  Impatience,
  Bleed,
  Salvage,
  Studious,
  Electrodynamics,
  Chilly,
  Giants,
  Avarice,
  Hardened,
  Allegiance,
  Triplecast,
  Piercing,
  Martyr,
  Ossuary,
  Storm,
  Gravecaller,
  Executioner,
  GraveRobber,
  Vampirism,
  Greed,
  Overclock,
  SecondWind,
  BoneRain,
  Focus,
  Permafrost,
  Plague,
  Inferno,
  Ricochet,
  SoulSiphon,
  Haunt,
  BoneWall,
  FrostNova,
  Meteor,
  Hex,
  SoulShield,
  Boomerang,
  Overkill,
];

game.dialogue = INTRO_DIALOGUE;
let startLevel = +(new URLSearchParams(location.search).get("level") || 0);
if (startLevel > 1) skipToLevel(startLevel);

init(game.stage.width, game.stage.height, update);
dust().burst(200);
