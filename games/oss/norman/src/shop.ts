import { Damage } from "./actions";
import { PLAYING, RARE, Ritual, ShopItem, SHOPPING } from "./game";
import { clamp, randomInt, removeFromArray, shuffled } from "./helpers";
import { nextLevel } from "./levels";
import { useLevelSynths, useShopSynths } from "./sounds";
import { BOONS, boons } from "./rituals";

export interface Shop {
  rituals: Ritual[];
  items: ShopItem[];
  selectedIndex: number;
}

export let shop: Shop = {
  rituals: [],
  items: [],
  selectedIndex: 0,
};

export function buy() {
  let item = shop.items[shop.selectedIndex];
  if (item && item.cost <= game.souls) {
    game.souls -= item.cost;
    removeFromArray(shop.items, item);
    item.purchase();
    selectShopIndex(shop.selectedIndex);
  }
}

export function selectShopIndex(step: number) {
  shop.selectedIndex = clamp(shop.selectedIndex + step, 0, shop.items.length - 1);
}

export function enterShop() {
  game.state = SHOPPING;
  restockShop();
  game.onShopEnter();
  useShopSynths();
}

export function exitShop() {
  game.state = PLAYING;
  nextLevel();
  useLevelSynths();
}

export function restockShop() {
  let endless = game.level >= 19; // from the shop after the second King fight onward
  let exp = Math.pow(Math.min(game.level, 10) + 1, 2); // capped so upgrades stay buyable in endless mode
  let items: (ShopItem | false)[] = [
    game.player.hp < game.player.maxHp &&
      ShopItem(10 * game.level, "Heal", `Heal 1*`, () => Damage(game.player, -1)),

    ShopItem(10 * exp, "Renew", `+1* max hp`, () => {
      game.player.maxHp++;
      game.player.hp++;
    }),

    ShopItem(10 * exp, "Recharge", "+1\x7F max casts", () => game.spell.maxCasts++),

    ...createRitualItems(endless),
    ...(endless ? createBoonItems() : []),
    ShopItem(0, "Continue", endless ? "Next 3 waves" : "Begin the next level", () => exitShop()),
  ];
  shop.items = items.filter(item => item) as ShopItem[];
}

export function createRitualItems(endless = false): ShopItem[] {
  let rituals = shuffled(shop.rituals.filter(ritual => game.canAddRitual(ritual)));
  let commons = rituals.filter(r => r.rarity !== RARE);
  let rares = rituals.filter(r => r.rarity === RARE);
  let pool = endless ? rares.slice(0, 2).concat(commons.slice(0, 3)) : rares.slice(0, 1).concat(commons.slice(0, 2)); // endless: more choices for big combos
  return pool.map((ritual): ShopItem => {
    return {
      name: ritual.name,
      description: ritual.description,
      cost: ritual.rarity === RARE ? 200 + randomInt(100) : 75 + randomInt(100),
      purchase() {
        removeFromArray(shop.rituals, ritual);
        game.addRitual(ritual);
      },
    };
  });
}

function createBoonItems(): ShopItem[] {
  let available = shuffled(BOONS.filter(b => (boons.bought[b.name] || 0) < (b.max ?? 99)));
  return available.slice(0, 2).map(boon => {
    let n = boons.bought[boon.name] || 0;
    return ShopItem(Math.round(boon.base * (1 + n * 0.6)), `${boon.name} ${n + 1}`, boon.description, () => {
      boons.bought[boon.name] = n + 1;
      boon.buy();
    });
  });
}
