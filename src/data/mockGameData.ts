import type { EnemyFaction, MapActMeta, PlayerState } from '../types/game';

export const FACTION_META: Record<
  EnemyFaction,
  { label: string; badgeClass: string; weakness: string }
> = {
  normal: {
    label: 'Standard',
    badgeClass: 'bg-[#4f3b26] text-[#f4e4c1] border-[#a88246]',
    weakness: 'Brak szczególnej podatności na żywioły',
  },
  werewolf: {
    label: 'Wilkołak',
    badgeClass: 'bg-[#2a334a] text-[#d9e7ff] border-[#7fa1d6]',
    weakness: 'Wrażliwy na Księżycowe Srebro (x1.5), odporny na Słoneczny Ogień',
  },
  draugr: {
    label: 'Draugr',
    badgeClass: 'bg-[#4d241c] text-[#ffd7c2] border-[#d96c3f]',
    weakness: 'Wrażliwy na Słoneczny Ogień (x1.5), odporny na Księżycowe Srebro',
  },
};

export const INITIAL_PLAYER: PlayerState = {
  name: 'Ashe',
  title: 'Łowczyni Pogranicza',
  level: 1,
  xp: 0,
  xpToNext: 120,
  baseStats: {
    hp: 100,
    def: 5,
    lck: 5,
    atk: 10,
  },
};

export const MAP_ACTS: MapActMeta[] = [
  {
    id: 1,
    roman: 'Akt I',
    title: 'Pogranicze Lasu i Kurhanów',
    subtitle: 'Poziomy 1–8 + Bonus B1',
    levelRange: '1–8',
  },
  {
    id: 2,
    roman: 'Akt II',
    title: 'Krwawa Dolina i Ruiny',
    subtitle: 'Poziomy 9–16 + Bonus B2',
    levelRange: '9–16',
  },
  {
    id: 3,
    roman: 'Akt III',
    title: 'Przeklęte Szczyty Północy',
    subtitle: 'Poziomy 17–24 + Bonus B3',
    levelRange: '17–24',
  },
  {
    id: 4,
    roman: 'Finał',
    title: 'Taras Twierdzy',
    subtitle: 'Poz. 25 • Przeklęty Rycerz',
    levelRange: '25',
  },
];

export const ADVISOR_TIPS: string[] = [
  'Wskazówka: Księżycowe Srebro kontruje Wilkołaki, a Słoneczny Ogień niszczy Draugry!',
  'Wskazówka: Broń, tarcza i akcesoria są zablokowane podczas walki — przygotuj ekwipunek na Mapie!',
  'Wskazówka: W trakcie walki 2× klik na miksturę lub jedzenie w plecaku natychmiast ją zużywa.',
  'Wskazówka: Najedź na węzeł na Mapie, aby sprawdzić możliwe łupy do wyfarmienia na tym poziomie.',
];
