import {
  ITEM_TEMPLATES,
  STAT_META,
  createItemInstance,
} from '../data/items';
import type {
  ElementType,
  ItemInstance,
  MixPreviewInfo,
  MixResult,
  PartialStats,
  RecipeDefinition,
  StatKey,
} from '../types/game';

const STAT_KEYS: StatKey[] = ['atk', 'def', 'hp', 'lck'];

export const SPECIAL_RECIPES: RecipeDefinition[] = [
  {
    id: 'recipe_spring_water',
    number: 1,
    ingredientA: 'Słoneczny Żar',
    ingredientB: 'Odłamek Srebra',
    resultName: 'Źródlana Woda',
    resultSummary: '10/10 HP • Materiał',
    hint: 'Połącz dwa przeciwstawne składniki żywiołowe.',
  },
  {
    id: 'recipe_fang_amulet',
    number: 2,
    ingredientA: 'Kość Bestii',
    ingredientB: 'Dowolna Mikstura Szczęścia',
    resultName: 'Amulet z Kła',
    resultSummary: '125/125 LCK • Akcesorium',
    hint: 'Surowa kość z kurhanu i odrobina płynnego szczęścia.',
  },
  {
    id: 'recipe_venom_totem',
    number: 3,
    ingredientA: 'Kość Bestii',
    ingredientB: 'Trucizna',
    resultName: 'Jadowity Totem',
    resultSummary: '75/150 ATK • Akcesorium',
    hint: 'Połącz kość bestii ze żrącym jadem.',
  },
  {
    id: 'recipe_silver_hunter_mark',
    number: 4,
    ingredientA: 'Znak Łowcy',
    ingredientB: 'Odłamek Srebra',
    resultName: 'Srebrny Znak Łowcy',
    resultSummary: '300/300 ATK • Akcesorium',
    hint: 'Odznaka gildii łowców wykąpana w Księżycowym Srebrze.',
  },
  {
    id: 'recipe_elder_hunter_seal',
    number: 5,
    ingredientA: 'Znak Łowcy',
    ingredientB: 'Znak Łowcy',
    resultName: 'Pieczęć Starszego Łowcy',
    resultSummary: '250/600 ATK i 100/600 DEF',
    hint: 'Dwie identyczne odznaki łowców połączone w jedną pieczęć.',
  },
  {
    id: 'recipe_runic_scroll',
    number: 6,
    ingredientA: 'Źródlana Woda',
    ingredientB: 'Runa Bojowa',
    resultName: 'Zapis Runiczny',
    resultSummary: '180/350 ATK, 40/80 DEF',
    hint: 'Obmyj kamienną runę krystalicznie czystą wodą.',
  },
  {
    id: 'recipe_fencing_tome',
    number: 7,
    ingredientA: 'Zapis Runiczny',
    ingredientB: 'Zapis Runiczny',
    resultName: 'Księga Fechtunku',
    resultSummary: '300/500 ATK • Akcesorium',
    hint: 'Połącz dwa zwoje runiczne w kompletny traktat walki.',
  },
  {
    id: 'recipe_fresh_apple',
    number: 8,
    ingredientA: 'Nadgniłe Jabłko',
    ingredientB: 'Dowolna Mikstura Zdrowia',
    resultName: 'Świeże Jabłko',
    resultSummary: '150 HP • Jedzenie',
    hint: 'Ulecz zepsuty owoc eliksirem przywracającym zdrowie.',
  },
  {
    id: 'recipe_travel_apple_pie',
    number: 9,
    ingredientA: 'Świeże Jabłko',
    ingredientB: 'Świeże Jabłko',
    resultName: 'Szarlotka Podróżna',
    resultSummary: '350 HP • Jedzenie',
    hint: 'Dwa chrupiące owoce z sadu dają sycący wypiek.',
  },
  {
    id: 'recipe_silver_sorbet',
    number: 10,
    ingredientA: 'Krwawa Jagoda Północy',
    ingredientB: 'Odłamek Srebra',
    resultName: 'Srebrzysty Sorbet Jagodowy',
    resultSummary: '500 HP • Jedzenie',
    hint: 'Schłodź rzadki owoc północy srebrnym odłamkiem.',
  },
  {
    id: 'recipe_purified_def_essence',
    number: 11,
    ingredientA: 'Trucizna',
    ingredientB: 'Dowolna Mikstura Zdrowia',
    resultName: 'Oczyszczona Esencja Obrony',
    resultSummary: 'DEF = HP mikstury (maks. 200 DEF i 200 HP)',
    hint: 'Zneutralizuj truciznę za pomocą mikstury leczącej.',
  },
  {
    id: 'recipe_empty_vial_essence',
    number: 12,
    ingredientA: 'Pusta Fiolka',
    ingredientB: 'Dowolny przedmiot ze statystykami',
    resultName: 'Esencja w Fiolce',
    resultSummary: 'Najwyższa statystyka (maks. 250 HP lub 200 ATK/DEF/LCK)',
    hint: 'Zamknij najmocniejszą cechę przedmiotu w pustym szkle.',
  },
];

