import * as fx from "./fx";
import * as sprites from "./sprites.json";
import { Bleeding, Damaging, DespawnTimer, Frozen, HitStreak, LightningStrike, March, Seeking } from "./behaviours";
import { Damage, Resurrect } from "./actions";
import { screenshake } from "./renderer";
import { tween } from "./engine";
import { Behaviour, GameObject, RARE, Ritual } from "./game";
import { DEG_180, distance, randomElement, randomFloat, randomInt, vectorFromAngle } from "./helpers";
import { LightningSpell, Skeleton, SkeletonLord, Spell } from "./objects";
import { CORPSE, LIVING, SPELL as SPELL_TAG, UNDEAD } from "./tags";
import { shop } from "./shop";

// Ritual tags
const NONE = 0;
const BOUNCING = 1 << 0;
const SPLITTING = 1 << 1;
const EXPLOSIVE = 1 << 2;
const HOMING = 1 << 3;
const WARDSTONES = 1 << 4;
const CASTING_RATE = 1 << 5;
const CURSE = 1 << 6;
const FROST = 1 << 7;

export let Streak: Ritual = {
  tags: NONE,
  name: "Streak",
  description: "",
  recursive: false,
  onCast: spell => spell.addBehaviour(new HitStreak(spell)),
};

export let Bouncing: Ritual = {
  tags: BOUNCING,
  name: "Bouncing",
  description: "Spells bounce",
  onCast(spell) {
    spell.addBehaviour(new DespawnTimer(spell, 3000));
    spell.despawnOnBounce = false;
    spell.bounce = 0.5;
  },
};

export let Doubleshot: Ritual = {
  tags: SPLITTING,
  exclusiveTags: SPLITTING,
  rarity: RARE,
  name: "Doubleshot",
  description: "Cast 2 spells",
  onActive() {
    game.spell.shotsPerRound = 2;
  },
}

export let Hunter: Ritual = {
  tags: HOMING,
  rarity: RARE,
  name: "Hunter",
  description: "Spells seek targets",
  onCast(projectile) {
    projectile.addBehaviour(new Seeking(projectile));
  },
}

export let Weightless: Ritual = {
  tags: NONE,
  name: "Weightless",
  description: "Spells are not affected by gravity",
  onCast(spell) {
    spell.mass = 0;
    spell.friction = 0;
    spell.bounce = 1;
  },
}

class KnockbackSpell extends Behaviour {
  onCollision(target: GameObject): void {
    // Knockback shouldn't work on the king
    if (target.mass < 1000) {
      tween(target.x, target.x + 16, 200, x => target.x = x);
    }

    // Throw objects into the air
    //for (let object of game.objects) {
    //  if (this.object.collisionMask & object.tags) {
    //    let dist = distance(this.object, object);
    //    let scale = 1 - clamp(dist / 50, 0, 1);
    //    let [vx] = vectorFromAngle(angleBetweenPoints(this.object, object));
    //    object.vx = vx * 50 * scale;
    //    object.vy = 100 * scale;
    //  }
    //}
  }
}

export let Knockback: Ritual = {
  tags: NONE,
  name: "Knockback",
  description: "Spells knock backwards",
  onCast(spell) {
    spell.addBehaviour(new KnockbackSpell(spell));
  },
};

export let Ceiling: Ritual = {
  tags: NONE,
  requiredTags: BOUNCING,
  name: "Ceiling",
  description: "Adds a ceiling",
  onActive() {
    game.stage.ceiling = 48;
  },
};

class RainSpell extends Behaviour {
  split = false;
  onFrame(): void {
    if (!this.split && this.object.vy < 0) {
      this.split = true;
      let p0 = this.object;
      let p1 = Spell();
      let p2 = Spell();
      p1.x = p2.x = p0.x;
      p1.y = p2.y = p0.y;
      p1.vx = p2.vx = p0.vx;
      p1.vy = p2.vy = p0.vy;
      p1.vx -= 20;
      p2.vx += 20;
      p1.groupId = p2.groupId = p0.groupId;
      game.onCast(p1, true);
      game.onCast(p2, true);
      game.spawn(p1);
      game.spawn(p2);
    }
  }
}

