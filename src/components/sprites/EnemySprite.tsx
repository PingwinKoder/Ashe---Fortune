import type { EnemyClassId, EnemySize } from '../../types/game';
import {
  CursedDraugrArt,
  FootmanArt,
  WerewolfHunterArt,
} from './enemies/BasicEnemies';
import {
  DraugrChieftainArt,
  HeavyKnightArt,
  WerewolfBerserkerArt,
} from './enemies/EliteEnemies';
import {
  AncientWerewolfAlphaArt,
  CursedKnightArt,
} from './enemies/BossEnemies';

export interface EnemySpriteProps {
  classId: EnemyClassId;
  size: EnemySize;
  className?: string;
}

export function EnemySprite({ classId, size, className }: EnemySpriteProps) {
  // Dramatic visual scale hierarchy while cleanly fitting inside 50vh without clipping
  // small = 1.0x Ashe, large ≈ 1.28x Ashe, boss ≈ 1.52x Ashe
  const sizeClass =
    size === 'boss'
      ? 'h-42 w-auto 2xl:h-68'
      : size === 'large'
        ? 'h-36 w-auto 2xl:h-56'
        : 'h-28 w-auto 2xl:h-44';

  const combinedClass = `select-none drop-shadow-[0_4px_6px_rgba(0,0,0,0.45)] ${sizeClass} ${className ?? ''}`;

  switch (classId) {
    case 'footman':
      return <FootmanArt className={combinedClass} />;
    case 'werewolf_hunter':
      return <WerewolfHunterArt className={combinedClass} />;
    case 'cursed_draugr':
      return <CursedDraugrArt className={combinedClass} />;
    case 'heavy_knight':
      return <HeavyKnightArt className={combinedClass} />;
    case 'werewolf_berserker':
      return <WerewolfBerserkerArt className={combinedClass} />;
    case 'draugr_chieftain':
      return <DraugrChieftainArt className={combinedClass} />;
    case 'ancient_werewolf_alpha':
      return <AncientWerewolfAlphaArt className={combinedClass} />;
    case 'cursed_knight':
      return <CursedKnightArt className={combinedClass} />;
  }
}