const RECIPE_BY_ID = new Map(SPECIAL_RECIPES.map((r) => [r.id, r]));

function getPositiveStats(stats: PartialStats): Array<[StatKey, number]> {
  const result: Array<[StatKey, number]> = [];
  for (const key of STAT_KEYS) {
    const val = stats[key];
    if (typeof val === 'number' && val > 0) {
      result.push([key, val]);
    }
  }
  return result;
}

function isHealthPotion(item: ItemInstance): boolean {
  return item.category === 'potion' && (item.stats.hp ?? 0) > 0;
}

function isLuckPotion(item: ItemInstance): boolean {
  return item.category === 'potion' && (item.stats.lck ?? 0) > 0;
}

function matchUnordered(
  left: ItemInstance,
  right: ItemInstance,
  predA: (item: ItemInstance) => boolean,
  predB: (item: ItemInstance) => boolean,
): [ItemInstance, ItemInstance] | null {
  if (predA(left) && predB(right)) return [left, right];
  if (predA(right) && predB(left)) return [right, left];
  return null;
}

function buildEnchantedName(templateId: string, element: ElementType): string {
  const baseName = ITEM_TEMPLATES[templateId]?.name ?? templateId;
  if (element === 'normal') return baseName;

  const isFeminine =
    baseName.startsWith('Klinga') ||
    baseName.startsWith('Stalowa') ||
    baseName.startsWith('Tarcza');

  if (element === 'silver') {
    return `${isFeminine ? 'Srebrna' : 'Srebrny'} ${baseName}`;
  }
  return `${isFeminine ? 'Słoneczna' : 'Słoneczny'} ${baseName}`;
}

function getPrimaryStatKey(item: ItemInstance): StatKey | null {
  const tpl = ITEM_TEMPLATES[item.templateId];
  if (tpl) {
    const baseEntries = getPositiveStats(tpl.baseStats);
    if (baseEntries.length > 0) {
      // Highest base stat from template is the innate primary stat
      baseEntries.sort((a, b) => b[1] - a[1]);
      return baseEntries[0][0];
    }
  }
  const currentEntries = getPositiveStats(item.stats);
  if (currentEntries.length > 0) {
    currentEntries.sort((a, b) => b[1] - a[1]);
    return currentEntries[0][0];
  }
  return null;
}

function getPrimaryMaxCap(item: ItemInstance): number {
  const caps = Object.values(item.maxCaps).filter(
    (v): v is number => typeof v === 'number' && v > 0,
  );
  if (caps.length === 0) return 0;
  return Math.max(...caps);
}

interface FixedRecipeEvaluation {
  recipeId: string;
  item: ItemInstance;
  warningMessage?: string;
}