export let Rain: Ritual = {
  tags: SPLITTING,
  exclusiveTags: SPLITTING,
  rarity: RARE,
  name: "Rain",
  description: "Spells split when they drop",
  recursive: false,
  onCast(spell) {
    spell.addBehaviour(new RainSpell(spell));
  },
};

export let Drunkard: Ritual = {
  tags: NONE,
  name: "Drunkard",
  description: "2x damage, wobbly aim",
  onCast(spell) {
    spell.vx += randomInt(100) - 50;
    spell.vy += randomInt(100) - 50;
    spell.getBehaviour(Damaging)!.amount *= 2;
  },
};

export let Seer: Ritual = {
  tags: NONE,
  name: "Seer",
  description: "Spells pass through the dead",
  onCast(spell) {
    spell.collisionMask = LIVING;
  }
};

export let Tearstone: Ritual = {
  tags: NONE,
  name: "Tearstone",
  description: "2x damage when < half HP",
  onCast(spell) {
    if (game.player.hp < game.player.maxHp / 2) {
      spell.getBehaviour(Damaging)!.amount *= 3;
    }
  }
};

export let Impatience: Ritual = {
  tags: NONE,
  name: "Impatience",
  description: "Resurrection recharges 2x faster",
  onActive() {
    game.ability.cooldown /= 2;
  }
};

export let Bleed: Ritual = {
  tags: CURSE,
  name: "Bleed",
  description: "Inflicts bleed on hits",
  onCast(spell: GameObject) {
    spell.sprite = sprites.p_red_skull;
    spell.emitter!.extend({
      variants: [
        [sprites.p_red_3, sprites.p_red_2, sprites.p_red_1],
        [sprites.p_red_4, sprites.p_red_3, sprites.p_red_2],
        [sprites.p_red_3, sprites.p_red_2, sprites.p_red_1],
      ],
      frequency: 5,
      angle: [DEG_180, 0],
      mass: [20, 50],
    });
    let inflict = spell.addBehaviour();
    inflict.onCollision = target => {
      target.addBehaviour(new Bleeding(target));
    };
  }
};

export let Allegiance: Ritual = {
  tags: NONE,
  name: "Allegiance",
  description: "Summon your honour guard after resurrections",
  onResurrect() {
    for (let i = 0; i < 3; i++) {
      let unit = SkeletonLord();
      unit.updateSpeed = 200;
      game.spawn(unit, i * -15, 0);
    }
  },
};

export let Salvage: Ritual = {
  tags: NONE,
  name: "Salvage",
  description: "Corpses become souls at the end of levels",
  onLevelEnd() {
    let corpses = game.objects.filter(object => object.is(CORPSE));

    for (let corpse of corpses) {
      let emitter = fx.bones().extend({
        ...corpse.center(),
        variants: [[sprites.p_green_skull]],
        duration: [100, 1000],
      });
      emitter.burst(5);
      emitter.remove();
      game.despawn(corpse);
      game.addSouls(5);
    }
  },
};

export let Studious: Ritual = {
  tags: NONE,
  rarity: RARE,
  name: "Studious",
  description: "Rituals are 50% cheaper",
  onShopEnter() {
    for (let item of shop.items) {
      item.cost = item.cost / 2 | 0;
    }
  },
};

export let Electrodynamics: Ritual = {
  tags: NONE,
  rarity: RARE,
  name: "Electrodynamics",
  description: "Lightning strikes after hits",
  onCast(spell) {
    spell.addBehaviour(new LightningStrike(spell));
  },
};

let freezeChance = 0.1;

