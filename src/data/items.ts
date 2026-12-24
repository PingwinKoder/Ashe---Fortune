import type {
  ElementType,
  ItemCategory,
  ItemInstance,
  ItemTemplate,
  StatKey,
} from '../types/game';

export const CATEGORY_LABELS: Record<ItemCategory, string> = {
  weapon: 'Broń Biała',
  shield: 'Tarcza',
  accessory: 'Akcesorium',
  potion: 'Mikstura',
  food: 'Jedzenie',
  material: 'Materiał',
  element: 'Składnik Żywiołowy',
};

export const ELEMENT_META: Record<
  ElementType,
  { label: string; shortLabel: string; badgeClass: string; glowClass: string }
> = {
  normal: {
    label: 'Neutralny',
    shortLabel: '',
    badgeClass: '',
    glowClass: '',
  },
  silver: {
    label: 'Księżycowe Srebro',
    shortLabel: 'Srebro',
    badgeClass:
      'border-[#7dd3fc] bg-[#163147] text-[#d6f2ff] shadow-[0_0_8px_rgba(125,211,252,0.4)]',
    glowClass: 'element-glow-silver',
  },
  sunfire: {
    label: 'Słoneczny Ogień',
    shortLabel: 'Ogień',
    badgeClass:
      'border-[#fb923c] bg-[#4a210d] text-[#ffe2ba] shadow-[0_0_8px_rgba(251,146,60,0.45)]',
    glowClass: 'element-glow-sunfire',
  },
};

export const STAT_META: Record<
  StatKey,
  { label: string; textClass: string; badgeClass: string }
> = {
  hp: {
    label: 'HP',
    textClass: 'text-[#6ee78e]',
    badgeClass: 'text-[#8df0a8]',
  },
  atk: {
    label: 'ATK',
    textClass: 'text-[#ff8a8a]',
    badgeClass: 'text-[#ff9c9c]',
  },
  def: {
    label: 'DEF',
    textClass: 'text-[#80bfff]',
    badgeClass: 'text-[#94c8ff]',
  },
  lck: {
    label: 'LCK',
    textClass: 'text-[#ffd966]',
    badgeClass: 'text-[#ffe082]',
  },
};