function evaluateFixedRecipe(
  left: ItemInstance,
  right: ItemInstance,
): FixedRecipeEvaluation | null {
  const isTpl = (id: string) => (item: ItemInstance) => item.templateId === id;

  // 1. Słoneczny Żar + Odłamek Srebra -> Źródlana Woda (10 HP)
  if (matchUnordered(left, right, isTpl('sunfire_ember'), isTpl('silver_shard'))) {
    return {
      recipeId: 'recipe_spring_water',
      item: createItemInstance('spring_water'),
    };
  }

  // 2. Kość Bestii + dowolna Mikstura Szczęścia -> Amulet z Kła (125/125 LCK)
  if (matchUnordered(left, right, isTpl('beast_bone'), isLuckPotion)) {
    const amulet = createItemInstance('fang_amulet');
    amulet.stats = { lck: 125 };
    amulet.maxCaps = { lck: 125 };
    return {
      recipeId: 'recipe_fang_amulet',
      item: amulet,
    };
  }

  // 3. Kość Bestii + Trucizna -> Jadowity Totem (75/150 ATK)
  if (matchUnordered(left, right, isTpl('beast_bone'), isTpl('poison_vial'))) {
    return {
      recipeId: 'recipe_venom_totem',
      item: createItemInstance('venom_totem'),
    };
  }

  // 4. Znak Łowcy + Odłamek Srebra -> Srebrny Znak Łowcy (300/300 ATK)
  if (matchUnordered(left, right, isTpl('hunter_mark'), isTpl('silver_shard'))) {
    return {
      recipeId: 'recipe_silver_hunter_mark',
      item: createItemInstance('silver_hunter_mark'),
    };
  }

  // 5. Znak Łowcy + Znak Łowcy -> Pieczęć Starszego Łowcy (600/600 ATK i 600/600 DEF)
  if (left.templateId === 'hunter_mark' && right.templateId === 'hunter_mark') {
    return {
      recipeId: 'recipe_elder_hunter_seal',
      item: createItemInstance('elder_hunter_seal'),
    };
  }

  // 6. Źródlana Woda + Runa Bojowa -> Zapis Runiczny
  if (matchUnordered(left, right, isTpl('spring_water'), isTpl('battle_rune'))) {
    return {
      recipeId: 'recipe_runic_scroll',
      item: createItemInstance('runic_scroll'),
    };
  }

  // 7. Zapis Runiczny + Zapis Runiczny -> Księga Fechtunku (300/500 ATK)
  if (left.templateId === 'runic_scroll' && right.templateId === 'runic_scroll') {
    return {
      recipeId: 'recipe_fencing_tome',
      item: createItemInstance('fencing_tome'),
    };
  }

  // 8. Nadgniłe Jabłko + dowolna Mikstura Zdrowia -> Świeże Jabłko (150 HP)
  if (matchUnordered(left, right, isTpl('rotten_apple'), isHealthPotion)) {
    return {
      recipeId: 'recipe_fresh_apple',
      item: createItemInstance('fresh_apple'),
    };
  }

  // 9. Świeże Jabłko + Świeże Jabłko -> Szarlotka Podróżna (350 HP)
  if (left.templateId === 'fresh_apple' && right.templateId === 'fresh_apple') {
    return {
      recipeId: 'recipe_travel_apple_pie',
      item: createItemInstance('travel_apple_pie'),
    };
  }

  // 10. Krwawa Jagoda Północy + Odłamek Srebra -> Srebrzysty Sorbet Jagodowy (500 HP)
  if (matchUnordered(left, right, isTpl('north_blood_berry'), isTpl('silver_shard'))) {
    return {
      recipeId: 'recipe_silver_sorbet',
      item: createItemInstance('silver_berry_sorbet'),
    };
  }

  // 11. Trucizna + dowolna Mikstura Zdrowia -> Oczyszczona Esencja Obrony
  const poisonPair = matchUnordered(left, right, isTpl('poison_vial'), isHealthPotion);
  if (poisonPair) {
    const [, hpPotion] = poisonPair;
    const potionHp = hpPotion.stats.hp ?? 0;
    const val = Math.min(200, Math.max(1, potionHp));
    const purified = createItemInstance('essence_def');
    purified.name = 'Oczyszczona Esencja Obrony';
    purified.stats = { def: val, hp: val };
    purified.maxCaps = { def: 200, hp: 200 };
    purified.description =
      'Zneutralizowana trucizna z bonusem DEF i HP równym sile mikstury (maks. 200/200).';
    return {
      recipeId: 'recipe_purified_def_essence',
      item: purified,
    };
  }

  // 12. Pusta Fiolka (left OR right) + dowolny przedmiot ze statystykami -> Esencja w Fiolce
  const vialPair = matchUnordered(
    left,
    right,
    isTpl('empty_vial'),
    (item) => item.templateId !== 'empty_vial' && getPositiveStats(item.stats).length > 0,
  );
  if (vialPair) {
    const [, sourceItem] = vialPair;
    const posStats = getPositiveStats(sourceItem.stats);
    posStats.sort((a, b) => b[1] - a[1]);

    const [bestKey, bestVal] = posStats[0];
    const cap = bestKey === 'hp' ? 250 : 200;
    const templateMap: Record<StatKey, string> = {
      hp: 'essence_hp',
      atk: 'essence_atk',
      def: 'essence_def',
      lck: 'essence_lck',
    };

    const essence = createItemInstance(templateMap[bestKey]);
    const bottledVal = Math.min(cap, bestVal);
    essence.stats = { [bestKey]: bottledVal };
    essence.maxCaps = { [bestKey]: cap };

    let warningMessage: string;
    if (posStats.length > 1) {
      const lostLabels = posStats
        .slice(1)
        .map(([k]) => STAT_META[k].label)
        .join(', ');
      warningMessage = `Uwaga! ${sourceItem.name} zostanie zużyty i przelany do fiolki jako ${STAT_META[bestKey].label} (${bottledVal}/${cap}) — statystyka ${lostLabels} przepadnie bezpowrotnie!`;
    } else {
      warningMessage = `Uwaga! Oryginalny przedmiot (${sourceItem.name}) zostanie zużyty i przelany do fiolki jako ${STAT_META[bestKey].label} (${bottledVal}/${cap}).`;
    }

    return {
      recipeId: 'recipe_empty_vial_essence',
      item: essence,
      warningMessage,
    };
  }

  return null;
}