export let Chilly: Ritual = {
  tags: FROST,
  name: "Chilly",
  description: "10% chance to freeze enemies",
  onCast(spell) {
    if (randomFloat() <= freezeChance) {
      spell.emitter!.variants = [[sprites.p_ice_1, sprites.p_ice_2, sprites.p_ice_3]];
      spell.sprite = sprites.p_skull;
      spell.getBehaviour(Damaging)!.amount = 0;
      // Frozen has to be added before other behaviours, so that it can prevent
      // them from updating
      spell.addBehaviour().onCollision = target => {
        // King can't be frozen
        if (target.mass < 1000) {
          target.addBehaviour(new Frozen(target), 0);
        }
      };
    }
  },
};

export let Giants: Ritual = {
  tags: NONE,
  name: "Giants",
  description: "20% chance to resurrect giant skeletons",
  onResurrection(object) {
    if (randomFloat() < 0.2) {
      game.despawn(object);
      game.spawn(SkeletonLord(), object.x, object.y);
    }
  },
};

export let Avarice: Ritual = {
  tags: NONE,
  name: "Avarice",
  description: "+1 soul for each corpse you resurrect",
  onResurrection() {
    game.addSouls(1);
  },
};

export let Hardened: Ritual = {
  tags: NONE,
  name: "Hardened",
  description: "Undead have +1 HP*",
  onResurrection(object) {
    object.hp = object.maxHp += 1;
  }
};

// ---------------------------------------------------------------------------
// Pineapple Arcade additions: more rituals so long endless runs keep evolving.
// ---------------------------------------------------------------------------

// A spell created by another ritual (novas, shrapnel, bone rain). It still gets
// every ritual effect, except ones marked recursive: false (like Streak).
function extraSpell(x: number, y: number, vx: number, vy: number) {
  let spell = Spell();
  spell.x = x;
  spell.y = y;
  spell.vx = vx;
  spell.vy = vy;
  game.onCast(spell, true);
  game.spawn(spell);
  return spell;
}

function nova(x: number, y: number, count: number, speed: number) {
  for (let i = 0; i < count; i++) {
    let [vx, vy] = vectorFromAngle(i / count * Math.PI * 2);
    extraSpell(x, Math.max(y, 2), vx * speed, Math.abs(vy) * speed + 40);
  }
}

export let Triplecast: Ritual = {
  tags: NONE,
  requiredTags: SPLITTING,
  rarity: RARE,
  name: "Triplecast",
  description: "Cast 3 spells",
  onActive() {
    game.spell.shotsPerRound = Math.max(game.spell.shotsPerRound, 3);
  },
};

export let Piercing: Ritual = {
  tags: NONE,
  rarity: RARE,
  name: "Piercing",
  description: "Spells pass through 3 enemies",
  onCast(spell) {
    let hits = new Set<GameObject>();
    let base = spell.onCollision.bind(spell);
    spell.despawnOnCollision = false;
    spell.onCollision = target => {
      if (hits.has(target)) return;
      hits.add(target);
      base(target);
      if (hits.size >= 3) game.despawn(spell);
    };
  },
};

export let Martyr: Ritual = {
  tags: NONE,
  name: "Martyr",
  description: "Getting hurt releases a spell nova",
  onActive() {
    game.player.addBehaviour().onDamage = damage => {
      if (damage.amount > 0) {
        let c = game.player.center();
        nova(c.x, c.y, 8, 160);
      }
    };
  },
};

export let Ossuary: Ritual = {
  tags: NONE,
  name: "Ossuary",
  description: "Undead burst into bone spells on death",
  onDeath({ object }) {
    if (object.is(UNDEAD)) {
      let c = object.center();
      for (let i = 0; i < 3; i++) extraSpell(c.x, c.y + 4, 40 + randomInt(80), 120 + randomInt(60));
    }
  },
};

