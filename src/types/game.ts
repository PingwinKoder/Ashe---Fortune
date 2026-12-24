export type TopSceneView = 'map' | 'arena' | 'victory';

export type EnemyFaction = 'normal' | 'werewolf' | 'draugr';

export type EnemySize = 'small' | 'large' | 'boss';

export type EnemyClassId =
  | 'footman'
  | 'werewolf_hunter'
  | 'cursed_draugr'
  | 'heavy_knight'
  | 'werewolf_berserker'
  | 'draugr_chieftain'
  | 'ancient_werewolf_alpha'
  | 'cursed_knight';

export type StatKey = 'hp' | 'atk' | 'def' | 'lck';

export type ElementType = 'normal' | 'silver' | 'sunfire';

export type ItemCategory =
  | 'weapon'
  | 'shield'
  | 'accessory'
  | 'potion'
  | 'food'
  | 'material'
  | 'element';

export type ItemRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export type ItemIconKey =
  | 'dagger'
  | 'sword'
  | 'shadow_blade'
  | 'scimitar'
  | 'ice_blade'
  | 'runic_sword'
  | 'buckler'
  | 'steel_shield'
  | 'skull_shield'
  | 'potion'
  | 'elixir'
  | 'essence'
  | 'medallion'
  | 'bracelet'
  | 'amulet'
  | 'totem'
  | 'mark'
  | 'seal'
  | 'rune'
  | 'scroll'
  | 'book'
  | 'crown_jewel'
  | 'clover'
  | 'silver'
  | 'sunfire'
  | 'bone'
  | 'vial'
  | 'poison'
  | 'water'
  | 'apple'
  | 'rotten_apple'
  | 'pie'
  | 'berry'
  | 'sorbet';

export interface StatBlock {
  hp: number;
  atk: number;
  def: number;
  lck: number;
}

export type PartialStats = Partial<StatBlock>;

export interface ItemTemplate {
  id: string;
  name: string;
  category: ItemCategory;
  rarity: ItemRarity;
  icon: ItemIconKey;
  accentColor: string;
  baseStats: PartialStats;
  maxCaps: PartialStats;
  canEnchant: boolean;
  defaultElement?: ElementType;
  penalty?: PartialStats;
  edible?: boolean;
  description: string;
}

export interface ItemInstance {
  instanceId: string;
  templateId: string;
  name: string;
  category: ItemCategory;
  rarity: ItemRarity;
  icon: ItemIconKey;
  accentColor: string;
  stats: PartialStats;
  maxCaps: PartialStats;
  canEnchant: boolean;
  element: ElementType;
  penalty?: PartialStats;
  edible?: boolean;
  description: string;
}

export type EquipmentSlotKey =
  | 'weapon'
  | 'shield'
  | 'accessory1'
  | 'accessory2'
  | 'consumable';

export type EquipmentState = Record<EquipmentSlotKey, ItemInstance | null>;

export interface CraftingSlotsState {
  left: ItemInstance | null;
  right: ItemInstance | null;
  result: ItemInstance | null;
}

export type SlotRef =
  | { zone: 'inventory'; index: number }
  | { zone: 'equipment'; key: EquipmentSlotKey }
  | { zone: 'crafting'; key: 'left' | 'right' | 'result' }
  | { zone: 'loot'; index: number }
  | { zone: 'trash' };

export interface CharacterStats {
  hp: number;
  maxHp: number;
  def: number;
  lck: number;
  atk: number;
}

export interface ComputedPlayerStats extends CharacterStats {
  bonus: StatBlock;
  penalties: StatBlock;
  tempBuffs: StatBlock;
  rawHp: number;
}

export interface EnemyClassTemplate {
  id: EnemyClassId;
  name: string;
  faction: EnemyFaction;
  size: EnemySize;
  description: string;
  isBoss?: boolean;
}

export interface EnemyInstance {
  id: string;
  classId: EnemyClassId;
  name: string;
  faction: EnemyFaction;
  size: EnemySize;
  level: number;
  hp: number;
  maxHp: number;
  atk: number;
  def: number;
  lck: number;
  xpReward: number;
  isBoss?: boolean;
}

export type CombatPhase =
  | 'idle'
  | 'marching'
  | 'fighting'
  | 'victory'
  | 'defeat';

export type CombatTurnActor = 'ashe' | 'enemy';

export type FloatingTextKind =
  | 'normal'
  | 'crit'
  | 'enemy_crit'
  | 'elemental_bonus'
  | 'elemental_weak'
  | 'block'
  | 'enemy_elemental_bonus'
  | 'resist'
  | 'heal'
  | 'poison'
  | 'buff';

export interface FloatingCombatText {
  id: string;
  target: 'ashe' | 'enemy';
  text: string;
  kind: FloatingTextKind;
  offsetX: number;
  offsetY: number;
}

export interface CombatState {
  stageId: string;
  stageCode: string;
  stageName: string;
  biome: BiomeType;
  phase: CombatPhase;
  isPaused: boolean;
  wave: EnemyInstance[];
  currentEnemyIndex: number;
  nextTurn: CombatTurnActor;
  currentHp: number;
  tempBuffs: StatBlock;
  critsCount: number;
  combatXpEarned: number;
  asheAnim: 'idle' | 'attack' | 'hit' | 'heal' | 'block';
  enemyAnim: 'idle' | 'attack' | 'hit';
  floatingTexts: FloatingCombatText[];
  defeatHint: string;
}

export interface PlayerState {
  name: string;
  title: string;
  level: number;
  xp: number;
  xpToNext: number;
  baseStats: StatBlock;
}

export type MapActId = 1 | 2 | 3 | 4;

export type BiomeType = 'forest' | 'ruins' | 'peaks' | 'fortress';

export type MapNodeStatus = 'completed' | 'current' | 'locked';

export type MapNodeType = 'normal' | 'boss' | 'bonus' | 'final-boss';

export interface MapActMeta {
  id: MapActId;
  roman: string;
  title: string;
  subtitle: string;
  levelRange: string;
}

export interface LevelWaveSlot {
  classId: EnemyClassId;
  level: number;
}

export interface LevelDefinition {
  id: string;
  code: string;
  levelNumber: number;
  name: string;
  act: MapActId;
  biome: BiomeType;
  type: MapNodeType;
  x: number;
  y: number;
  unlockRequires?: string;
  branchFrom?: string;
  baseXp: number;
  wave: LevelWaveSlot[];
  lootPool: string[];
  guaranteedFirstClearDrops?: string[];
  keyLootPreview: string[];
}

export interface MapNode extends LevelDefinition {
  status: MapNodeStatus;
}

export interface VictorySummary {
  stageId: string;
  stageCode: string;
  stageName: string;
  xpCombat: number;
  xpCritBonus: number;
  xpMixingBonus: number;
  totalXp: number;
  critsCount: number;
  mixesCount: number;
  leveledUp: boolean;
  previousLevel: number;
  newLevel: number;
  statGains: StatBlock | null;
  isGrandFinale?: boolean;
}

export interface RecipeDefinition {
  id: string;
  number: number;
  ingredientA: string;
  ingredientB: string;
  resultName: string;
  resultSummary: string;
  hint: string;
}

export type MixPreviewSeverity = 'info' | 'ready' | 'special' | 'warning' | 'blocked';

export interface MixPreviewInfo {
  canMix: boolean;
  severity: MixPreviewSeverity;
  message: string;
  recipeId?: string;
}

export interface MixResult {
  success: boolean;
  resultItem: ItemInstance | null;
  recipeId?: string;
  feedbackMessage: string;
}