interface StandardUpgradePlan {
  canMix: boolean;
  resultItem?: ItemInstance;
  gainedSummaries: string[];
  displacedStat?: StatKey;
  incomingDisplacingStat?: StatKey;
  clearsPenalty: boolean;
  blockedMessage?: string;
}

function planStandardUpgrade(
  left: ItemInstance,
  right: ItemInstance,
): StandardUpgradePlan {
  const baseCap = getPrimaryMaxCap(left);
  const hasRemovablePenalty = Boolean(
    left.category === 'weapon' &&
      left.penalty &&
      Object.values(left.penalty).some((v) => typeof v === 'number' && v < 0),
  );

  if (baseCap <= 0) {
    return {
      canMix: false,
      gainedSummaries: [],
      clearsPenalty: false,
      blockedMessage:
        'Ten przedmiot w slocie Baza nie może być ulepszany statystykami — sprawdź Księgę Przepisów.',
    };
  }

  // Gather transferable positive stats from ingredient (right)
  const ingredientStats: Array<[StatKey, number]> = getPositiveStats(right.stats);

  // Special exception: Znak Łowcy in right slot guarantees ATK transfer
  if (
    right.templateId === 'hunter_mark' &&
    !ingredientStats.some(([k]) => k === 'atk')
  ) {
    ingredientStats.unshift(['atk', 125]);
  }

  if (ingredientStats.length === 0) {
    return {
      canMix: false,
      gainedSummaries: [],
      clearsPenalty: false,
      blockedMessage:
        'Składnik nie ma dodatnich statystyk do przekazania (sprawdź Księgę Przepisów).',
    };
  }

  // Sort ingredient stats so highest value is first
  ingredientStats.sort((a, b) => b[1] - a[1]);

  const primaryKey = getPrimaryStatKey(left);
  const existingLeftKeys = getPositiveStats(left.stats).map(([k]) => k);

  // Restrict transfer from multi-stat ingredients to ONE single most relevant stat:
  // 1) matches base's primary stat -> 2) matches any existing stat on base -> 3) highest positive stat on ingredient
  let chosenEntry: [StatKey, number] = ingredientStats[0];
  const primaryMatch = primaryKey
    ? ingredientStats.find(([k]) => k === primaryKey)
    : undefined;
  if (primaryMatch) {
    chosenEntry = primaryMatch;
  } else {
    const existingMatch = ingredientStats.find(([k]) =>
      existingLeftKeys.includes(k),
    );
    if (existingMatch) {
      chosenEntry = existingMatch;
    }
  }

  const nextStats: PartialStats = { ...left.stats };
  const nextCaps: PartialStats = { ...left.maxCaps };
  const gainedSummaries: string[] = [];
  let displacedStat: StatKey | undefined;
  let incomingDisplacingStat: StatKey | undefined;
  let totalGain = 0;

  const [statKey, ingVal] = chosenEntry;
  const activeKeys = getPositiveStats(nextStats).map(([k]) => k);
  const alreadyPresent = activeKeys.includes(statKey);

  // 2-stat limit check: if left already has 2 distinct positive stats and incoming is a 3rd
  if (!alreadyPresent && activeKeys.length >= 2) {
    const candidates = activeKeys.filter((k) => k !== primaryKey);
    let victim: StatKey;
    if (candidates.length > 0) {
      candidates.sort((a, b) => (nextStats[a] ?? 0) - (nextStats[b] ?? 0));
      victim = candidates[0];
    } else {
      const sortedAll = [...activeKeys].sort(
        (a, b) => (nextStats[a] ?? 0) - (nextStats[b] ?? 0),
      );
      victim = sortedAll[0];
    }

    delete nextStats[victim];
    const tplCaps = ITEM_TEMPLATES[left.templateId]?.maxCaps ?? {};
    if (typeof tplCaps[victim] !== 'number') {
      delete nextCaps[victim];
    }

    displacedStat = victim;
    incomingDisplacingStat = statKey;
  }

  const cap = nextCaps[statKey] ?? baseCap;
  const currentVal = nextStats[statKey] ?? 0;

  if (currentVal < cap) {
    let newVal: number;
    if (right.templateId === 'hunter_mark' && statKey === 'atk') {
      // Special GDD exception: Znak Łowcy in right slot gives flat +50 ATK (capped solely by maxCap)
      newVal = Math.min(cap, currentVal + 50);
    } else {
      const remainingRatio = Math.max(0.06, (cap - currentVal) / cap);
      const gain = Math.max(1, Math.round(ingVal * 0.42 * remainingRatio));
      newVal = Math.min(cap, currentVal + gain);
    }

    const actualGain = newVal - currentVal;
    if (actualGain > 0) {
      nextStats[statKey] = newVal;
      nextCaps[statKey] = cap;
      totalGain += actualGain;
      gainedSummaries.push(`+${actualGain} ${STAT_META[statKey].label}`);
    }
  }

  if (totalGain <= 0 && !hasRemovablePenalty) {
    return {
      canMix: false,
      gainedSummaries: [],
      clearsPenalty: false,
      blockedMessage: `${left.name} osiągnął już maksymalny limit (${baseCap}) dla tych statystyk.`,
    };
  }

  const upgraded: ItemInstance = {
    ...left,
    instanceId: `${left.instanceId}-mix-${Date.now()}`,
    stats: nextStats,
    maxCaps: nextCaps,
    penalty: hasRemovablePenalty ? undefined : left.penalty ? { ...left.penalty } : undefined,
  };

  return {
    canMix: true,
    resultItem: upgraded,
    gainedSummaries,
    displacedStat,
    incomingDisplacingStat,
    clearsPenalty: hasRemovablePenalty,
  };
}