let stormTimer = 0;
export let Storm: Ritual = {
  tags: NONE,
  rarity: RARE,
  name: "Storm",
  description: "Lightning strikes enemies every 2s",
  onFrame(dt) {
    if ((stormTimer += dt) < 2000) return;
    stormTimer = 0;
    let targets = game.objects.filter(o => o.is(LIVING) && o.x < game.stage.width);
    if (!targets.length) return;
    let target = randomElement(targets);
    let bolt = LightningSpell();
    bolt.collisionMask = LIVING;
    bolt.x = target.x + target.sprite[2] / 2;
    bolt.y = game.stage.ceiling - 12;
    bolt.vy = -250;
    game.spawn(bolt);
  },
};

export let Gravecaller: Ritual = {
  tags: NONE,
  name: "Gravecaller",
  description: "Auto-resurrect when 3+ corpses lie",
  onFrame() {
    if (game.ability.timer < game.ability.cooldown) return;
    if (game.objects.filter(o => o.is(CORPSE)).length >= 3) Resurrect();
  },
};

export let Executioner: Ritual = {
  tags: NONE,
  name: "Executioner",
  description: "Spells finish enemies under 3*",
  onCast(spell) {
    spell.addBehaviour().onCollision = target => {
      if (target.is(LIVING) && target.hp > 0 && target.hp <= 2 && target.mass < 1000) {
        Damage(target, target.hp, spell);
      }
    };
  },
};

export let GraveRobber: Ritual = {
  tags: NONE,
  name: "Grave Robber",
  description: "Every enemy leaves a corpse",
  onDeath({ object }) {
    if (object.is(LIVING) && object.corpseChance > 0) object.corpseChance = 1;
  },
};

let vampKills = 0;
export let Vampirism: Ritual = {
  tags: NONE,
  name: "Vampirism",
  description: "Heal 1* every 20 kills",
  onDeath({ object }) {
    if (object.is(LIVING) && ++vampKills % 20 === 0) Damage(game.player, -1);
  },
};

export let Greed: Ritual = {
  tags: NONE,
  name: "Greed",
  description: "+2$ per kill",
  onDeath(death) {
    if (death.object.is(LIVING)) death.souls += 2;
  },
};

export let Overclock: Ritual = {
  tags: CASTING_RATE,
  name: "Overclock",
  description: "Casts recharge 2x faster",
  onActive() {
    game.spell.castRechargeRate /= 2;
  },
};

export let SecondWind: Ritual = {
  tags: NONE,
  name: "Second Wind",
  description: "Resurrecting refills your casts",
  onResurrect() {
    game.spell.casts = game.spell.maxCasts;
  },
};

export let BoneRain: Ritual = {
  tags: NONE,
  rarity: RARE,
  name: "Bone Rain",
  description: "Resurrecting rains spells from above",
  onResurrect() {
    for (let i = 0; i < 12; i++) {
      extraSpell(40 + randomInt(game.stage.width - 60), game.stage.ceiling - 20 - randomInt(30), randomInt(30) - 15, -60);
    }
  },
};

export let Focus: Ritual = {
  tags: NONE,
  name: "Focus",
  description: "Faster spells, +1 damage",
  onCast(spell) {
    spell.vx *= 1.35;
    spell.vy *= 1.35;
    spell.getBehaviour(Damaging)!.amount += 1;
  },
};

export let Permafrost: Ritual = {
  tags: NONE,
  requiredTags: FROST,
  name: "Permafrost",
  description: "Freeze chance becomes 35%",
  onActive() {
    freezeChance = 0.35;
  },
};

export let Plague: Ritual = {
  tags: NONE,
  requiredTags: CURSE,
  name: "Plague",
  description: "Bleeding spreads when victims die",
  onDeath({ object }) {
    if (!object.getBehaviour(Bleeding)) return;
    for (let other of game.objects) {
      if (other !== object && other.is(LIVING) && other.hp > 0 && distance(other, object) < 40) {
        other.addBehaviour(new Bleeding(other));
      }
    }
  },
};

// Stackable upgrades offered in every endless shop, so there is always something to buy.
export let boons = { damage: 0, armor: 0, bought: {} as Record<string, number> };

