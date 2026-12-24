import type {
  EnemyClassId,
  EnemyClassTemplate,
  EnemyInstance,
  ItemInstance,
  LevelDefinition,
} from '../types/game';
import { createItemInstance } from './items';

export const ENEMY_CLASSES: Record<EnemyClassId, EnemyClassTemplate> = {
  // A. Podstawowi (small)
  footman: {
    id: 'footman',
    name: 'Zbrojny Żołdak',
    faction: 'normal',
    size: 'small',
    description: 'Najemnik w kolczudze z pogranicza. Brak podatności żywiołowych.',
  },
  werewolf_hunter: {
    id: 'werewolf_hunter',
    name: 'Wilkołak Łowca',
    faction: 'werewolf',
    size: 'small',
    description: 'Zwinna bestia z watahy. Wrażliwy na Księżycowe Srebro (x1.5).',
  },
  cursed_draugr: {
    id: 'cursed_draugr',
    name: 'Przeklęty Draugr',
    faction: 'draugr',
    size: 'small',
    description: 'Starożytny nieumarły z kurhanów. Wrażliwy na Słoneczny Ogień (x1.5).',
  },

  // B. Potężni / Elitarni (large — od Poz. 12)
  heavy_knight: {
    id: 'heavy_knight',
    name: 'Ciężkozbrojny Rycerz',
    faction: 'normal',
    size: 'large',
    description: 'Masywny weteran w pełnej płycie. Wysoki pancerz i silne uderzenia.',
  },
  werewolf_berserker: {
    id: 'werewolf_berserker',
    name: 'Wielki Wilkołak Berserker',
    faction: 'werewolf',
    size: 'large',
    description: 'Ogromny, wściekły wilkołak. Zabójczy w ataku, lecz wrażliwy na Srebro.',
  },
  draugr_chieftain: {
    id: 'draugr_chieftain',
    name: 'Starożytny Draugr Wódz',
    faction: 'draugr',
    size: 'large',
    description: 'Potężny wódz nieumarłych. Słoneczny Ogień topi jego mroczną zbroję.',
  },

  // C. Bossowie (boss)
  ancient_werewolf_alpha: {
    id: 'ancient_werewolf_alpha',
    name: 'Pradawny Wilkołak Alfa',
    faction: 'werewolf',
    size: 'boss',
    isBoss: true,
    description: 'Legendarny Side Boss watahy. Wymaga potężnej broni ze Srebra.',
  },
  cursed_knight: {
    id: 'cursed_knight',
    name: 'Przeklęty Rycerz',
    faction: 'normal',
    size: 'boss',
    isBoss: true,
    description: 'Finałowy Boss Tarasu Twierdzy. Odporny na bonusy Srebra i Słonecznego Ognia.',
  },
};

interface ClassStatProfile {
  hpMult: number;
  atkMult: number;
  defMult: number;
  lckMult: number;
}

const CLASS_PROFILES: Record<EnemyClassId, ClassStatProfile> = {
  footman: { hpMult: 1.0, atkMult: 1.0, defMult: 1.0, lckMult: 0.9 },
  werewolf_hunter: { hpMult: 0.95, atkMult: 1.1, defMult: 0.85, lckMult: 1.15 },
  cursed_draugr: { hpMult: 1.08, atkMult: 1.04, defMult: 1.2, lckMult: 0.85 },
  heavy_knight: { hpMult: 1.38, atkMult: 1.22, defMult: 1.45, lckMult: 1.0 },
  werewolf_berserker: { hpMult: 1.32, atkMult: 1.35, defMult: 1.08, lckMult: 1.3 },
  draugr_chieftain: { hpMult: 1.44, atkMult: 1.28, defMult: 1.4, lckMult: 1.05 },
  ancient_werewolf_alpha: { hpMult: 2.5, atkMult: 1.9, defMult: 1.4, lckMult: 1.8 },
  cursed_knight: { hpMult: 3.2, atkMult: 1.95, defMult: 1.65, lckMult: 1.55 },
};

let enemyInstanceCounter = 1;

/**
 * Scales an enemy instance for a given level.
 * - Level 1 footman is tuned so bare-handed Level 1 Ashe (100 HP / 10 ATK / 5 DEF / 5 LCK) always wins cleanly.
 * - Side Boss Pradawny Wilkołak Alfa at Level 15 has exact stats: 4337 HP, 709 ATK, 236 DEF, 363 LCK.
 */