export const ITEM_TEMPLATES: Record<string, ItemTemplate> = {
  // =========================================================================
  // A. BROŃ BIAŁA (6 szt.)
  // =========================================================================
  dagger_hunter: {
    id: 'dagger_hunter',
    name: 'Sztylet Łowczyni',
    category: 'weapon',
    rarity: 'common',
    icon: 'dagger',
    accentColor: '#e2d4be',
    baseStats: { atk: 10 },
    maxCaps: { atk: 40 },
    canEnchant: true,
    description: 'Lekkie, zwinne ostrze pogranicza. Idealne jako baza pod pierwsze ulepszenia.',
  },
  steel_sword: {
    id: 'steel_sword',
    name: 'Stalowy Miecz',
    category: 'weapon',
    rarity: 'common',
    icon: 'sword',
    accentColor: '#cbd5e1',
    baseStats: { atk: 15 },
    maxCaps: { atk: 120 },
    canEnchant: true,
    description: 'Solidnie wykuta klinga ze stali. Duży potencjał wzmocnienia przy miksowaniu.',
  },
  shadow_blade: {
    id: 'shadow_blade',
    name: 'Klinga Cienia',
    category: 'weapon',
    rarity: 'uncommon',
    icon: 'shadow_blade',
    accentColor: '#a78bfa',
    baseStats: { atk: 50 },
    maxCaps: { atk: 300 },
    canEnchant: true,
    description: 'Ciemne, cienkie ostrze wykute na skraju kurhanów. Świetnie przyjmuje zaklęcia.',
  },
  north_scimitar: {
    id: 'north_scimitar',
    name: 'Bułat Północy',
    category: 'weapon',
    rarity: 'rare',
    icon: 'scimitar',
    accentColor: '#60a5fa',
    baseStats: { atk: 175 },
    maxCaps: { atk: 350 },
    canEnchant: true,
    description: 'Zakrzywiona szabla górskich wojowników zdolna ciąć grube futro i pancerze.',
  },
  true_ice_blade: {
    id: 'true_ice_blade',
    name: 'Ostrze Prawdziwego Lodu',
    category: 'weapon',
    rarity: 'epic',
    icon: 'ice_blade',
    accentColor: '#67e8f9',
    baseStats: { atk: 300 },
    maxCaps: { atk: 500 },
    canEnchant: false,
    penalty: { hp: -400 },
    description:
      'Pradawna klinga skuta wiecznym mrozem. Wysysa żywotność dzierżącego, dopóki nie zostanie zmieszana.',
  },
  runic_king_sword: {
    id: 'runic_king_sword',
    name: 'Miecz Runicznego Króla',
    category: 'weapon',
    rarity: 'legendary',
    icon: 'runic_sword',
    accentColor: '#facc15',
    baseStats: { atk: 200 },
    maxCaps: { atk: 800 },
    canEnchant: false,
    penalty: { def: -100 },
    description:
      'Relikt upadłego władcy północy o gigantycznym limicie siły. Osłabia gardę przed oczyszczeniem.',
  },

  // =========================================================================
  // B. TARCZE (3 szt.)
  // =========================================================================
  wooden_buckler: {
    id: 'wooden_buckler',
    name: 'Drewniany Puklerz',
    category: 'shield',
    rarity: 'common',
    icon: 'buckler',
    accentColor: '#c99762',
    baseStats: { def: 6 },
    maxCaps: { def: 30 },
    canEnchant: true,
    description: 'Dębowy puklerz okuty żelazem. Podstawowa osłona przed pazurami bestii.',
  },
  steel_shield: {
    id: 'steel_shield',
    name: 'Stalowa Tarcza',
    category: 'shield',
    rarity: 'uncommon',
    icon: 'steel_shield',
    accentColor: '#93c5fd',
    baseStats: { def: 30 },
    maxCaps: { def: 100 },
    canEnchant: true,
    description: 'Ciężka tarcza z hartowanej stali. Może zostać zaklęta wybranym żywiołem.',
  },
  cursed_skull_shield: {
    id: 'cursed_skull_shield',
    name: 'Tarcza Przeklętej Czaszki',
    category: 'shield',
    rarity: 'epic',
    icon: 'skull_shield',
    accentColor: '#e879f9',
    baseStats: { def: 100 },
    maxCaps: { def: 250 },
    canEnchant: true,
    description: 'Mroczna pawęż zdobiona czaszką z twierdzy. Zapewnia potężną obronę.',
  },

  // =========================================================================
  // C. MIKSTURY (16 szt.)
  // =========================================================================
  // Małe (Poz. 1)
  potion_sm_hp: {
    id: 'potion_sm_hp',
    name: 'Mała Mikstura Zdrowia',
    category: 'potion',
    rarity: 'common',
    icon: 'potion',
    accentColor: '#4ade80',
    baseStats: { hp: 25 },
    maxCaps: { hp: 75 },
    canEnchant: false,
    description: 'Ziołowy wywar leczący rany. Umieść w czerwonym slocie do użycia w walce.',
  },
  potion_sm_atk: {
    id: 'potion_sm_atk',
    name: 'Mała Mikstura Ataku',
    category: 'potion',
    rarity: 'common',
    icon: 'potion',
    accentColor: '#f87171',
    baseStats: { atk: 20 },
    maxCaps: { atk: 50 },
    canEnchant: false,
    description: 'Ognista nalewka wzmacniająca siłę ciosów podczas starcia.',
  },
  potion_sm_def: {
    id: 'potion_sm_def',
    name: 'Mała Mikstura Obrony',
    category: 'potion',
    rarity: 'common',
    icon: 'potion',
    accentColor: '#60a5fa',
    baseStats: { def: 15 },
    maxCaps: { def: 30 },
    canEnchant: false,
    description: 'Utwardza skórę i odruch bloku na czas pojedynku.',
  },
  potion_sm_lck: {
    id: 'potion_sm_lck',
    name: 'Mała Mikstura Szczęścia',
    category: 'potion',
    rarity: 'common',
    icon: 'potion',
    accentColor: '#facc15',
    baseStats: { lck: 20 },
    maxCaps: { lck: 30 },
    canEnchant: false,
    description: 'Zwiększa szansę na trafienia krytyczne oraz pełny blok tarczą (0 obrażeń).',
  },

  // Duże (Poz. 10+)
  potion_lg_hp: {
    id: 'potion_lg_hp',
    name: 'Duża Mikstura Zdrowia',
    category: 'potion',
    rarity: 'uncommon',
    icon: 'potion',
    accentColor: '#22c55e',
    baseStats: { hp: 150 },
    maxCaps: { hp: 300 },
    canEnchant: false,
    description: 'Skoncentrowany wywar z ziół Krwawej Doliny przywracający dużo HP.',
  },
  potion_lg_atk: {
    id: 'potion_lg_atk',
    name: 'Duża Mikstura Ataku',
    category: 'potion',
    rarity: 'uncommon',
    icon: 'potion',
    accentColor: '#ef4444',
    baseStats: { atk: 50 },
    maxCaps: { atk: 100 },
    canEnchant: false,
    description: 'Silny tonik bojowy wyraźnie podnoszący obrażenia broni.',
  },
  potion_lg_def: {
    id: 'potion_lg_def',
    name: 'Duża Mikstura Obrony',
    category: 'potion',
    rarity: 'uncommon',
    icon: 'potion',
    accentColor: '#3b82f6',
    baseStats: { def: 40 },
    maxCaps: { def: 100 },
    canEnchant: false,
    description: 'Gęsty ekstrakt z żelaznego mchu chroniący przed ciężkimi ciosami.',
  },
  potion_lg_lck: {
    id: 'potion_lg_lck',
    name: 'Duża Mikstura Szczęścia',
    category: 'potion',
    rarity: 'uncommon',
    icon: 'potion',
    accentColor: '#eab308',
    baseStats: { lck: 50 },
    maxCaps: { lck: 100 },
    canEnchant: false,
    description: 'Złocisty trunek wyostrzający refleks i wyczucie słabych punktów.',
  },

  // Eliksiry (Poz. 17+)
  elixir_hp: {
    id: 'elixir_hp',
    name: 'Eliksir Życia',
    category: 'potion',
    rarity: 'rare',
    icon: 'elixir',
    accentColor: '#34d399',
    baseStats: { hp: 300 },
    maxCaps: { hp: 500 },
    canEnchant: false,
    description: 'Mistrzowski eliksir alchemiczny błyskawicznie regenerujący siły witalne.',
  },
  elixir_atk: {
    id: 'elixir_atk',
    name: 'Eliksir Mocy',
    category: 'potion',
    rarity: 'rare',
    icon: 'elixir',
    accentColor: '#fb7185',
    baseStats: { atk: 100 },
    maxCaps: { atk: 300 },
    canEnchant: false,
    description: 'Rozpala furię łowczyni, zapewniając potężny przypływ siły ataku.',
  },
  elixir_def: {
    id: 'elixir_def',
    name: 'Eliksir Ochrony',
    category: 'potion',
    rarity: 'rare',
    icon: 'elixir',
    accentColor: '#38bdf8',
    baseStats: { def: 50 },
    maxCaps: { def: 200 },
    canEnchant: false,
    description: 'Tworzy wokół Ashe niemal nieprzebitą barierę obronną.',
  },
  elixir_lck: {
    id: 'elixir_lck',
    name: 'Eliksir Fortuny',
    category: 'potion',
    rarity: 'rare',
    icon: 'elixir',
    accentColor: '#fde047',
    baseStats: { lck: 200 },
    maxCaps: { lck: 300 },
    canEnchant: false,
    description: 'Płynne szczęście z północnych szczytów gwarantujące serię krytków.',
  },

  // Esencja w Fiolce (4 typy)
  essence_hp: {
    id: 'essence_hp',
    name: 'Esencja Życia w Fiolce',
    category: 'potion',
    rarity: 'epic',
    icon: 'essence',
    accentColor: '#4ade80',
    baseStats: { hp: 125 },
    maxCaps: { hp: 250 },
    canEnchant: false,
    description: 'Czysta esencja witalna do picia lub wzmacniania innych przedmiotów w mikserze.',
  },
  essence_atk: {
    id: 'essence_atk',
    name: 'Esencja Mocy w Fiolce',
    category: 'potion',
    rarity: 'epic',
    icon: 'essence',
    accentColor: '#f87171',
    baseStats: { atk: 100 },
    maxCaps: { atk: 200 },
    canEnchant: false,
    description: 'Skondensowana iskra siły zamknięta w kryształowej fiolce.',
  },
  essence_def: {
    id: 'essence_def',
    name: 'Esencja Ochrony w Fiolce',
    category: 'potion',
    rarity: 'epic',
    icon: 'essence',
    accentColor: '#60a5fa',
    baseStats: { def: 100 },
    maxCaps: { def: 200 },
    canEnchant: false,
    description: 'Skrystalizowana tarcza w płynie — wzmacnia obronę na polu bitwy.',
  },
  essence_lck: {
    id: 'essence_lck',
    name: 'Esencja Fortuny w Fiolce',
    category: 'potion',
    rarity: 'epic',
    icon: 'essence',
    accentColor: '#facc15',
    baseStats: { lck: 100 },
    maxCaps: { lck: 200 },
    canEnchant: false,
    description: 'Migocząca esencja losu podnosząca szczęście łowczyni.',
  },

  // =========================================================================
  // D. AKCESORIA (21 szt.)
  // =========================================================================
  // Podstawowe Medaliony i Bransoletki — Tier 1 (Akt I)
  medallion_hp: {
    id: 'medallion_hp',
    name: 'Medalion Zdrowia',
    category: 'accessory',
    rarity: 'common',
    icon: 'medallion',
    accentColor: '#4ade80',
    baseStats: { hp: 25 },
    maxCaps: { hp: 50 },
    canEnchant: false,
    description: 'Rzeźbiony medalion z bursztynem zwiększający maksymalne zdrowie Ashe.',
  },
  bracelet_def: {
    id: 'bracelet_def',
    name: 'Bransoletka Obrony',
    category: 'accessory',
    rarity: 'common',
    icon: 'bracelet',
    accentColor: '#60a5fa',
    baseStats: { def: 15 },
    maxCaps: { def: 30 },
    canEnchant: false,
    description: 'Kuta bransoleta strażników wzmacniająca odporność na ataki wrogów.',
  },
  medallion_atk: {
    id: 'medallion_atk',
    name: 'Medalion Ataku',
    category: 'accessory',
    rarity: 'common',
    icon: 'medallion',
    accentColor: '#f87171',
    baseStats: { atk: 20 },
    maxCaps: { atk: 40 },
    canEnchant: false,
    description: 'Karmazynowy wisiorek dodający siły każdemu uderzeniu.',
  },
  bracelet_lck: {
    id: 'bracelet_lck',
    name: 'Bransoletka Szczęścia',
    category: 'accessory',
    rarity: 'common',
    icon: 'bracelet',
    accentColor: '#facc15',
    baseStats: { lck: 15 },
    maxCaps: { lck: 30 },
    canEnchant: false,
    description: 'Pleciona opaska ze złotymi paciorkami przynosząca szczęście w łowach.',
  },

  // Duże Medaliony i Bransoletki — Tier 2 (Akt II, Poz. 10+)
  large_medallion_hp: {
    id: 'large_medallion_hp',
    name: 'Duży Medalion Zdrowia',
    category: 'accessory',
    rarity: 'uncommon',
    icon: 'medallion',
    accentColor: '#22c55e',
    baseStats: { hp: 75 },
    maxCaps: { hp: 150 },
    canEnchant: false,
    description: 'Masywny klejnot witalności z Krwawej Doliny wyraźnie podnoszący maksymalne HP.',
  },
  large_bracelet_def: {
    id: 'large_bracelet_def',
    name: 'Duża Bransoletka Obrony',
    category: 'accessory',
    rarity: 'uncommon',
    icon: 'bracelet',
    accentColor: '#3b82f6',
    baseStats: { def: 40 },
    maxCaps: { def: 100 },
    canEnchant: false,
    description: 'Gruba, okuta bransoleta weteranów zapewniająca solidną obronę.',
  },
  large_medallion_atk: {
    id: 'large_medallion_atk',
    name: 'Duży Medalion Ataku',
    category: 'accessory',
    rarity: 'uncommon',
    icon: 'medallion',
    accentColor: '#ef4444',
    baseStats: { atk: 50 },
    maxCaps: { atk: 100 },
    canEnchant: false,
    description: 'Ciężki rubinowy klejnot bojowy mocno zwiększający siłę ataku Ashe.',
  },
  large_bracelet_lck: {
    id: 'large_bracelet_lck',
    name: 'Duża Bransoletka Szczęścia',
    category: 'accessory',
    rarity: 'uncommon',
    icon: 'bracelet',
    accentColor: '#eab308',
    baseStats: { lck: 40 },
    maxCaps: { lck: 100 },
    canEnchant: false,
    description: 'Złocista bransoleta z klejnotami podbijająca szansę na krytki i blok.',
  },

  // Specjalne akcesoria
  fang_amulet: {
    id: 'fang_amulet',
    name: 'Amulet z Kła',
    category: 'accessory',
    rarity: 'uncommon',
    icon: 'amulet',
    accentColor: '#fcd34d',
    baseStats: { lck: 125 },
    maxCaps: { lck: 125 },
    canEnchant: false,
    description: 'Trofeum z kła wilkołaka. Ostrzega przed zasadzką i zwiększa krytki oraz blok.',
  },
  venom_totem: {
    id: 'venom_totem',
    name: 'Jadowity Totem',
    category: 'accessory',
    rarity: 'uncommon',
    icon: 'totem',
    accentColor: '#a3e635',
    baseStats: { atk: 75 },
    maxCaps: { atk: 150 },
    canEnchant: false,
    description: 'Figurka nasączona leśnym jadem dodająca śmiertelnej ostrości atakom.',
  },
  hunter_mark: {
    id: 'hunter_mark',
    name: 'Znak Łowcy',
    category: 'accessory',
    rarity: 'rare',
    icon: 'mark',
    accentColor: '#f87171',
    baseStats: { atk: 125 },
    maxCaps: { atk: 200 },
    canEnchant: false,
    description: 'Odznaka gildii pogranicza podnosząca precyzję i siłę natarcia.',
  },
  silver_hunter_mark: {
    id: 'silver_hunter_mark',
    name: 'Srebrny Znak Łowcy',
    category: 'accessory',
    rarity: 'epic',
    icon: 'mark',
    accentColor: '#93c5fd',
    baseStats: { atk: 300 },
    maxCaps: { atk: 300 },
    canEnchant: false,
    description: 'Mistrzowska odznaka odlana ze srebra o maksymalnej mocy bojowej.',
  },
  elder_hunter_seal: {
    id: 'elder_hunter_seal',
    name: 'Pieczęć Starszego Łowcy',
    category: 'accessory',
    rarity: 'legendary',
    icon: 'seal',
    accentColor: '#fbbf24',
    baseStats: { atk: 250, def: 100 },
    maxCaps: { atk: 600, def: 600 },
    canEnchant: false,
    description: 'Legendarna pieczęć weteranów północy. Ogromny potencjał rozwoju ATK i DEF (do 600/600).',
  },
  battle_rune: {
    id: 'battle_rune',
    name: 'Runa Bojowa',
    category: 'accessory',
    rarity: 'rare',
    icon: 'rune',
    accentColor: '#fb923c',
    baseStats: { atk: 125, def: 25 },
    maxCaps: { atk: 300, def: 25 },
    canEnchant: false,
    description: 'Kamienna runa wyryta przez kowali północy. Łączy siłę ciosu ze stabilną obroną.',
  },
  runic_scroll: {
    id: 'runic_scroll',
    name: 'Zapis Runiczny',
    category: 'accessory',
    rarity: 'rare',
    icon: 'scroll',
    accentColor: '#c084fc',
    baseStats: { atk: 180, def: 40 },
    maxCaps: { atk: 350, def: 80 },
    canEnchant: false,
    description: 'Starożytny zwój z bojowymi inskrypcjami wzmacniającymi technikę walki.',
  },
  fencing_tome: {
    id: 'fencing_tome',
    name: 'Księga Fechtunku',
    category: 'accessory',
    rarity: 'epic',
    icon: 'book',
    accentColor: '#f43f5e',
    baseStats: { atk: 300 },
    maxCaps: { atk: 500 },
    canEnchant: false,
    description: 'Traktat mistrzów miecza drastycznie zwiększający skuteczność ataków.',
  },

  // Królewska Biżuteria (4 typy)
  royal_jewelry_hp: {
    id: 'royal_jewelry_hp',
    name: 'Królewska Biżuteria Życia',
    category: 'accessory',
    rarity: 'epic',
    icon: 'crown_jewel',
    accentColor: '#4ade80',
    baseStats: { hp: 200 },
    maxCaps: { hp: 600 },
    canEnchant: false,
    description: 'Szmaragdowy diadem z dawnego skarbca. Ogromny przyrost maksymalnego HP.',
  },
  royal_jewelry_def: {
    id: 'royal_jewelry_def',
    name: 'Królewska Biżuteria Obrony',
    category: 'accessory',
    rarity: 'epic',
    icon: 'crown_jewel',
    accentColor: '#60a5fa',
    baseStats: { def: 100 },
    maxCaps: { def: 400 },
    canEnchant: false,
    description: 'Szafirowa broszka królewskiej gwardii. Zapewnia elitarną ochronę.',
  },
  royal_jewelry_atk: {
    id: 'royal_jewelry_atk',
    name: 'Królewska Biżuteria Ataku',
    category: 'accessory',
    rarity: 'epic',
    icon: 'crown_jewel',
    accentColor: '#f87171',
    baseStats: { atk: 150 },
    maxCaps: { atk: 500 },
    canEnchant: false,
    description: 'Rubinowy sygnet zdobywców. Napełnia ciosy królewską potęgą.',
  },
  royal_jewelry_lck: {
    id: 'royal_jewelry_lck',
    name: 'Królewska Biżuteria Fortuny',
    category: 'accessory',
    rarity: 'epic',
    icon: 'crown_jewel',
    accentColor: '#facc15',
    baseStats: { lck: 200 },
    maxCaps: { lck: 500 },
    canEnchant: false,
    description: 'Złoty naszyjnik fortuny przyciągający krytyczne uderzenia.',
  },

  four_leaf_talisman: {
    id: 'four_leaf_talisman',
    name: 'Czterolistny Talizman',
    category: 'accessory',
    rarity: 'legendary',
    icon: 'clover',
    accentColor: '#86efac',
    baseStats: { lck: 350 },
    maxCaps: { lck: 500 },
    canEnchant: false,
    description: 'Niezwykle rzadki talizman podróżników. Zapewnia niesamowite szczęście.',
  },

  // =========================================================================
  // E. SKŁADNIKI ŻYWIOŁOWE (2 szt.)
  // =========================================================================
  silver_shard: {
    id: 'silver_shard',
    name: 'Odłamek Srebra',
    category: 'element',
    rarity: 'rare',
    icon: 'silver',
    accentColor: '#7dd3fc',
    baseStats: {},
    maxCaps: {},
    canEnchant: false,
    defaultElement: 'silver',
    description:
      'Kawałek czystego Księżycowego Srebra. Zmieszaj z bronią lub tarczą, by kontrować Wilkołaki.',
  },
  sunfire_ember: {
    id: 'sunfire_ember',
    name: 'Słoneczny Żar',
    category: 'element',
    rarity: 'rare',
    icon: 'sunfire',
    accentColor: '#fb923c',
    baseStats: {},
    maxCaps: {},
    canEnchant: false,
    defaultElement: 'sunfire',
    description:
      'Żarzący się odłamek Słonecznego Ognia. Zmieszaj z bronią lub tarczą, by niszczyć Draugry.',
  },

  // =========================================================================
  // F. MATERIAŁY SPECJALNE (5 szt.) I JEDZENIE (4 szt.)
  // =========================================================================
  beast_bone: {
    id: 'beast_bone',
    name: 'Kość Bestii',
    category: 'material',
    rarity: 'common',
    icon: 'bone',
    accentColor: '#d6cfc2',
    baseStats: {},
    maxCaps: {},
    canEnchant: false,
    penalty: { lck: -10 },
    description: 'Surowa kość z kurhanów. Składnik alchemiczny o lekkim pechu (-10 LCK).',
  },
  empty_vial: {
    id: 'empty_vial',
    name: 'Pusta Fiolka',
    category: 'material',
    rarity: 'common',
    icon: 'vial',
    accentColor: '#cbd5e1',
    baseStats: {},
    maxCaps: {},
    canEnchant: false,
    description: 'Szklana fiolka gotowa do napełnienia esencją lub wywarem w mikserze.',
  },
  poison_vial: {
    id: 'poison_vial',
    name: 'Trucizna',
    category: 'material',
    rarity: 'uncommon',
    icon: 'poison',
    accentColor: '#a855f7',
    baseStats: {},
    maxCaps: {},
    canEnchant: false,
    edible: true,
    penalty: { hp: -200 },
    description: 'Żrący jad (-200 HP). Nie pij! Użyj jako składnika do tworzenia zabójczych akcesoriów.',
  },
  spring_water: {
    id: 'spring_water',
    name: 'Źródlana Woda',
    category: 'material',
    rarity: 'common',
    icon: 'water',
    accentColor: '#38bdf8',
    baseStats: { hp: 10 },
    maxCaps: { hp: 10 },
    canEnchant: false,
    edible: true,
    description: 'Krystalicznie czysta woda z górskiego potoku (10 HP). Baza do mikstur i oczyszczania.',
  },
  rotten_apple: {
    id: 'rotten_apple',
    name: 'Nadgniłe Jabłko',
    category: 'material',
    rarity: 'common',
    icon: 'rotten_apple',
    accentColor: '#84cc16',
    baseStats: {},
    maxCaps: {},
    canEnchant: false,
    description: 'Lekko zepsuty owoc (0 HP). Przydatny w nieoczywistych przepisach craftingu.',
  },

  // Jedzenie (4 szt.)
  fresh_apple: {
    id: 'fresh_apple',
    name: 'Świeże Jabłko',
    category: 'food',
    rarity: 'common',
    icon: 'apple',
    accentColor: '#ef4444',
    baseStats: { hp: 150 },
    maxCaps: { hp: 150 },
    canEnchant: false,
    description: 'Chrupiące jabłko z sadu pogranicza. Przywraca 150 HP w czerwonym slocie.',
  },
  travel_apple_pie: {
    id: 'travel_apple_pie',
    name: 'Szarlotka Podróżna',
    category: 'food',
    rarity: 'uncommon',
    icon: 'pie',
    accentColor: '#f59e0b',
    baseStats: { hp: 350 },
    maxCaps: { hp: 350 },
    canEnchant: false,
    description: 'Ciepłe, sycące ciasto podróżników. Błyskawicznie przywraca 350 HP.',
  },
  north_blood_berry: {
    id: 'north_blood_berry',
    name: 'Krwawa Jagoda Północy',
    category: 'food',
    rarity: 'rare',
    icon: 'berry',
    accentColor: '#e11d48',
    baseStats: { hp: 400 },
    maxCaps: { hp: 400 },
    canEnchant: false,
    description: 'Rzadki owoc rosnący na mroźnych stokach. Odnawia 400 HP w trakcie walki.',
  },
  silver_berry_sorbet: {
    id: 'silver_berry_sorbet',
    name: 'Srebrzysty Sorbet Jagodowy',
    category: 'food',
    rarity: 'epic',
    icon: 'sorbet',
    accentColor: '#7dd3fc',
    baseStats: { hp: 500 },
    maxCaps: { hp: 500 },
    canEnchant: false,
    description: 'Chłodny przysmak północy o niezwykłej mocy regeneracji (500 HP).',
  },
};