export let Boons: Ritual = {
  tags: NONE,
  name: "Boons",
  description: "",
  onCast(spell) {
    if (boons.damage) spell.getBehaviour(Damaging)!.amount += boons.damage;
  },
  onResurrection(object) {
    if (boons.armor) object.hp = object.maxHp += boons.armor;
  },
};

interface Boon { name: string; description: string; base: number; max?: number; buy(): void; }
export const BOONS: Boon[] = [
  { name: "Empower", description: "+1 spell damage (stacks)", base: 120, buy: () => boons.damage++ },
  { name: "Haste", description: "Casts recharge 20% faster (stacks)", base: 100, max: 8, buy: () => game.spell.castRechargeRate *= 0.8 },
  { name: "Necromancy", description: "Resurrect recharges 20% faster", base: 100, max: 8, buy: () => game.ability.cooldown = Math.max(1500, game.ability.cooldown * 0.8) },
  { name: "Bone Armor", description: "Undead get +1* (stacks)", base: 90, buy: () => boons.armor++ },
  { name: "Multishot", description: "+1 spell per cast (stacks)", base: 300, max: 4, buy: () => game.spell.shotsPerRound++ },
];

// ---- Second batch of Pineapple Arcade rituals ----

function hurtNear(x: number, y: number, radius: number, amount: number, dealer?: GameObject) {
  for (let object of [...game.objects]) {
    if (object.is(LIVING) && object.hp > 0) {
      let c = object.center();
      if (Math.hypot(c.x - x, c.y - y) < radius) Damage(object, amount, dealer);
    }
  }
}

function boomFx(x: number, y: number, n = 12) {
  fx.cloud({ x: x - 6, y: y - 6, w: 12, h: 12 }, [
    [sprites.p_red_1, sprites.p_red_2, sprites.p_red_3],
    [sprites.p_star_1, sprites.p_star_2, sprites.p_star_3],
    [sprites.p_red_4, sprites.p_red_3],
  ]).burst(n).remove();
}

export let Inferno: Ritual = {
  tags: EXPLOSIVE,
  rarity: RARE,
  name: "Inferno",
  description: "Spells explode on impact",
  onCast(spell) {
    spell.addBehaviour().onCollision = target => {
      let c = target.center();
      boomFx(c.x, c.y);
      hurtNear(c.x, c.y, 22, 1, spell);
    };
  },
};

export let Ricochet: Ritual = {
  tags: NONE,
  rarity: RARE,
  name: "Ricochet",
  description: "Hits chain to another enemy",
  recursive: false,
  onCast(spell) {
    spell.addBehaviour().onCollision = target => {
      let c = target.center(), best: GameObject | undefined, bd = 120;
      for (let o of game.objects) {
        if (o !== target && o.is(LIVING) && o.hp > 0) {
          let d = distance(o, target);
          if (d < bd) { bd = d; best = o; }
        }
      }
      if (best) {
        let b = best.center(), m = Math.hypot(b.x - c.x, b.y - c.y) || 1;
        extraSpell(c.x, c.y + 6, (b.x - c.x) / m * 220, (b.y - c.y) / m * 220 + 30);
      }
    };
  },
};

export let SoulSiphon: Ritual = {
  tags: NONE,
  name: "Soul Siphon",
  description: "Kills have 25% chance to refund a cast",
  onDeath({ object }) {
    if (object.is(LIVING) && randomFloat() < 0.25) {
      game.spell.casts = Math.min(game.spell.maxCasts, game.spell.casts + 1);
    }
  },
};

export let Haunt: Ritual = {
  tags: NONE,
  name: "Haunt",
  description: "15% of kills rise as skeletons",
  onDeath({ object }) {
    if (object.is(LIVING) && object.mass < 1000 && randomFloat() < 0.15) {
      let unit = Skeleton();
      game.spawn(unit, object.x, 0);
      fx.resurrect(unit).burst(8).remove();
    }
  },
};