/**
 * Live contextual preview / warning for the CraftingPanel parchment box.
 */
export function getMixPreviewInfo(
  left: ItemInstance | null,
  right: ItemInstance | null,
  discoveredRecipes: Set<string>,
  hasResultWaiting: boolean,
): MixPreviewInfo {
  if (hasResultWaiting) {
    return {
      canMix: false,
      severity: 'info',
      message: 'Odbierz gotowy przedmiot ze slotu Wynik, aby ponownie użyć Miksera.',
    };
  }

  if (!left && !right) {
    return {
      canMix: false,
      severity: 'info',
      message:
        'Wskazówka: Księżycowe Srebro kontruje Wilkołaki, a Słoneczny Ogień niszczy Draugry! Włóż Bazę i Składnik.',
    };
  }

  if (!left || !right) {
    return {
      canMix: false,
      severity: 'info',
      message: left
        ? `Baza: ${left.name}. Dodaj Składnik po prawej, aby zobaczyć efekt miksowania.`
        : `Składnik: ${right?.name}. Dodaj Bazę po lewej stronie.`,
    };
  }

  // A. Check Fixed Recipes first
  const fixed = evaluateFixedRecipe(left, right);
  if (fixed) {
    if (fixed.warningMessage) {
      return {
        canMix: true,
        severity: 'warning',
        message: fixed.warningMessage,
        recipeId: fixed.recipeId,
      };
    }

    const recipeDef = RECIPE_BY_ID.get(fixed.recipeId);
    const isKnown = discoveredRecipes.has(fixed.recipeId);
    return {
      canMix: true,
      severity: 'special',
      message:
        isKnown && recipeDef
          ? `Receptura specjalna: powstanie ${recipeDef.resultName}!`
          : 'Wykryto specjalną recepturę! Kliknij MIX, aby ją odkryć.',
      recipeId: fixed.recipeId,
    };
  }

  // Special guard when Empty Vial is paired with a statless item
  if (left.templateId === 'empty_vial' || right.templateId === 'empty_vial') {
    return {
      canMix: false,
      severity: 'blocked',
      message: 'Pusta Fiolka wymaga przedmiotu z przynajmniej jedną dodatnią statystyką.',
    };
  }

  // B. Elemental Enchanting / Reset when right slot is an element ingredient
  if (right.category === 'element') {
    if (left.category === 'weapon' && !left.canEnchant) {
      return {
        canMix: false,
        severity: 'blocked',
        message: 'Ta broń jest odporna na żywioły.',
      };
    }

    if (!left.canEnchant) {
      return {
        canMix: false,
        severity: 'blocked',
        message: 'Żywiołem można zaklinać tylko standardową broń białą oraz tarcze.',
      };
    }

    const targetElement = right.element;
    if (left.element === targetElement) {
      return {
        canMix: false,
        severity: 'blocked',
        message: 'Przedmiot ma już ten żywioł.',
      };
    }

    if (left.element === 'normal') {
      const targetName = buildEnchantedName(left.templateId, targetElement);
      const elemLabel =
        targetElement === 'silver' ? 'Księżycowym Srebrem' : 'Słonecznym Ogniem';
      return {
        canMix: true,
        severity: 'special',
        message: `Zaklęcie żywiołem: powstanie ${targetName} (${elemLabel}).`,
      };
    }

    // Opposite element -> Reset with -25% bonus stats penalty
    return {
      canMix: true,
      severity: 'warning',
      message:
        'Uwaga! Reset żywiołu: przeciwne żywioły znoszą się (powrót do neutralnego) i obcinają 25% nabitych bonusów!',
    };
  }

  // D (+ C). Standard stat upgrade & start penalty removal
  const plan = planStandardUpgrade(left, right);
  if (!plan.canMix) {
    return {
      canMix: false,
      severity: 'blocked',
      message: plan.blockedMessage ?? 'Nie można połączyć tych przedmiotów.',
    };
  }

  if (plan.displacedStat && plan.incomingDisplacingStat) {
    return {
      canMix: true,
      severity: 'warning',
      message: `Uwaga! Limit 2 statystyk — ${STAT_META[plan.displacedStat].label} zostanie wyzerowane i zastąpione przez ${STAT_META[plan.incomingDisplacingStat].label}!`,
    };
  }

  const statSummary =
    plan.gainedSummaries.length > 0 ? ` (${plan.gainedSummaries.join(', ')})` : '';

  if (plan.clearsPenalty) {
    return {
      canMix: true,
      severity: 'special',
      message: `Oczyszczenie broni: usunięcie kary startowej i ulepszenie ${left.name}${statSummary}!`,
    };
  }

  return {
    canMix: true,
    severity: 'ready',
    message: `Gotowe do ulepszenia: ${left.name}${statSummary}`,
  };
}

