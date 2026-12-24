import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import {
  generateVictoryLootForLevel,
  generateWaveForLevel,
} from '../data/enemies';
import {
  createItemInstance,
  createRandomItemInstance,
} from '../data/items';
import { LEVEL_BY_ID, LEVELS } from '../data/levels';
import { INITIAL_PLAYER } from '../data/mockGameData';
import {
  applyXpAndLevelUps,
  buildDefeatHint,
  calculateAsheAttack,
  calculateEnemyAttack,
} from '../engine/combat';
import { SPECIAL_RECIPES, mixItems } from '../engine/crafting';
import {
  clearGameSave,
  loadGameSave,
  loadSoundMuted,
  saveGameState,
  saveSoundMuted,
  type GameSaveData,
} from '../utils/storage';
import {
  playBlock,
  playCrit,
  playElemental,
  playError,
  playHit,
  playLevelUp,
  playMix,
  playPotion,
  playVictory,
  setSoundEnabled,
} from '../utils/sound';
import type {
  CombatState,
  ComputedPlayerStats,
  CraftingSlotsState,
  EnemyFaction,
  EquipmentSlotKey,
  EquipmentState,
  FloatingCombatText,
  FloatingTextKind,
  ItemInstance,
  LevelDefinition,
  MapNode,
  PlayerState,
  SlotRef,
  StatBlock,
  TopSceneView,
  VictorySummary,
} from '../types/game';
import type { TooltipAnchor } from '../components/shared/ItemTooltip';

export interface ActiveDragState {
  source: SlotRef;
  item: ItemInstance;
  x: number;
  y: number;
  hoveredTarget: SlotRef | null;
}

const ZERO_STATS: StatBlock = { hp: 0, atk: 0, def: 0, lck: 0 };
const LOCKED_GEAR_MESSAGE =
  'Broń, tarczę i akcesoria można zmieniać dopiero po walce!';

function isPermanentEquipKey(key: EquipmentSlotKey): boolean {
  return (
    key === 'weapon' ||
    key === 'shield' ||
    key === 'accessory1' ||
    key === 'accessory2'
  );
}

export function serializeSlotRef(slot: SlotRef): string {
  switch (slot.zone) {
    case 'inventory':
      return `inventory:${slot.index}`;
    case 'equipment':
      return `equipment:${slot.key}`;
    case 'crafting':
      return `crafting:${slot.key}`;
    case 'loot':
      return `loot:${slot.index}`;
    case 'trash':
      return 'trash';
  }
}

export function parseSlotRef(raw: string | null | undefined): SlotRef | null {
  if (!raw) return null;
  if (raw === 'trash') return { zone: 'trash' };
  const [zone, key] = raw.split(':');
  if (zone === 'inventory') {
    const index = Number(key);
    if (!Number.isNaN(index) && index >= 0 && index < 12) {
      return { zone: 'inventory', index };
    }
  }
  if (zone === 'loot') {
    const index = Number(key);
    if (!Number.isNaN(index) && index >= 0 && index < 3) {
      return { zone: 'loot', index };
    }
  }
  if (
    zone === 'equipment' &&
    (key === 'weapon' ||
      key === 'shield' ||
      key === 'accessory1' ||
      key === 'accessory2' ||
      key === 'consumable')
  ) {
    return { zone: 'equipment', key };
  }
  if (
    zone === 'crafting' &&
    (key === 'left' || key === 'right' || key === 'result')
  ) {
    return { zone: 'crafting', key };
  }
  return null;
}

export function areSlotsEqual(a: SlotRef | null, b: SlotRef | null): boolean {
  if (!a || !b) return false;
  return serializeSlotRef(a) === serializeSlotRef(b);
}

interface GameContextValue {
  player: PlayerState;
  equipment: EquipmentState;
  inventory: (ItemInstance | null)[];
  craftingSlots: CraftingSlotsState;
  mapNodes: MapNode[];
  completedLevels: string[];
  campaignCompleted: boolean;
  activeView: TopSceneView;
  activeLevel: LevelDefinition | null;
  startLevel: (levelId: string) => void;
  returnToMap: () => void;
  isCombatActive: boolean;
  isEquipmentLocked: boolean;
  isSoundOn: boolean;
  toggleSound: () => void;
  selectedStage: MapNode;
  computedStats: ComputedPlayerStats;

  // Combat & Victory
  combat: CombatState;
  lastDefeatFaction: EnemyFaction | null;
  togglePauseCombat: () => void;
  victorySummary: VictorySummary | null;
  victoryLoot: (ItemInstance | null)[];
  collectLootByClick: (index: number) => void;
  collectAllLoot: () => void;

  // Dev, Crafting & Persistence
  addRandomLoot: () => void;
  addCraftingPack: () => void;
  unlockAllLevels: () => void;
  resetGame: () => void;
  mixCount: number;
  isMixing: boolean;
  executeMix: () => void;
  discoveredRecipes: Set<string>;
  discoverAllRecipes: () => void;
  isRecipeBookOpen: boolean;
  setRecipeBookOpen: (open: boolean) => void;
  statusMessage: string | null;
  notify: (msg: string) => void;

  // Drag & drop + Tap-to-move
  activeDrag: ActiveDragState | null;
  selectedSource: SlotRef | null;
  clearSelection: () => void;
  activeSourceSlot: SlotRef | null;
  canPickUpFrom: (slot: SlotRef) => boolean;
  canMoveItem: (source: SlotRef, target: SlotRef) => boolean;
  isSlotValidDropTarget: (target: SlotRef) => boolean;
  isSlotHoveredDuringDrag: (target: SlotRef) => boolean;
  handleSlotPointerDown: (e: ReactPointerEvent, slot: SlotRef) => void;
  handleSlotDoubleClick: (slot: SlotRef) => void;

