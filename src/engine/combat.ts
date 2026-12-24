import type {
  ElementType,
  EnemyFaction,
  EnemyInstance,
  PlayerState,
  StatBlock,
} from '../types/game';

export interface AsheAttackResult {
  damage: number;
  isCrit: boolean;
  critChance: number;
  elementalMultiplier: number;
  elementalBonus: boolean;
  elementalWeak: boolean;
}

export interface EnemyAttackResult {
  damage: number;
  blocked: boolean;
  blockChance: number;
  shieldRelation: 'neutral' | 'resist' | 'enemy_bonus';
  effectiveDef: number;
}

export function getWeaponElementMultiplier(
  weaponElement: ElementType,
  enemyFaction: EnemyFaction,
): { multiplier: number; elementalBonus: boolean; elementalWeak: boolean } {
  if (weaponElement === 'normal' || enemyFaction === 'normal') {
    return { multiplier: 1.0, elementalBonus: false, elementalWeak: false };
  }

  if (weaponElement === 'silver' && enemyFaction === 'werewolf') {
    return { multiplier: 1.5, elementalBonus: true, elementalWeak: false };
  }
  if (weaponElement === 'silver' && enemyFaction === 'draugr') {
    return { multiplier: 0.65, elementalBonus: false, elementalWeak: true };
  }
  if (weaponElement === 'sunfire' && enemyFaction === 'draugr') {
    return { multiplier: 1.5, elementalBonus: true, elementalWeak: false };
  }
  if (weaponElement === 'sunfire' && enemyFaction === 'werewolf') {
    return { multiplier: 0.65, elementalBonus: false, elementalWeak: true };
  }

  return { multiplier: 1.0, elementalBonus: false, elementalWeak: false };
}

/**
 * Pure calculation for Ashe's strike against an enemy.
 * - Base damage = totalAtk
 * - Element multiplier: x1.5 (bonus), x0.65 (weak), x1.0 (neutral)
 * - Crit chance = min(0.65, totalLck / (totalLck + 115)), multiplier = x1.75 (multiplicative with element!)
 * - Enemy DEF reduction = max(1, round(rawDmg - enemy.def * 0.45))
 */
export function calculateAsheAttack(
  totalAtk: number,
  totalLck: number,
  weaponElement: ElementType,
  enemy: Pick<EnemyInstance, 'faction' | 'def'>,
  rng: () => number = Math.random,
): AsheAttackResult {
  const safeAtk = Math.max(1, totalAtk);
  const safeLck = Math.max(0, totalLck);

  const { multiplier, elementalBonus, elementalWeak } =
    getWeaponElementMultiplier(weaponElement, enemy.faction);

  const critChance = Math.min(0.65, safeLck / (safeLck + 115));
  const isCrit = rng() < critChance;

  const afterElement = safeAtk * multiplier;
  const rawDmg = isCrit ? afterElement * 1.75 : afterElement;
  const damage = Math.max(1, Math.round(rawDmg - enemy.def * 0.45));

  return {
    damage,
    isCrit,
    critChance,
    elementalMultiplier: multiplier,
    elementalBonus,
    elementalWeak,
  };
}

/**
 * Pure calculation for an enemy strike against Ashe.
 * - Full block (0 dmg): requires equipped shield; chance depends ONLY on totalLck: min(0.60, totalLck / (totalLck + 130))
 * - Matching shield element: effectiveDef = totalDef * 1.45, enemy dmg x0.75 (ODPORNOŚĆ)
 * - Opposite shield element: effectiveDef = totalDef * 0.6, enemy dmg x1.5 (ELEMENTAL BONUS WROGA!)
 * - Neutral / no shield: effectiveDef = totalDef, enemy dmg x1.0
 * - Final damage = max(1, round(enemyRawDmg - effectiveDef * 0.5))
 */