export const ALL_ITEM_TEMPLATES: ItemTemplate[] = Object.values(ITEM_TEMPLATES);

let instanceCounter = 1;

export function createItemInstance(
  templateId: string,
  elementOverride?: ElementType,
): ItemInstance {
  const tpl = ITEM_TEMPLATES[templateId];
  if (!tpl) {
    throw new Error(`Nieznany szablon przedmiotu: ${templateId}`);
  }

  const uniqueId = `item-${tpl.id}-${Date.now()}-${instanceCounter++}`;
  const element: ElementType =
    elementOverride ?? tpl.defaultElement ?? 'normal';

  return {
    instanceId: uniqueId,
    templateId: tpl.id,
    name: tpl.name,
    category: tpl.category,
    rarity: tpl.rarity,
    icon: tpl.icon,
    accentColor: tpl.accentColor,
    stats: { ...tpl.baseStats },
    maxCaps: { ...tpl.maxCaps },
    canEnchant: tpl.canEnchant,
    element,
    penalty: tpl.penalty ? { ...tpl.penalty } : undefined,
    edible: tpl.edible,
    description: tpl.description,
  };
}

export function createRandomItemInstance(): ItemInstance {
  const randomTemplate =
    ALL_ITEM_TEMPLATES[Math.floor(Math.random() * ALL_ITEM_TEMPLATES.length)];

  // Occasionally roll an enchanted weapon/shield so elemental glows can be tested immediately
  let rolledElement: ElementType | undefined;
  if (randomTemplate.canEnchant && Math.random() < 0.3) {
    rolledElement = Math.random() < 0.5 ? 'silver' : 'sunfire';
  }

  return createItemInstance(randomTemplate.id, rolledElement);
}

/**
 * Short compact pill text shown in the bottom-right corner of an item slot.
 */
export function getItemShortStatLabel(item: ItemInstance): string {
  const statOrder: StatKey[] = ['atk', 'def', 'hp', 'lck'];
  for (const key of statOrder) {
    const val = item.stats[key];
    if (typeof val === 'number' && val !== 0) {
      return `${val > 0 ? '+' : ''}${val} ${STAT_META[key].label}`;
    }
  }
  if (item.element === 'silver') return 'Srebro';
  if (item.element === 'sunfire') return 'Ogień';
  if (item.penalty) {
    for (const key of statOrder) {
      const val = item.penalty[key];
      if (typeof val === 'number' && val !== 0) {
        return `${val} ${STAT_META[key].label}`;
      }
    }
  }
  return '0';
}

export const STARTING_INVENTORY_TEMPLATE_IDS: string[] = [
  'dagger_hunter',
  'wooden_buckler',
  'medallion_hp',
  'bracelet_def',
  'potion_sm_hp',
  'silver_shard',
];