  // Tooltip
  tooltipAnchor: TooltipAnchor | null;
  showTooltipForElement: (item: ItemInstance, el: HTMLElement) => void;
  hideTooltip: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

function createFreshInventory(): (ItemInstance | null)[] {
  const slots: (ItemInstance | null)[] = Array.from({ length: 12 }, () => null);
  // Fresh Level 1 start: 1 Small Health Potion (Level 1 is also winnable bare-handed!)
  slots[0] = createItemInstance('potion_sm_hp');
  return slots;
}

function createEmptyEquipment(): EquipmentState {
  return {
    weapon: null,
    shield: null,
    accessory1: null,
    accessory2: null,
    consumable: null,
  };
}

function createEmptyCraftingSlots(): CraftingSlotsState {
  return {
    left: null,
    right: null,
    result: null,
  };
}

function createIdleCombatState(stage: MapNode, maxHp: number): CombatState {
  return {
    stageId: stage.id,
    stageCode: stage.code,
    stageName: stage.name,
    biome: stage.biome,
    phase: 'idle',
    isPaused: false,
    wave: [],
    currentEnemyIndex: 0,
    nextTurn: 'ashe',
    currentHp: maxHp,
    tempBuffs: { ...ZERO_STATS },
    critsCount: 0,
    combatXpEarned: 0,
    asheAnim: 'idle',
    enemyAnim: 'idle',
    floatingTexts: [],
    defeatHint: '',
  };
}

function findFrontierStageId(completed: string[]): string {
  const doneSet = new Set(completed);
  for (let i = 1; i <= 25; i++) {
    const id = String(i);
    if (!doneSet.has(id)) return id;
  }
  return '25';
}

let floatingTextCounter = 1;

export function GameProvider({ children }: { children: ReactNode }) {
  // Load persisted save synchronously on first render
  const initialSaveRef = useRef<GameSaveData | null | undefined>(undefined);
  if (initialSaveRef.current === undefined) {
    initialSaveRef.current = loadGameSave();
  }
  const initialSave = initialSaveRef.current;

  const [player, setPlayer] = useState<PlayerState>(
    () => initialSave?.player ?? { ...INITIAL_PLAYER, baseStats: { ...INITIAL_PLAYER.baseStats } },
  );
  const [equipment, setEquipment] = useState<EquipmentState>(
    () => initialSave?.equipment ?? createEmptyEquipment(),
  );
  const [inventory, setInventory] = useState<(ItemInstance | null)[]>(
    () => initialSave?.inventory ?? createFreshInventory(),
  );
  const [craftingSlots, setCraftingSlots] = useState<CraftingSlotsState>(
    () => initialSave?.craftingSlots ?? createEmptyCraftingSlots(),
  );
  const [completedLevels, setCompletedLevels] = useState<string[]>(
    () => initialSave?.completedLevels ?? [],
  );
  const [discoveredRecipes, setDiscoveredRecipes] = useState<Set<string>>(
    () => new Set(initialSave?.discoveredRecipes ?? []),
  );
  const [mixCount, setMixCount] = useState<number>(
    () => initialSave?.mixCount ?? 0,
  );
  const [campaignCompleted, setCampaignCompleted] = useState<boolean>(
    () => initialSave?.campaignCompleted ?? false,
  );

  // Derive true map node states strictly from completedLevels
  const mapNodes = useMemo<MapNode[]>(() => {
    const completedSet = new Set(completedLevels);
    return LEVELS.map((lvl) => {
      if (completedSet.has(lvl.id)) {
        return { ...lvl, status: 'completed' as const };
      }
      const isUnlocked =
        !lvl.unlockRequires || completedSet.has(lvl.unlockRequires);
      return {
        ...lvl,
        status: isUnlocked ? ('current' as const) : ('locked' as const),
      };
    });
  }, [completedLevels]);

  const [activeView, setActiveView] = useState<TopSceneView>('map');
  const [isSoundOn, setIsSoundOn] = useState<boolean>(() => {
    const enabled = !loadSoundMuted();
    setSoundEnabled(enabled);
    return enabled;
  });
  const [selectedStageId, setSelectedStageId] = useState<string>(() =>
    findFrontierStageId(initialSave?.completedLevels ?? []),
  );
  const [lastDefeatFaction, setLastDefeatFaction] =
    useState<EnemyFaction | null>(null);

  const selectedStage = useMemo(
    () => mapNodes.find((n) => n.id === selectedStageId) ?? mapNodes[0],
    [mapNodes, selectedStageId],
  );

  const [combat, setCombat] = useState<CombatState>(() =>
    createIdleCombatState(
      { ...LEVELS[0], status: 'current' },
      initialSave?.player.baseStats.hp ?? INITIAL_PLAYER.baseStats.hp,
    ),
  );
  const activeLevel = useMemo<LevelDefinition | null>(
    () => LEVEL_BY_ID[combat.stageId] ?? LEVEL_BY_ID[selectedStageId] ?? null,
    [combat.stageId, selectedStageId],
  );
  const [victorySummary, setVictorySummary] = useState<VictorySummary | null>(
    null,
  );
  const [victoryLoot, setVictoryLoot] = useState<(ItemInstance | null)[]>([
    null,
    null,
    null,
  ]);

  const [activeDrag, setActiveDrag] = useState<ActiveDragState | null>(null);
  const [selectedSource, setSelectedSource] = useState<SlotRef | null>(null);
  const [tooltipAnchor, setTooltipAnchor] = useState<TooltipAnchor | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [mixesSinceLastVictory, setMixesSinceLastVictory] = useState(0);
  const [isMixing, setIsMixing] = useState(false);
  const [isRecipeBookOpen, setRecipeBookOpen] = useState(false);

  const statusTimerRef = useRef<number | null>(null);
  const mixTimerRef = useRef<number | null>(null);
  const fxTimersRef = useRef<Set<number>>(new Set());

  const isCombatActive = activeView === 'arena';
  const isEquipmentLocked =
    isCombatActive && combat.phase !== 'defeat' && combat.phase !== 'victory';

  // Auto-save snapshot ref + debounced localStorage persistence + beforeunload flush
  const saveSnapshotRef = useRef<Omit<GameSaveData, 'version' | 'savedAt'>>({
    player,
    equipment,
    inventory,
    craftingSlots,
    completedLevels,
    discoveredRecipes: Array.from(discoveredRecipes),
    mixCount,
    campaignCompleted,
  });

  saveSnapshotRef.current = {
    player,
    equipment,
    inventory,
    craftingSlots,
    completedLevels,
    discoveredRecipes: Array.from(discoveredRecipes),
    mixCount,
    campaignCompleted,
  };

  useEffect(() => {
    const saveTimer = window.setTimeout(() => {
      saveGameState(saveSnapshotRef.current);
    }, 200);
    return () => window.clearTimeout(saveTimer);
  }, [
    player,
    equipment,
    inventory,
    craftingSlots,
    completedLevels,
    discoveredRecipes,
    mixCount,
    campaignCompleted,
  ]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      saveGameState(saveSnapshotRef.current);
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  const clearFxTimers = useCallback(() => {
    fxTimersRef.current.forEach((id) => window.clearTimeout(id));
    fxTimersRef.current.clear();
  }, []);

  const scheduleFx = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      fxTimersRef.current.delete(id);
      fn();
    }, ms);
    fxTimersRef.current.add(id);
  }, []);

  const notify = useCallback((msg: string) => {
    setStatusMessage(msg);
    if (statusTimerRef.current !== null) {
      window.clearTimeout(statusTimerRef.current);
    }
    statusTimerRef.current = window.setTimeout(() => {
      setStatusMessage(null);
      statusTimerRef.current = null;
    }, 2600);
  }, []);

  // Live Stats Recalculation: Base + Weapon + Shield + Accessory 1 + Accessory 2 + Active Combat Temp Buffs
  const computedStats = useMemo<ComputedPlayerStats>(() => {
    const bonus: StatBlock = { hp: 0, atk: 0, def: 0, lck: 0 };
    const penalties: StatBlock = { hp: 0, atk: 0, def: 0, lck: 0 };

    const activeEquipKeys: EquipmentSlotKey[] = [
      'weapon',
      'shield',
      'accessory1',
      'accessory2',
    ];

    for (const key of activeEquipKeys) {
      const item = equipment[key];
      if (!item) continue;
      bonus.hp += item.stats.hp ?? 0;
      bonus.atk += item.stats.atk ?? 0;
      bonus.def += item.stats.def ?? 0;
      bonus.lck += item.stats.lck ?? 0;

      if (item.penalty) {
        penalties.hp += item.penalty.hp ?? 0;
        penalties.atk += item.penalty.atk ?? 0;
        penalties.def += item.penalty.def ?? 0;
        penalties.lck += item.penalty.lck ?? 0;
      }
    }

    const tempBuffs = isCombatActive ? combat.tempBuffs : ZERO_STATS;
    const rawHp = player.baseStats.hp + bonus.hp + penalties.hp + tempBuffs.hp;
    const maxHp = Math.max(1, rawHp);
    const liveHp =
      isCombatActive && combat.phase !== 'idle'
        ? Math.min(maxHp, Math.max(0, combat.currentHp))
        : maxHp;

    return {
      hp: liveHp,
      maxHp,
      rawHp,
      atk: player.baseStats.atk + bonus.atk + penalties.atk + tempBuffs.atk,
      def: player.baseStats.def + bonus.def + penalties.def + tempBuffs.def,
      lck: player.baseStats.lck + bonus.lck + penalties.lck + tempBuffs.lck,
      bonus,
      penalties,
      tempBuffs: { ...tempBuffs },
    };
  }, [
    player.baseStats,
    equipment,
    isCombatActive,
    combat.tempBuffs,
    combat.phase,
    combat.currentHp,
  ]);

  // Live refs for leak-free combat loop & mid-combat swaps
  const computedStatsRef = useRef(computedStats);
  computedStatsRef.current = computedStats;
  const equipmentRef = useRef(equipment);
  equipmentRef.current = equipment;
  const playerRef = useRef(player);
  playerRef.current = player;
  const mixesSinceVictoryRef = useRef(mixesSinceLastVictory);
  mixesSinceVictoryRef.current = mixesSinceLastVictory;
  const selectedStageRef = useRef(selectedStage);
  selectedStageRef.current = selectedStage;
  const combatRef = useRef(combat);
  combatRef.current = combat;
  const completedLevelsRef = useRef(completedLevels);
  completedLevelsRef.current = completedLevels;
  const campaignCompletedRef = useRef(campaignCompleted);
  campaignCompletedRef.current = campaignCompleted;
  const activeViewRef = useRef(activeView);
  activeViewRef.current = activeView;
  const isRecipeBookOpenRef = useRef(isRecipeBookOpen);
  isRecipeBookOpenRef.current = isRecipeBookOpen;
  const isEquipmentLockedRef = useRef(isEquipmentLocked);
  isEquipmentLockedRef.current = isEquipmentLocked;

  const spawnFloatingTexts = useCallback(
    (
      entries: Array<{
        target: 'ashe' | 'enemy';
        text: string;
        kind: FloatingTextKind;
      }>,
    ) => {
      const created: FloatingCombatText[] = entries.map((entry, idx) => ({
        id: `ft-${floatingTextCounter++}`,
        target: entry.target,
        text: entry.text,
        kind: entry.kind,
        offsetX: (idx % 2 === 0 ? -1 : 1) * (idx * 10),
        offsetY: idx * 20,
      }));

      setCombat((prev) => ({
        ...prev,
        floatingTexts: [...prev.floatingTexts, ...created],
      }));

      const ids = new Set(created.map((c) => c.id));
      scheduleFx(() => {
        setCombat((prev) => ({
          ...prev,
          floatingTexts: prev.floatingTexts.filter((ft) => !ids.has(ft.id)),
        }));
      }, 1100);
    },
    [scheduleFx],
  );

  // Clamp combat.currentHp if maxHp drops mid-combat
  useEffect(() => {
    if (isCombatActive && combat.phase !== 'idle' && combat.phase !== 'defeat') {
      if (combat.currentHp > computedStats.maxHp) {
        setCombat((prev) => ({
          ...prev,
          currentHp: Math.min(prev.currentHp, computedStats.maxHp),
        }));
      }
    }
  }, [isCombatActive, combat.phase, combat.currentHp, computedStats.maxHp]);

  // Cleanly exit combat and return to WorldMap
  const returnToMap = useCallback(() => {
    clearFxTimers();
    setCombat((prev) => ({
      ...prev,
      phase: 'idle',
      isPaused: false,
      tempBuffs: { ...ZERO_STATS },
      floatingTexts: [],
      asheAnim: 'idle',
      enemyAnim: 'idle',
    }));
    setActiveView('map');
  }, [clearFxTimers]);

  // Atomic level launcher: builds wave, fills HP, clears temp buffs/crits, locks gear, starts Arena
  const startLevel = useCallback(
    (levelId: string) => {
      const levelDef = LEVEL_BY_ID[levelId];
      if (!levelDef) {
        returnToMap();
        return;
      }

      clearFxTimers();
      const wave = generateWaveForLevel(levelDef, playerRef.current.level);
      if (!wave || wave.length === 0) {
        returnToMap();
        return;
      }

      const equipKeys: EquipmentSlotKey[] = [
        'weapon',
        'shield',
        'accessory1',
        'accessory2',
      ];
      let hpSum = playerRef.current.baseStats.hp;
      for (const k of equipKeys) {
        const it = equipmentRef.current[k];
        if (!it || !it.stats) continue;
        hpSum += it.stats.hp ?? 0;
        hpSum += it.penalty?.hp ?? 0;
      }
      const startMaxHp = Math.max(1, hpSum);

      setSelectedStageId(levelDef.id);
      setSelectedSource(null);
      setTooltipAnchor(null);
      setCombat({
        stageId: levelDef.id,
        stageCode: levelDef.code,
        stageName: levelDef.name,
        biome: levelDef.biome,
        phase: 'marching',
        isPaused: false,
        wave,
        currentEnemyIndex: 0,
        nextTurn: 'ashe',
        currentHp: startMaxHp,
        tempBuffs: { ...ZERO_STATS },
        critsCount: 0,
        combatXpEarned: levelDef.baseXp,
        asheAnim: 'idle',
        enemyAnim: 'idle',
        floatingTexts: [],
        defeatHint: '',
      });
      setActiveView('arena');
    },
    [clearFxTimers, returnToMap],
  );

  // Victory resolution: exact level baseXp + crit bonus + mix bonus, Level Up, drop table loot, Miss Fortune rescue
  const finalizeVictory = useCallback(
    (stageId: string, critsCount: number) => {
      clearFxTimers();
      const levelDef = LEVEL_BY_ID[stageId] ?? selectedStageRef.current;
      const isFirstClear = !completedLevelsRef.current.includes(levelDef.id);
      const isGrandFinale =
        levelDef.id === '25' && !campaignCompletedRef.current;

      const xpCombat = levelDef.baseXp;
      const xpCritBonus = critsCount * Math.max(4, Math.round(levelDef.baseXp * 0.08));
      const mixesCount = mixesSinceVictoryRef.current;
      const xpMixingBonus = mixesCount * 15;
      const totalXp = xpCombat + xpCritBonus + xpMixingBonus;

      const levelOutcome = applyXpAndLevelUps(playerRef.current, totalXp);
      setPlayer(levelOutcome.nextPlayer);
      setMixesSinceLastVictory(0);
      setLastDefeatFaction(null);

      if (levelOutcome.leveledUp) {
        playLevelUp();
      } else {
        playVictory();
      }

      if (isFirstClear) {
        setCompletedLevels((prev) =>
          prev.includes(levelDef.id) ? prev : [...prev, levelDef.id],
        );
      }

      if (isGrandFinale) {
        setCampaignCompleted(true);
      }

      const generatedLoot = generateVictoryLootForLevel(levelDef, isFirstClear);
      setVictoryLoot(generatedLoot);
      setVictorySummary({
        stageId: levelDef.id,
        stageCode: levelDef.code,
        stageName: levelDef.name,
        xpCombat,
        xpCritBonus,
        xpMixingBonus,
        totalXp,
        critsCount,
        mixesCount,
        leveledUp: levelOutcome.leveledUp,
        previousLevel: levelOutcome.previousLevel,
        newLevel: levelOutcome.newLevel,
        statGains: levelOutcome.statGains,
        isGrandFinale,
      });

      setCombat((prev) => ({
        ...prev,
        phase: 'victory',
        tempBuffs: { ...ZERO_STATS },
        floatingTexts: [],
        asheAnim: 'idle',
        enemyAnim: 'idle',
      }));
      setActiveView('victory');
    },
    [clearFxTimers],
  );

  // Immediate Red Slot consumable usage in combat
  const consumeItemInCombat = useCallback(
    (item: ItemInstance) => {
      const texts: Array<{
        target: 'ashe' | 'enemy';
        text: string;
        kind: FloatingTextKind;
      }> = [];

      if (item.penalty?.hp && item.penalty.hp < 0) {
        const dmg = Math.abs(item.penalty.hp);
        texts.push({
          target: 'ashe',
          text: `-${dmg} HP (TRUCIZNA!)`,
          kind: 'poison',
        });

        setCombat((prev) => {
          const nextHp = Math.max(0, prev.currentHp - dmg);
          if (nextHp <= 0) {
            return {
              ...prev,
              currentHp: 0,
              phase: 'defeat',
              asheAnim: 'hit',
              defeatHint:
                'Wypito surową Truciznę (-200 HP)! Zneutralizuj ją w Mikserze z Miksturą Zdrowia.',
            };
          }
          return {
            ...prev,
            currentHp: nextHp,
            asheAnim: 'hit',
          };
        });

        scheduleFx(() => {
          setCombat((prev) => ({ ...prev, asheAnim: 'idle' }));
        }, 320);

        spawnFloatingTexts(texts);
        notify(`Wypito ${item.name} (-${dmg} HP)!`);
        return;
      }

      const healVal = item.stats.hp ?? 0;
      const atkBuff = item.stats.atk ?? 0;
      const defBuff = item.stats.def ?? 0;
      const lckBuff = item.stats.lck ?? 0;

      if (healVal > 0) {
        texts.push({ target: 'ashe', text: `+${healVal} HP`, kind: 'heal' });
      }
      if (atkBuff > 0) {
        texts.push({ target: 'ashe', text: `+${atkBuff} ATK`, kind: 'buff' });
      }
      if (defBuff > 0) {
        texts.push({ target: 'ashe', text: `+${defBuff} DEF`, kind: 'buff' });
      }
      if (lckBuff > 0) {
        texts.push({ target: 'ashe', text: `+${lckBuff} LCK`, kind: 'buff' });
      }

      setCombat((prev) => {
        const maxHp = computedStatsRef.current.maxHp;
        return {
          ...prev,
          currentHp:
            healVal > 0
              ? Math.min(maxHp, prev.currentHp + healVal)
              : prev.currentHp,
          tempBuffs: {
            hp: prev.tempBuffs.hp,
            atk: prev.tempBuffs.atk + atkBuff,
            def: prev.tempBuffs.def + defBuff,
            lck: prev.tempBuffs.lck + lckBuff,
          },
          asheAnim: 'heal',
        };
      });

      scheduleFx(() => {
        setCombat((prev) => ({ ...prev, asheAnim: 'idle' }));
      }, 360);

      if (texts.length > 0) {
        spawnFloatingTexts(texts);
      }
      playPotion();
      notify(`Użyto: ${item.name}`);
    },
    [notify, scheduleFx, spawnFloatingTexts],
  );

  // Main Leak-Free Auto-Battler Loop
  const [combatTick, setCombatTick] = useState(0);

  useEffect(() => {
    if (activeView !== 'arena') return;
    if (combat.isPaused) return;
    if (combat.phase !== 'marching' && combat.phase !== 'fighting') return;

    if (combat.phase === 'marching') {
      const marchTimer = window.setTimeout(() => {
        setCombat((prev) => {
          if (prev.phase !== 'marching') return prev;
          return {
            ...prev,
            phase: 'fighting',
            nextTurn: 'ashe',
          };
        });
      }, 1000);
      return () => window.clearTimeout(marchTimer);
    }

    const turnTimer = window.setTimeout(() => {
      const currentCombat = combatRef.current;
      if (currentCombat.phase !== 'fighting' || currentCombat.isPaused) return;

      const enemy = currentCombat.wave[currentCombat.currentEnemyIndex];
      if (!enemy) return;

      const stats = computedStatsRef.current;
      const equip = equipmentRef.current;

      if (currentCombat.nextTurn === 'ashe') {
        const weaponElement = equip.weapon?.element ?? 'normal';
        const atkResult = calculateAsheAttack(
          stats.atk,
          stats.lck,
          weaponElement,
          enemy,
        );

        const nextEnemyHp = Math.max(0, enemy.hp - atkResult.damage);
        const texts: Array<{
          target: 'ashe' | 'enemy';
          text: string;
          kind: FloatingTextKind;
        }> = [];

        if (atkResult.isCrit) {
          playCrit();
          texts.push({
            target: 'enemy',
            text: `KRYT! -${atkResult.damage}`,
            kind: 'crit',
          });
        } else {
          playHit();
          texts.push({
            target: 'enemy',
            text: `-${atkResult.damage}`,
            kind: 'normal',
          });
        }

        if (atkResult.elementalBonus) {
          playElemental();
          texts.push({
            target: 'enemy',
            text: 'ELEMENTAL BONUS!',
            kind: 'elemental_bonus',
          });
        } else if (atkResult.elementalWeak) {
          texts.push({
            target: 'enemy',
            text: 'OPÓR ŻYWIOŁU',
            kind: 'elemental_weak',
          });
        }

        spawnFloatingTexts(texts);

        const nextCrits = currentCombat.critsCount + (atkResult.isCrit ? 1 : 0);

        if (nextEnemyHp <= 0) {
          const updatedWave = currentCombat.wave.map((e, idx) =>
            idx === currentCombat.currentEnemyIndex ? { ...e, hp: 0 } : e,
          );
          const isLastEnemy =
            currentCombat.currentEnemyIndex >= currentCombat.wave.length - 1;

          setCombat((prev) => ({
            ...prev,
            wave: updatedWave,
            critsCount: nextCrits,
            asheAnim: 'attack',
            enemyAnim: 'hit',
          }));

          scheduleFx(() => {
            setCombat((prev) => ({
              ...prev,
              asheAnim: 'idle',
              enemyAnim: 'idle',
            }));
          }, 300);

          if (isLastEnemy) {
            scheduleFx(() => {
              finalizeVictory(currentCombat.stageId, nextCrits);
            }, 600);
          } else {
            scheduleFx(() => {
              setCombat((prev) => {
                if (prev.phase !== 'fighting') return prev;
                return {
                  ...prev,
                  currentEnemyIndex: prev.currentEnemyIndex + 1,
                  phase: 'marching',
                  nextTurn: 'ashe',
                };
              });
            }, 550);
          }
          return;
        }

        const updatedWave = currentCombat.wave.map((e, idx) =>
          idx === currentCombat.currentEnemyIndex ? { ...e, hp: nextEnemyHp } : e,
        );

        setCombat((prev) => ({
          ...prev,
          wave: updatedWave,
          critsCount: nextCrits,
          nextTurn: 'enemy',
          asheAnim: 'attack',
          enemyAnim: 'hit',
        }));

        scheduleFx(() => {
          setCombat((prev) => ({
            ...prev,
            asheAnim: 'idle',
            enemyAnim: 'idle',
          }));
        }, 300);

        setCombatTick((t) => t + 1);
      } else {
        const hasShield = equip.shield !== null;
        const shieldElement = equip.shield?.element ?? 'normal';
        const enemyAtkResult = calculateEnemyAttack(
          enemy,
          stats.def,
          stats.lck,
          hasShield,
          shieldElement,
        );

        const texts: Array<{
          target: 'ashe' | 'enemy';
          text: string;
          kind: FloatingTextKind;
        }> = [];

        if (enemyAtkResult.blocked) {
          playBlock();
          texts.push({ target: 'ashe', text: 'BLOK! 0', kind: 'block' });
        } else {
          if (enemyAtkResult.isCrit) {
            playCrit();
            if (enemyAtkResult.shieldRelation === 'enemy_bonus') {
              playElemental();
            }
            texts.push({
              target: 'ashe',
              text: `KRYT WROGA! -${enemyAtkResult.damage}`,
              kind: 'enemy_crit',
            });
          } else {
            if (enemyAtkResult.shieldRelation === 'enemy_bonus') {
              playElemental();
            } else {
              playHit();
            }
            texts.push({
              target: 'ashe',
              text: `-${enemyAtkResult.damage}`,
              kind:
                enemyAtkResult.shieldRelation === 'enemy_bonus'
                  ? 'enemy_elemental_bonus'
                  : 'normal',
            });
          }

          if (enemyAtkResult.shieldRelation === 'resist') {
            texts.push({
              target: 'ashe',
              text: 'ODPORNOŚĆ',
              kind: 'resist',
            });
          } else if (enemyAtkResult.shieldRelation === 'enemy_bonus') {
            texts.push({
              target: 'ashe',
              text: 'ELEMENTAL BONUS WROGA!',
              kind: 'enemy_elemental_bonus',
            });
          }
        }

        spawnFloatingTexts(texts);

        const nextAsheHp = Math.max(
          0,
          currentCombat.currentHp - enemyAtkResult.damage,
        );

        if (nextAsheHp <= 0) {
          setLastDefeatFaction(enemy.faction);
          const hint = buildDefeatHint(
            enemy,
            equip.weapon?.element ?? 'normal',
            shieldElement,
            hasShield,
          );
          setCombat((prev) => ({
            ...prev,
            currentHp: 0,
            phase: 'defeat',
            enemyAnim: 'attack',
            asheAnim: 'hit',
            defeatHint: hint,
          }));
          scheduleFx(() => {
            setCombat((prev) => ({
              ...prev,
              asheAnim: 'idle',
              enemyAnim: 'idle',
            }));
          }, 320);
          return;
        }

        setCombat((prev) => ({
          ...prev,
          currentHp: nextAsheHp,
          nextTurn: 'ashe',
          enemyAnim: 'attack',
          asheAnim: enemyAtkResult.blocked ? 'block' : 'hit',
        }));

        scheduleFx(() => {
          setCombat((prev) => ({
            ...prev,
            asheAnim: 'idle',
            enemyAnim: 'idle',
          }));
        }, 300);

        setCombatTick((t) => t + 1);
      }
    }, 850);

    return () => window.clearTimeout(turnTimer);
  }, [
    activeView,
    combat.phase,
    combat.isPaused,
    combat.currentEnemyIndex,
    combat.nextTurn,
    combatTick,
    finalizeVictory,
    scheduleFx,
    spawnFloatingTexts,
  ]);

  // Clear any locked equipment slot selection when entering combat
  useEffect(() => {
    if (
      isEquipmentLocked &&
      selectedSource?.zone === 'equipment' &&
      isPermanentEquipKey(selectedSource.key)
    ) {
      setSelectedSource(null);
    }
  }, [isEquipmentLocked, selectedSource]);

  const getItemAtSlot = useCallback(
    (slot: SlotRef): ItemInstance | null => {
      switch (slot.zone) {
        case 'inventory':
          return inventory[slot.index] ?? null;
        case 'equipment':
          return equipment[slot.key];
        case 'crafting':
          return craftingSlots[slot.key];
        case 'loot':
          return victoryLoot[slot.index] ?? null;
        case 'trash':
          return null;
      }
    },
    [inventory, equipment, craftingSlots, victoryLoot],
  );

  const canPickUpFrom = useCallback(
    (slot: SlotRef): boolean => {
      if (isMixing && slot.zone === 'crafting') return false;
      const item = getItemAtSlot(slot);
      if (!item) return false;
      if (
        slot.zone === 'equipment' &&
        isPermanentEquipKey(slot.key) &&
        isEquipmentLocked
      ) {
        return false;
      }
      return true;
    },
    [getItemAtSlot, isEquipmentLocked, isMixing],
  );

  const isConsumableItem = (item: ItemInstance): boolean =>
    item.category === 'potion' ||
    item.category === 'food' ||
    Boolean(item.edible);

  const canAcceptItemInSlot = useCallback(
    (item: ItemInstance, target: SlotRef): boolean => {
      switch (target.zone) {
        case 'trash':
          return true;
        case 'inventory':
          return true;
        case 'loot':
          return false;
        case 'equipment':
          switch (target.key) {
            case 'weapon':
              return item.category === 'weapon' && !isEquipmentLocked;
            case 'shield':
              return item.category === 'shield' && !isEquipmentLocked;
            case 'accessory1':
            case 'accessory2':
              return item.category === 'accessory' && !isEquipmentLocked;
            case 'consumable':
              return isConsumableItem(item);
          }
          break;
        case 'crafting':
          if (isMixing) return false;
          return target.key === 'left' || target.key === 'right';
      }
      return false;
    },
    [isEquipmentLocked, isMixing],
  );

  const canMoveItem = useCallback(
    (source: SlotRef, target: SlotRef): boolean => {
      if (areSlotsEqual(source, target)) return false;
      const sourceItem = getItemAtSlot(source);
      if (!sourceItem || !canPickUpFrom(source)) return false;
      if (!canAcceptItemInSlot(sourceItem, target)) return false;

      if (target.zone === 'trash') return true;

      if (
        target.zone === 'equipment' &&
        target.key === 'consumable' &&
        isCombatActive &&
        (combat.phase === 'marching' || combat.phase === 'fighting')
      ) {
        return true;
      }

      const targetItem = getItemAtSlot(target);
      if (targetItem) {
        if (!canPickUpFrom(target)) return false;
        if (!canAcceptItemInSlot(targetItem, source)) return false;
      }
      return true;
    },
    [getItemAtSlot, canPickUpFrom, canAcceptItemInSlot, isCombatActive, combat.phase],
  );

  const moveItem = useCallback(
    (source: SlotRef, target: SlotRef): boolean => {
      if (!canMoveItem(source, target)) return false;

      const sourceItem = getItemAtSlot(source);
      if (!sourceItem) return false;

      const writeSlot = (slot: SlotRef, value: ItemInstance | null) => {
        if (slot.zone === 'inventory') {
          setInventory((prev) => {
            const next = [...prev];
            next[slot.index] = value;
            return next;
          });
        } else if (slot.zone === 'equipment') {
          setEquipment((prev) => ({ ...prev, [slot.key]: value }));
        } else if (slot.zone === 'crafting') {
          setCraftingSlots((prev) => ({ ...prev, [slot.key]: value }));
        } else if (slot.zone === 'loot') {
          setVictoryLoot((prev) => {
            const next = [...prev];
            next[slot.index] = value;
            return next;
          });
        }
      };

      if (target.zone === 'trash') {
        writeSlot(source, null);
        notify(`Wyrzucono: ${sourceItem.name}`);
        return true;
      }

      if (
        target.zone === 'equipment' &&
        target.key === 'consumable' &&
        isCombatActive &&
        (combatRef.current.phase === 'marching' ||
          combatRef.current.phase === 'fighting')
      ) {
        writeSlot(source, null);
        consumeItemInCombat(sourceItem);
        return true;
      }

      const targetItem = getItemAtSlot(target);

      if (source.zone === 'inventory' && target.zone === 'inventory') {
        setInventory((prev) => {
          const next = [...prev];
          next[target.index] = sourceItem;
          next[source.index] = targetItem;
          return next;
        });
        return true;
      }

      if (source.zone === 'equipment' && target.zone === 'equipment') {
        setEquipment((prev) => ({
          ...prev,
          [target.key]: sourceItem,
          [source.key]: targetItem,
        }));
        return true;
      }

      if (source.zone === 'crafting' && target.zone === 'crafting') {
        setCraftingSlots((prev) => ({
          ...prev,
          [target.key]: sourceItem,
          [source.key]: targetItem,
        }));
        return true;
      }

      writeSlot(source, targetItem);
      writeSlot(target, sourceItem);
      return true;
    },
    [canMoveItem, getItemAtSlot, notify, isCombatActive, consumeItemInCombat],
  );

  const collectLootByClick = useCallback(
    (index: number) => {
      const item = victoryLoot[index];
      if (!item) return;
      const freeIdx = inventory.findIndex((s) => s === null);
      if (freeIdx === -1) {
        playError();
        notify('Plecak jest pełny — zwolnij miejsce lub wyrzuć coś do Kosza');
        return;
      }
      setInventory((prev) => {
        const idx = prev.findIndex((s) => s === null);
        if (idx === -1) return prev;
        const next = [...prev];
        next[idx] = item;
        return next;
      });
      setVictoryLoot((prev) => {
        const next = [...prev];
        next[index] = null;
        return next;
      });
      setTooltipAnchor(null);
      notify(`Zabrano łup: ${item.name}`);
    },
    [victoryLoot, inventory, notify],
  );

  const collectAllLoot = useCallback(() => {
    const hasAnyLoot = victoryLoot.some(Boolean);
    if (!hasAnyLoot) return;

    const nextInventory = [...inventory];
    const nextLoot = [...victoryLoot];
    let movedCount = 0;
    let remainingCount = 0;

    for (let i = 0; i < nextLoot.length; i++) {
      const item = nextLoot[i];
      if (!item) continue;
      const freeIdx = nextInventory.findIndex((slot) => slot === null);
      if (freeIdx === -1) {
        remainingCount++;
        continue;
      }
      nextInventory[freeIdx] = item;
      nextLoot[i] = null;
      movedCount++;
    }

    if (movedCount > 0) {
      setInventory(nextInventory);
      setVictoryLoot(nextLoot);
      setTooltipAnchor(null);
    }

    if (remainingCount > 0) {
      playError();
      notify('Plecak jest pełny — zwolnij miejsce lub wyrzuć coś do Kosza');
    } else if (movedCount > 0) {
      playPotion();
      notify(`Zabrano wszystkie łupy (${movedCount})!`);
    }
  }, [victoryLoot, inventory, notify]);

  const handleSlotDoubleClick = useCallback(
    (slot: SlotRef) => {
      setSelectedSource(null);
      setTooltipAnchor(null);

      // 1. Loot slot -> move to first free inventory slot
      if (slot.zone === 'loot') {
        collectLootByClick(slot.index);
        return;
      }

      // 2. Crafting result -> move to first free inventory slot
      if (slot.zone === 'crafting' && slot.key === 'result') {
        const resultItem = craftingSlots.result;
        if (!resultItem) return;
        const freeIdx = inventory.findIndex((s) => s === null);
        if (freeIdx === -1) {
          playError();
          notify('Plecak jest pełny — zwolnij miejsce lub wyrzuć coś do Kosza');
          return;
        }
        setInventory((prev) => {
          const idx = prev.findIndex((s) => s === null);
          if (idx === -1) return prev;
          const next = [...prev];
          next[idx] = resultItem;
          return next;
        });
        setCraftingSlots((prev) => ({ ...prev, result: null }));
        notify(`Przeniesiono do plecaka: ${resultItem.name}`);
        return;
      }

      // 3. Equipment slot double-click
      if (slot.zone === 'equipment') {
        if (isPermanentEquipKey(slot.key) && isEquipmentLocked) {
          playError();
          notify(LOCKED_GEAR_MESSAGE);
          return;
        }
        if (
          slot.key === 'consumable' &&
          isEquipmentLocked &&
          equipment.consumable
        ) {
          const item = equipment.consumable;
          setEquipment((prev) => ({ ...prev, consumable: null }));
          consumeItemInCombat(item);
          return;
        }
        return;
      }

      // 4. Inventory slot double-click
      if (slot.zone === 'inventory') {
        const item = inventory[slot.index];
        if (!item) return;

        // During combat: double-clicking potion/food consumes it immediately; gear is locked!
        if (isEquipmentLocked) {
          if (isConsumableItem(item)) {
            setInventory((prev) => {
              const next = [...prev];
              next[slot.index] = null;
              return next;
            });
            consumeItemInCombat(item);
            return;
          }
          if (
            item.category === 'weapon' ||
            item.category === 'shield' ||
            item.category === 'accessory'
          ) {
            playError();
            notify(LOCKED_GEAR_MESSAGE);
          }
          return;
        }

        // Outside combat: quick-equip weapon / shield / accessory / consumable
        let targetKey: EquipmentSlotKey | null = null;
        if (item.category === 'weapon') {
          targetKey = 'weapon';
        } else if (item.category === 'shield') {
          targetKey = 'shield';
        } else if (item.category === 'accessory') {
          targetKey = !equipment.accessory1
            ? 'accessory1'
            : !equipment.accessory2
              ? 'accessory2'
              : 'accessory1';
        } else if (isConsumableItem(item)) {
          targetKey = 'consumable';
        }

        if (targetKey) {
          moveItem(slot, { zone: 'equipment', key: targetKey });
        }
      }
    },
    [
      collectLootByClick,
      craftingSlots.result,
      inventory,
      notify,
      isEquipmentLocked,
      equipment,
      consumeItemInCombat,
      moveItem,
    ],
  );

  const dragSessionRef = useRef<{
    pointerId: number;
    pointerType: string;
    startX: number;
    startY: number;
    source: SlotRef;
    item: ItemInstance;
    element: HTMLElement;
    isDragging: boolean;
    hoveredTarget: SlotRef | null;
  } | null>(null);

  const canMoveRef = useRef(canMoveItem);
  canMoveRef.current = canMoveItem;
  const moveItemRef = useRef(moveItem);
  moveItemRef.current = moveItem;
  const collectLootRef = useRef(collectLootByClick);
  collectLootRef.current = collectLootByClick;
  const consumeInCombatRef = useRef(consumeItemInCombat);
  consumeInCombatRef.current = consumeItemInCombat;
  const isCombatActiveRef = useRef(isCombatActive);
  isCombatActiveRef.current = isCombatActive;

  const findDropTargetAtPoint = (x: number, y: number): SlotRef | null => {
    const els = document.elementsFromPoint(x, y);
    for (const el of els) {
      const zoneEl = (el as HTMLElement).closest?.('[data-drop-zone]') as HTMLElement | null;
      if (zoneEl) {
        const parsed = parseSlotRef(zoneEl.dataset.dropZone);
        if (parsed) return parsed;
      }
    }
    return null;
  };

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const session = dragSessionRef.current;
      if (!session || e.pointerId !== session.pointerId) return;

      const dx = e.clientX - session.startX;
      const dy = e.clientY - session.startY;

      if (!session.isDragging && Math.hypot(dx, dy) > 6) {
        session.isDragging = true;
        setTooltipAnchor(null);
        setSelectedSource(null);
      }

      if (session.isDragging) {
        const target = findDropTargetAtPoint(e.clientX, e.clientY);
        session.hoveredTarget = target;
        setActiveDrag({
          source: session.source,
          item: session.item,
          x: e.clientX,
          y: e.clientY,
          hoveredTarget: target,
        });
      }
    };

    const finishPointer = (e: PointerEvent, cancelled: boolean) => {
      const session = dragSessionRef.current;
      if (!session || e.pointerId !== session.pointerId) return;
      dragSessionRef.current = null;

      if (session.isDragging) {
        if (!cancelled) {
          const target =
            session.hoveredTarget ?? findDropTargetAtPoint(e.clientX, e.clientY);
          if (target) {
            if (canMoveRef.current(session.source, target)) {
              moveItemRef.current(session.source, target);
            } else if (
              isEquipmentLockedRef.current &&
              target.zone === 'equipment' &&
              isPermanentEquipKey(target.key)
            ) {
              playError();
              notify(LOCKED_GEAR_MESSAGE);
            }
          }
        }
        setActiveDrag(null);
      } else if (!cancelled) {
        if (session.source.zone === 'loot') {
          collectLootRef.current(session.source.index);
          return;
        }

        if (
          session.source.zone === 'equipment' &&
          session.source.key === 'consumable' &&
          isCombatActiveRef.current &&
          (combatRef.current.phase === 'marching' ||
            combatRef.current.phase === 'fighting')
        ) {
          setEquipment((prev) => ({ ...prev, consumable: null }));
          setTooltipAnchor(null);
          setSelectedSource(null);
          consumeInCombatRef.current(session.item);
          return;
        }

        setSelectedSource((prev) => {
          if (areSlotsEqual(prev, session.source)) {
            if (session.pointerType !== 'mouse') {
              setTooltipAnchor(null);
            }
            return null;
          }
          if (session.pointerType !== 'mouse') {
            const rect = session.element.getBoundingClientRect();
            setTooltipAnchor({
              item: session.item,
              rect: {
                left: rect.left,
                top: rect.top,
                width: rect.width,
                height: rect.height,
              },
            });
          }
          return session.source;
        });
      }
    };

    const handlePointerUp = (e: PointerEvent) => finishPointer(e, false);
    const handlePointerCancel = (e: PointerEvent) => finishPointer(e, true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedSource(null);
        setTooltipAnchor(null);
        return;
      }
      if (
        (e.code === 'Space' || e.key === ' ') &&
        activeViewRef.current === 'arena' &&
        !isRecipeBookOpenRef.current &&
        (combatRef.current.phase === 'marching' ||
          combatRef.current.phase === 'fighting')
      ) {
        e.preventDefault();
        if (!e.repeat) {
          setCombat((prev) => ({ ...prev, isPaused: !prev.isPaused }));
        }
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerCancel);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerCancel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSlotPointerDown = useCallback(
    (e: ReactPointerEvent, slot: SlotRef) => {
      if (e.button === 2) return;

      if (selectedSource) {
        if (areSlotsEqual(selectedSource, slot)) {
          setSelectedSource(null);
          setTooltipAnchor(null);
          return;
        }
        if (canMoveItem(selectedSource, slot)) {
          moveItem(selectedSource, slot);
          setSelectedSource(null);
          setTooltipAnchor(null);
          return;
        }
      }

      if (
        slot.zone === 'equipment' &&
        isPermanentEquipKey(slot.key) &&
        isEquipmentLocked
      ) {
        playError();
        notify(LOCKED_GEAR_MESSAGE);
        setSelectedSource(null);
        return;
      }

      const item = getItemAtSlot(slot);
      if (item && canPickUpFrom(slot)) {
        e.preventDefault();
        dragSessionRef.current = {
          pointerId: e.pointerId,
          pointerType: e.pointerType,
          startX: e.clientX,
          startY: e.clientY,
          source: slot,
          item,
          element: e.currentTarget as HTMLElement,
          isDragging: false,
          hoveredTarget: null,
        };
      } else {
        setSelectedSource(null);
        setTooltipAnchor(null);
      }
    },
    [
      selectedSource,
      canMoveItem,
      moveItem,
      isEquipmentLocked,
      notify,
      getItemAtSlot,
      canPickUpFrom,
    ],
  );

  // Dev actions & Reset
  const addRandomLoot = useCallback(() => {
    const freeIdx = inventory.findIndex((slot) => slot === null);
    if (freeIdx === -1) {
      notify('Plecak jest pełny (12/12)! Wyrzuć coś do Kosza.');
      return;
    }
    const newItem = createRandomItemInstance();
    setInventory((prev) => {
      const idx = prev.findIndex((slot) => slot === null);
      if (idx === -1) return prev;
      const next = [...prev];
      next[idx] = newItem;
      return next;
    });
    notify(`Dodano łup: ${newItem.name}`);
  }, [inventory, notify]);

  const addCraftingPack = useCallback(() => {
    const packIds = [
      'silver_shard',
      'sunfire_ember',
      'potion_sm_atk',
      'potion_sm_lck',
      'empty_vial',
      'beast_bone',
    ];
    const freeCount = inventory.filter((slot) => slot === null).length;
    if (freeCount === 0) {
      notify('Plecak jest pełny (12/12)! Zwolnij miejsce na Paczkę Craftingu.');
      return;
    }

    const toAdd = packIds.slice(0, freeCount).map((id) => createItemInstance(id));
    setInventory((prev) => {
      const next = [...prev];
      let addedIdx = 0;
      for (let i = 0; i < next.length && addedIdx < toAdd.length; i++) {
        if (next[i] === null) {
          next[i] = toAdd[addedIdx++];
        }
      }
      return next;
    });

    if (toAdd.length === packIds.length) {
      notify('Dodano Paczkę Craftingu (6 szt.) do plecaka!');
    } else {
      notify(
        `Dodano ${toAdd.length}/${packIds.length} przedmiotów z Paczki Craftingu (brak miejsca).`,
      );
    }
  }, [inventory, notify]);

  const unlockAllLevels = useCallback(() => {
    // Completes levels 1–24 so all 28 levels (including B1, B2, B3, and Final Boss 25) are immediately unlocked,
    // while keeping Level 25 uncompleted so the Miss Fortune rescue finale can be triggered!
    const unlockedIds = Array.from({ length: 24 }, (_, idx) => String(idx + 1));
    setCompletedLevels((prev) => Array.from(new Set([...prev, ...unlockedIds])));
    setSelectedStageId('25');
    notify('Odblokowano wszystkie 28 poziomów (w tym B1–B3 i Finał 25)!');
  }, [notify]);

  const resetGame = useCallback(() => {
    clearFxTimers();
    if (mixTimerRef.current !== null) {
      window.clearTimeout(mixTimerRef.current);
      mixTimerRef.current = null;
    }
    clearGameSave();

    const freshPlayer: PlayerState = {
      ...INITIAL_PLAYER,
      baseStats: { ...INITIAL_PLAYER.baseStats },
    };
    const freshInv = createFreshInventory();
    const freshEquip = createEmptyEquipment();
    const freshCraft = createEmptyCraftingSlots();

    setPlayer(freshPlayer);
    setEquipment(freshEquip);
    setInventory(freshInv);
    setCraftingSlots(freshCraft);
    setCompletedLevels([]);
    setDiscoveredRecipes(new Set());
    setMixCount(0);
    setMixesSinceLastVictory(0);
    setCampaignCompleted(false);
    setLastDefeatFaction(null);
    setIsMixing(false);
    setSelectedSource(null);
    setTooltipAnchor(null);
    setVictorySummary(null);
    setVictoryLoot([null, null, null]);
    setSelectedStageId('1');
    setCombat(
      createIdleCombatState(
        { ...LEVELS[0], status: 'current' },
        freshPlayer.baseStats.hp,
      ),
    );
    setActiveView('map');
    notify('Rozpoczęto nową grę (zapis wyczyszczony).');
  }, [clearFxTimers, notify]);

  const executeMix = useCallback(() => {
    if (isMixing) return;
    const { left, right, result } = craftingSlots;
    if (!left || !right) return;
    if (result) {
      notify('Najpierw odbierz gotowy przedmiot ze slotu Wynik.');
      return;
    }

    const mixOutcome = mixItems(left, right);
    if (!mixOutcome.success || !mixOutcome.resultItem) {
      notify(mixOutcome.feedbackMessage);
      return;
    }

    setIsMixing(true);
    setSelectedSource(null);
    setTooltipAnchor(null);
    playMix();

    if (mixTimerRef.current !== null) {
      window.clearTimeout(mixTimerRef.current);
    }

    mixTimerRef.current = window.setTimeout(() => {
      setCraftingSlots({
        left: null,
        right: null,
        result: mixOutcome.resultItem,
      });
      setMixCount((prev) => prev + 1);
      setMixesSinceLastVictory((prev) => prev + 1);

      if (mixOutcome.recipeId) {
        const recipeId = mixOutcome.recipeId;
        const wasAlreadyKnown = discoveredRecipes.has(recipeId);
        setDiscoveredRecipes((prev) => {
          if (prev.has(recipeId)) return prev;
          const next = new Set(prev);
          next.add(recipeId);
          return next;
        });
        notify(
          wasAlreadyKnown
            ? mixOutcome.feedbackMessage
            : `Odkryto nową recepturę! ${mixOutcome.feedbackMessage}`,
        );
      } else {
        notify(mixOutcome.feedbackMessage);
      }

      setIsMixing(false);
      mixTimerRef.current = null;
    }, 350);
  }, [isMixing, craftingSlots, discoveredRecipes, notify]);

  const discoverAllRecipes = useCallback(() => {
    setDiscoveredRecipes(new Set(SPECIAL_RECIPES.map((r) => r.id)));
    notify('Odblokowano wszystkie 12 receptur specjalnych (Dev).');
  }, [notify]);

  useEffect(() => {
    return () => {
      clearFxTimers();
      if (statusTimerRef.current !== null) {
        window.clearTimeout(statusTimerRef.current);
      }
      if (mixTimerRef.current !== null) {
        window.clearTimeout(mixTimerRef.current);
      }
    };
  }, [clearFxTimers]);

  const togglePauseCombat = useCallback(() => {
    setCombat((prev) => ({ ...prev, isPaused: !prev.isPaused }));
  }, []);

  const activeSourceSlot = activeDrag?.source ?? selectedSource;

  const isSlotValidDropTarget = useCallback(
    (target: SlotRef): boolean => {
      if (!activeSourceSlot) return false;
      return canMoveItem(activeSourceSlot, target);
    },
    [activeSourceSlot, canMoveItem],
  );

  const isSlotHoveredDuringDrag = useCallback(
    (target: SlotRef): boolean => {
      if (!activeDrag?.hoveredTarget) return false;
      return areSlotsEqual(activeDrag.hoveredTarget, target);
    },
    [activeDrag],
  );

  const showTooltipForElement = useCallback(
    (item: ItemInstance, el: HTMLElement) => {
      if (dragSessionRef.current?.isDragging) return;
      const rect = el.getBoundingClientRect();
      setTooltipAnchor({
        item,
        rect: {
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        },
      });
    },
    [],
  );

  const hideTooltip = useCallback(() => {
    setTooltipAnchor(null);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedSource(null);
    setTooltipAnchor(null);
  }, []);

  const toggleSound = useCallback(() => {
    setIsSoundOn((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      saveSoundMuted(!next);
      return next;
    });
  }, []);

  const value: GameContextValue = {
    player,
    equipment,
    inventory,
    craftingSlots,
    mapNodes,
    completedLevels,
    campaignCompleted,
    activeView,
    activeLevel,
    startLevel,
    returnToMap,
    isCombatActive,
    isEquipmentLocked,
    isSoundOn,
    toggleSound,
    selectedStage,
    computedStats,
    combat,
    lastDefeatFaction,
    togglePauseCombat,
    victorySummary,
    victoryLoot,
    collectLootByClick,
    collectAllLoot,
    addRandomLoot,
    addCraftingPack,
    unlockAllLevels,
    resetGame,
    mixCount,
    isMixing,
    executeMix,
    discoveredRecipes,
    discoverAllRecipes,
    isRecipeBookOpen,
    setRecipeBookOpen,
    statusMessage,
    notify,
    activeDrag,
    selectedSource,
    clearSelection,
    activeSourceSlot,
    canPickUpFrom,
    canMoveItem,
    isSlotValidDropTarget,
    isSlotHoveredDuringDrag,
    handleSlotPointerDown,
    handleSlotDoubleClick,
    tooltipAnchor,
    showTooltipForElement,
    hideTooltip,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error('useGame musi być używane wewnątrz GameProvider');
  }
  return ctx;
}