export function calculateEnemyAttack(
  enemy: Pick<EnemyInstance, 'atk' | 'faction'>,
  totalDef: number,
  totalLck: number,
  hasShield: boolean,
  shieldElement: ElementType,
  rng: () => number = Math.random,
): EnemyAttackResult {
  const safeLck = Math.max(0, totalLck);
  const blockChance = hasShield
    ? Math.min(0.6, safeLck / (safeLck + 130))
    : 0;

  if (hasShield && rng() < blockChance) {
    return {
      damage: 0,
      blocked: true,
      blockChance,
      shieldRelation: 'neutral',
      effectiveDef: totalDef,
    };
  }

  let shieldRelation: 'neutral' | 'resist' | 'enemy_bonus' = 'neutral';
  let effectiveDef = totalDef;
  let enemyRawDmg = enemy.atk;

  if (hasShield && shieldElement !== 'normal' && enemy.faction !== 'normal') {
    const isMatching =
      (shieldElement === 'silver' && enemy.faction === 'werewolf') ||
      (shieldElement === 'sunfire' && enemy.faction === 'draugr');

    if (isMatching) {
      shieldRelation = 'resist';
      effectiveDef = totalDef * 1.45;
      enemyRawDmg = enemy.atk * 0.75;
    } else {
      shieldRelation = 'enemy_bonus';
      effectiveDef = totalDef * 0.6;
      enemyRawDmg = enemy.atk * 1.5;
    }
  }

  const damage = Math.max(1, Math.round(enemyRawDmg - effectiveDef * 0.5));

  return {
    damage,
    blocked: false,
    blockChance,
    shieldRelation,
    effectiveDef,
  };
}

export function getXpThresholdForLevel(level: number): number {
  return Math.round(120 * Math.pow(1.32, Math.max(0, level - 1)));
}

export function applyXpAndLevelUps(
  player: PlayerState,
  gainedXp: number,
): {
  nextPlayer: PlayerState;
  leveledUp: boolean;
  previousLevel: number;
  newLevel: number;
  statGains: StatBlock | null;
} {
  let level = player.level;
  let xp = player.xp + Math.max(0, gainedXp);
  let xpToNext = player.xpToNext;
  const baseStats: StatBlock = { ...player.baseStats };
  const statGains: StatBlock = { hp: 0, atk: 0, def: 0, lck: 0 };

  while (xp >= xpToNext) {
    xp -= xpToNext;
    level += 1;
    xpToNext = getXpThresholdForLevel(level);

    // Automatic base stat growth on every level up
    baseStats.hp += 20;
    baseStats.atk += 4;
    baseStats.def += 3;
    baseStats.lck += 2;

    statGains.hp += 20;
    statGains.atk += 4;
    statGains.def += 3;
    statGains.lck += 2;
  }

  const leveledUp = level > player.level;

  return {
    nextPlayer: {
      ...player,
      level,
      xp,
      xpToNext,
      baseStats,
    },
    leveledUp,
    previousLevel: player.level,
    newLevel: level,
    statGains: leveledUp ? statGains : null,
  };
}

export function buildDefeatHint(
  enemy: EnemyInstance | undefined,
  weaponElement: ElementType,
  shieldElement: ElementType,
  hasShield: boolean,
): string {
  if (!enemy) {
    return 'Ulepsz broń i tarczę w Mikserze albo zabierz miksturę zdrowia do Czerwonego Slotu.';
  }

  if (
    hasShield &&
    ((shieldElement === 'sunfire' && enemy.faction === 'werewolf') ||
      (shieldElement === 'silver' && enemy.faction === 'draugr'))
  ) {
    return 'Twoja tarcza miała przeciwny żywioł i dała wrogowi ELEMENTAL BONUS x1.5! Zmień lub zdejmij tarczę na tę walkę.';
  }

  if (enemy.faction === 'werewolf' && weaponElement !== 'silver') {
    return 'Wilkołaki są podatne na Księżycowe Srebro (x1.5 obrażeń). Zaklnij broń Odłamkiem Srebra w Mikserze!';
  }

  if (enemy.faction === 'draugr' && weaponElement !== 'sunfire') {
    return 'Draugry są wrażliwe na Słoneczny Ogień (x1.5 obrażeń). Zaklnij broń Słonecznym Żarem w Mikserze!';
  }

  if (!hasShield) {
    return 'Załóż tarczę, aby odblokować szansę na Pełny Blok (0 obrażeń) skalowany ze Szczęściem (LCK).';
  }

  return 'Wzmocnij broń i akcesoria w Mikserze, a w trakcie walki pij mikstury przez Czerwony Slot!';
}