/**
 * Pure, deterministic crafting execution function.
 */
export function mixItems(left: ItemInstance, right: ItemInstance): MixResult {
  // A. Fixed recipes (checked first!)
  const fixed = evaluateFixedRecipe(left, right);
  if (fixed) {
    return {
      success: true,
      resultItem: fixed.item,
      recipeId: fixed.recipeId,
      feedbackMessage: `Wytworzono: ${fixed.item.name}!`,
    };
  }

  if (left.templateId === 'empty_vial' || right.templateId === 'empty_vial') {
    return {
      success: false,
      resultItem: null,
      feedbackMessage: 'Pusta Fiolka wymaga przedmiotu z dodatnią statystyką.',
    };
  }

  // B. Elemental Enchanting & Reset
  if (right.category === 'element') {
    if (left.category === 'weapon' && !left.canEnchant) {
      return {
        success: false,
        resultItem: null,
        feedbackMessage: 'Ta broń jest odporna na żywioły.',
      };
    }

    if (!left.canEnchant) {
      return {
        success: false,
        resultItem: null,
        feedbackMessage: 'Tego przedmiotu nie można zakląć żywiołem.',
      };
    }

    const targetElement = right.element;
    if (left.element === targetElement) {
      return {
        success: false,
        resultItem: null,
        feedbackMessage: 'Przedmiot ma już ten żywioł.',
      };
    }

    if (left.element === 'normal') {
      const enchanted: ItemInstance = {
        ...left,
        instanceId: `${left.instanceId}-ench-${Date.now()}`,
        element: targetElement,
        name: buildEnchantedName(left.templateId, targetElement),
      };
      return {
        success: true,
        resultItem: enchanted,
        feedbackMessage: `Zaklęto: ${enchanted.name}!`,
      };
    }

    // Opposite element: reset to normal & cut 25% of bonus stats above template base
    const baseTemplate = ITEM_TEMPLATES[left.templateId];
    const nextStats: PartialStats = {};
    for (const key of STAT_KEYS) {
      const curVal = left.stats[key];
      if (typeof curVal !== 'number' || curVal <= 0) continue;
      const baseVal = baseTemplate?.baseStats[key] ?? 0;
      const bonusAboveBase = Math.max(0, curVal - baseVal);
      const reducedBonus = Math.floor(bonusAboveBase * 0.75);
      const finalVal = baseVal + reducedBonus;
      if (finalVal > 0) {
        nextStats[key] = finalVal;
      }
    }

    const resetItem: ItemInstance = {
      ...left,
      instanceId: `${left.instanceId}-reset-${Date.now()}`,
      element: 'normal',
      name: baseTemplate?.name ?? left.name,
      stats: nextStats,
    };

    return {
      success: true,
      resultItem: resetItem,
      feedbackMessage: `Zresetowano żywioł ${resetItem.name} (-25% bonusowych statystyk).`,
    };
  }

  // C & D. Standard stat upgrade + penalty removal
  const plan = planStandardUpgrade(left, right);
  if (!plan.canMix || !plan.resultItem) {
    return {
      success: false,
      resultItem: null,
      feedbackMessage: plan.blockedMessage ?? 'Nie można zmieszać tych przedmiotów.',
    };
  }

  const suffix =
    plan.gainedSummaries.length > 0 ? ` (${plan.gainedSummaries.join(', ')})` : '';
  const penaltyNote = plan.clearsPenalty ? ' • Usunięto karę startową!' : '';

  return {
    success: true,
    resultItem: plan.resultItem,
    feedbackMessage: `Ulepszono ${plan.resultItem.name}${suffix}${penaltyNote}`,
  };
}
