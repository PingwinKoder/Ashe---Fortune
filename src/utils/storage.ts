import { ITEM_TEMPLATES } from '../data/items';
import { LEVEL_BY_ID } from '../data/levels';
import { INITIAL_PLAYER } from '../data/mockGameData';
import {
  applyXpAndLevelUps,
  getXpThresholdForLevel,
} from '../engine/combat';
import type {
  CraftingSlotsState,
  ElementType,
  EquipmentState,
  ItemInstance,
  PartialStats,
  PlayerState,
} from '../types/game';

export const SAVE_STORAGE_KEY = 'ashe_fortune_save_v1';
export const SOUND_PREF_KEY = 'ashe_fortune_sound_muted';

export interface GameSaveData {
  version: 1;
  savedAt: number;
  player: PlayerState;
  equipment: EquipmentState;
  inventory: (ItemInstance | null)[];
  craftingSlots: CraftingSlotsState;
  completedLevels: string[];
  discoveredRecipes: string[];
  mixCount: number;
  campaignCompleted: boolean;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function safeNum(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function sanitizePartialStats(raw: unknown): PartialStats {
  if (!isObject(raw)) return {};
  const result: PartialStats = {};
  for (const key of ['hp', 'atk', 'def', 'lck'] as const) {
    const val = raw[key];
    if (typeof val === 'number' && Number.isFinite(val)) {
      result[key] = val;
    }
  }
  return result;
}

function sanitizeElement(raw: unknown, fallback: ElementType): ElementType {
  if (raw === 'normal' || raw === 'silver' || raw === 'sunfire') return raw;
  return fallback;
}

function sanitizeItem(raw: unknown): ItemInstance | null {
  if (!isObject(raw)) return null;
  const templateId = typeof raw.templateId === 'string' ? raw.templateId : '';
  const tpl = ITEM_TEMPLATES[templateId];
  if (!tpl) return null;

  const instanceId =
    typeof raw.instanceId === 'string' && raw.instanceId.length > 0
      ? raw.instanceId
      : `restored-${tpl.id}-${Math.random().toString(36).slice(2, 8)}`;

  const stats = isObject(raw.stats)
    ? sanitizePartialStats(raw.stats)
    : { ...tpl.baseStats };
  const maxCaps = isObject(raw.maxCaps)
    ? sanitizePartialStats(raw.maxCaps)
    : { ...tpl.maxCaps };

  // Migrate old saved limits: clamp innate template caps & stats to current tpl.maxCaps
  const tplCapValues = Object.values(tpl.maxCaps).filter(
    (v): v is number => typeof v === 'number' && v > 0,
  );
  const tplPrimaryCap = tplCapValues.length > 0 ? Math.max(...tplCapValues) : 0;

  for (const key of ['hp', 'atk', 'def', 'lck'] as const) {
    const innateCap = tpl.maxCaps[key];
    if (typeof innateCap === 'number') {
      maxCaps[key] = innateCap;
      if (typeof stats[key] === 'number' && stats[key]! > innateCap) {
        stats[key] = innateCap;
      }
    } else if (tplPrimaryCap > 0) {
      if (typeof maxCaps[key] === 'number' && maxCaps[key]! > tplPrimaryCap) {
        maxCaps[key] = tplPrimaryCap;
      }
      if (typeof stats[key] === 'number' && stats[key]! > tplPrimaryCap) {
        stats[key] = tplPrimaryCap;
      }
    }
  }

  const penaltyObj = isObject(raw.penalty)
    ? sanitizePartialStats(raw.penalty)
    : undefined;
  const hasPenalty =
    penaltyObj && Object.values(penaltyObj).some((v) => typeof v === 'number' && v !== 0);

  return {
    instanceId,
    templateId: tpl.id,
    name: typeof raw.name === 'string' && raw.name.length > 0 ? raw.name : tpl.name,
    category: tpl.category,
    rarity: tpl.rarity,
    icon: tpl.icon,
    accentColor:
      typeof raw.accentColor === 'string' && raw.accentColor.length > 0
        ? raw.accentColor
        : tpl.accentColor,
    stats,
    maxCaps,
    canEnchant: typeof raw.canEnchant === 'boolean' ? raw.canEnchant : tpl.canEnchant,
    element: sanitizeElement(raw.element, tpl.defaultElement ?? 'normal'),
    penalty: hasPenalty ? penaltyObj : undefined,
    edible: tpl.edible,
    description:
      typeof raw.description === 'string' && raw.description.length > 0
        ? raw.description
        : tpl.description,
  };
}

function sanitizePlayer(raw: unknown): PlayerState {
  if (!isObject(raw)) {
    return { ...INITIAL_PLAYER, baseStats: { ...INITIAL_PLAYER.baseStats } };
  }
  const rawBase = isObject(raw.baseStats) ? raw.baseStats : {};
  const level = Math.max(1, Math.round(safeNum(raw.level, INITIAL_PLAYER.level)));
  const xp = Math.max(0, Math.round(safeNum(raw.xp, INITIAL_PLAYER.xp)));
  const xpToNext = getXpThresholdForLevel(level);

  const sanitizedBase: PlayerState = {
    name: typeof raw.name === 'string' && raw.name.length > 0 ? raw.name : INITIAL_PLAYER.name,
    title: typeof raw.title === 'string' && raw.title.length > 0 ? raw.title : INITIAL_PLAYER.title,
    level,
    xp: 0,
    xpToNext,
    baseStats: {
      hp: Math.max(1, Math.round(safeNum(rawBase.hp, INITIAL_PLAYER.baseStats.hp))),
      atk: Math.max(1, Math.round(safeNum(rawBase.atk, INITIAL_PLAYER.baseStats.atk))),
      def: Math.max(0, Math.round(safeNum(rawBase.def, INITIAL_PLAYER.baseStats.def))),
      lck: Math.max(0, Math.round(safeNum(rawBase.lck, INITIAL_PLAYER.baseStats.lck))),
    },
  };

  // Re-apply saved XP against the recalculated threshold so old saves (e.g. 60/120) cleanly promote
  if (xp >= xpToNext) {
    return applyXpAndLevelUps(sanitizedBase, xp).nextPlayer;
  }

  return {
    ...sanitizedBase,
    xp,
  };
}

function sanitizeEquipment(raw: unknown): EquipmentState {
  const src = isObject(raw) ? raw : {};
  return {
    weapon: sanitizeItem(src.weapon),
    shield: sanitizeItem(src.shield),
    accessory1: sanitizeItem(src.accessory1),
    accessory2: sanitizeItem(src.accessory2),
    consumable: sanitizeItem(src.consumable),
  };
}

function sanitizeInventory(raw: unknown): (ItemInstance | null)[] {
  const arr = Array.isArray(raw) ? raw : [];
  return Array.from({ length: 12 }, (_, idx) => sanitizeItem(arr[idx]));
}

function sanitizeCraftingSlots(raw: unknown): CraftingSlotsState {
  const src = isObject(raw) ? raw : {};
  return {
    left: sanitizeItem(src.left),
    right: sanitizeItem(src.right),
    result: sanitizeItem(src.result),
  };
}

export function loadSoundMuted(): boolean {
  if (typeof window === 'undefined' || !window.localStorage) return false;
  try {
    return window.localStorage.getItem(SOUND_PREF_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveSoundMuted(muted: boolean): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(SOUND_PREF_KEY, muted ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
}

export function loadGameSave(): GameSaveData | null {
  if (typeof window === 'undefined' || !window.localStorage) {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!isObject(parsed)) {
      clearGameSave();
      return null;
    }

    const completedLevels = Array.isArray(parsed.completedLevels)
      ? Array.from(
          new Set(
            parsed.completedLevels.filter(
              (id): id is string => typeof id === 'string' && Boolean(LEVEL_BY_ID[id]),
            ),
          ),
        )
      : [];

    const discoveredRecipes = Array.isArray(parsed.discoveredRecipes)
      ? Array.from(
          new Set(
            parsed.discoveredRecipes.filter((id): id is string => typeof id === 'string'),
          ),
        )
      : [];

    return {
      version: 1,
      savedAt: safeNum(parsed.savedAt, Date.now()),
      player: sanitizePlayer(parsed.player),
      equipment: sanitizeEquipment(parsed.equipment),
      inventory: sanitizeInventory(parsed.inventory),
      craftingSlots: sanitizeCraftingSlots(parsed.craftingSlots),
      completedLevels,
      discoveredRecipes,
      mixCount: Math.max(0, Math.round(safeNum(parsed.mixCount, 0))),
      campaignCompleted: Boolean(parsed.campaignCompleted),
    };
  } catch {
    clearGameSave();
    return null;
  }
}

export function saveGameState(data: Omit<GameSaveData, 'version' | 'savedAt'>): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }

  try {
    const payload: GameSaveData = {
      version: 1,
      savedAt: Date.now(),
      ...data,
    };
    window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota / private mode errors gracefully
  }
}

export function clearGameSave(): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }

  try {
    window.localStorage.removeItem(SAVE_STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}