export let BoneWall: Ritual = {
  tags: NONE,
  name: "Bone Wall",
  description: "Resurrecting raises a bone wall",
  onResurrect() {
    let wall = SkeletonLord();
    wall.behaviours = wall.behaviours.filter(b => !(b instanceof March));
    wall.hp = wall.maxHp = 6;
    wall.addBehaviour(new DespawnTimer(wall, 15000));
    game.spawn(wall, 50 + randomInt(30), 0);
  },
};

export let FrostNova: Ritual = {
  tags: NONE,
  requiredTags: FROST,
  name: "Frost Nova",
  description: "Resurrecting freezes every enemy",
  onResurrect() {
    for (let o of game.objects) {
      if (o.is(LIVING) && o.mass < 1000) {
        o.addBehaviour(new Frozen(o), 0);
        fx.cloud(o.bounds(), [[sprites.p_ice_1, sprites.p_ice_2, sprites.p_ice_3]]).burst(5).remove();
      }
    }
  },
};

let meteorCasts = 0;
export let Meteor: Ritual = {
  tags: NONE,
  rarity: RARE,
  name: "Meteor",
  description: "Every 5th cast drops a meteor",
  recursive: false,
  onCast() {
    if (++meteorCasts % 5) return;
    let targets = game.objects.filter(o => o.is(LIVING) && o.x < game.stage.width);
    let x = targets.length ? randomElement(targets).x : 150 + randomInt(150);
    let rock = Spell();
    rock.sprite = sprites.p_red_skull;
    rock.collisionMask = LIVING;
    rock.vx = -20;
    rock.vy = -260;
    rock.getBehaviour(Damaging)!.amount = 5;
    let blast = () => { let c = rock.center(); boomFx(c.x, c.y, 30); hurtNear(c.x, c.y, 40, 3, rock); screenshake(150); };
    rock.addBehaviour().onCollision = blast;
    rock.addBehaviour().onBounce = blast;
    game.spawn(rock, x + 10, game.stage.ceiling - 10);
  },
};

class Hexed extends Behaviour {
  sprite = sprites.status_bleeding;
  onDamage(damage: { amount: number }) {
    if (damage.amount > 0) damage.amount += 1;
  }
}

export let Hex: Ritual = {
  tags: CURSE,
  name: "Hex",
  description: "Hit enemies take +1 damage forever",
  onCast(spell) {
    spell.addBehaviour().onCollision = target => {
      if (target.is(LIVING)) target.addBehaviour(new Hexed(target));
    };
  },
};

let shieldKills = 0, shieldReady = false;
export let SoulShield: Ritual = {
  tags: NONE,
  name: "Soul Shield",
  description: "Every 15 kills, block the next hit",
  onActive() {
    game.player.addBehaviour().onDamage = damage => {
      if (shieldReady && damage.amount > 0) {
        damage.amount = 0;
        shieldReady = false;
        fx.cloud(game.player.bounds(), [[sprites.p_star_1, sprites.p_star_2, sprites.p_star_3]]).burst(15).remove();
      }
    };
  },
  onDeath({ object }) {
    if (object.is(LIVING) && ++shieldKills % 15 === 0) shieldReady = true;
  },
};

export let Boomerang: Ritual = {
  tags: NONE,
  name: "Boomerang",
  description: "Missed spells fly back for another go",
  onCast(spell) {
    let back = false;
    spell.addBehaviour().onBounce = () => {
      if (back) return;
      back = true;
      spell.despawnOnBounce = false;
      spell.vx = -Math.abs(spell.vx) * 0.8 - 40;
      spell.vy = 140;
      setTimeout(() => game.despawn(spell), 2500);
    };
  },
};

export let Overkill: Ritual = {
  tags: NONE,
  name: "Overkill",
  description: "Leftover damage from kills splashes",
  onDeath({ object, killer }) {
    if (killer && killer.is(SPELL_TAG) && object.is(LIVING)) {
      let c = object.center();
      hurtNear(c.x, c.y, 26, 1, killer);
    }
  },
};