export function createEnemyInstance(
  classId: EnemyClassId,
  stageLevel: number,
  playerLevel = 1,
): EnemyInstance {
  const tpl = ENEMY_CLASSES[classId];
  const level = Math.max(1, Math.round(stageLevel));

  // Level 1 starter footman anchor (guaranteed winnable unequipped at Lvl 1)
  if (classId === 'footman' && level === 1) {
    return {
      id: `enemy-${classId}-${enemyInstanceCounter++}`,
      classId,
      name: tpl.name,
      faction: tpl.faction,
      size: tpl.size,
      level: 1,
      hp: 24,
      maxHp: 24,
      atk: 9,
      def: 2,
      lck: 3,
      xpReward: 4,
      isBoss: false,
    };
  }

  // Exact Side Boss anchor: Pradawny Wilkołak Alfa at Lvl 15
  if (classId === 'ancient_werewolf_alpha') {
    if (level === 15) {
      return {
        id: `enemy-${classId}-${enemyInstanceCounter++}`,
        classId,
        name: tpl.name,
        faction: tpl.faction,
        size: tpl.size,
        level: 15,
        hp: 4337,
        maxHp: 4337,
        atk: 709,
        def: 236,
        lck: 363,
        xpReward: 480,
        isBoss: true,
      };
    }

    const scale =
      level < 15 ? Math.pow(level / 15, 3.1) : Math.pow(level / 15, 1.2);
    const maxHp = Math.max(180, Math.round(4337 * scale));
    return {
      id: `enemy-${classId}-${enemyInstanceCounter++}`,
      classId,
      name: tpl.name,
      faction: tpl.faction,
      size: tpl.size,
      level,
      hp: maxHp,
      maxHp,
      atk: Math.max(30, Math.round(709 * scale)),
      def: Math.max(15, Math.round(236 * scale)),
      lck: Math.max(18, Math.round(363 * scale)),
      xpReward: Math.max(200, Math.round(480 * scale)),
      isBoss: true,
    };
  }

  const profile = CLASS_PROFILES[classId];
  const effectiveLevel = level + Math.max(0, playerLevel - level) * 0.12;

  const baseHp = 12 + effectiveLevel * 8 + Math.pow(effectiveLevel, 1.85) * 3.1;
  const baseAtk = 4 + effectiveLevel * 2.0 + Math.pow(effectiveLevel, 1.58) * 1.15;
  const baseDef = 1 + effectiveLevel * 1.2 + Math.pow(effectiveLevel, 1.3) * 0.85;
  const baseLck = 2 + effectiveLevel * 1.2 + Math.pow(effectiveLevel, 1.22) * 0.6;

  const maxHp = Math.max(22, Math.round(baseHp * profile.hpMult));
  const atk = Math.max(8, Math.round(baseAtk * profile.atkMult));
  const def = Math.max(2, Math.round(baseDef * profile.defMult));
  const lck = Math.max(3, Math.round(baseLck * profile.lckMult));
  const xpReward = Math.max(5, Math.round(level * 12));

  return {
    id: `enemy-${classId}-${enemyInstanceCounter++}`,
    classId,
    name: tpl.name,
    faction: tpl.faction,
    size: tpl.size,
    level,
    hp: maxHp,
    maxHp,
    atk,
    def,
    lck,
    xpReward,
    isBoss: tpl.isBoss,
  };
}

export function generateWaveForLevel(
  levelDef: LevelDefinition,
  playerLevel: number,
): EnemyInstance[] {
  return levelDef.wave.map((slot) =>
    createEnemyInstance(slot.classId, slot.level, playerLevel),
  );
}

/**
 * Generates Victory loot strictly from the level's drop table (+ guaranteedFirstClearDrops on 1st clear).
 * Always returns exactly 3 loot slots.
 */
export function generateVictoryLootForLevel(
  levelDef: LevelDefinition,
  isFirstClear: boolean,
  rng: () => number = Math.random,
): (ItemInstance | null)[] {
  const slots: (ItemInstance | null)[] = [null, null, null];
  let cursor = 0;

  // 1. Place guaranteed first-clear drops first (up to 3 slots)
  if (isFirstClear && levelDef.guaranteedFirstClearDrops) {
    for (const templateId of levelDef.guaranteedFirstClearDrops) {
      if (cursor >= 3) break;
      slots[cursor++] = createItemInstance(templateId);
    }
  }

  // 2. Fill remaining loot slots from level's drop pool
  const desiredCount =
    levelDef.type === 'final-boss' ||
    levelDef.type === 'boss' ||
    levelDef.type === 'bonus' ||
    isFirstClear
      ? 3
      : 2 + Math.floor(rng() * 2); // 2 or 3 drops on normal repeat clears

  const pool = levelDef.lootPool;
  if (pool.length > 0) {
    while (cursor < Math.min(3, desiredCount)) {
      const pickedId = pool[Math.floor(rng() * pool.length)];
      slots[cursor++] = createItemInstance(pickedId);
    }
  }

  return slots;
}
