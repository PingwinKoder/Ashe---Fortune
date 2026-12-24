import { useEffect } from 'react';
import {
  AlertTriangle,
  Check,
  Crown,
  Flame,
  Heart,
  LogOut,
  Map as MapIcon,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Skull,
  Star,
  Sword,
  Swords,
  User,
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { FACTION_META } from '../../data/mockGameData';
import type {
  BiomeType,
  EnemyFaction,
  FloatingCombatText,
  FloatingTextKind,
} from '../../types/game';
import { AsheSprite } from '../sprites/AsheSprite';
import { EnemySprite } from '../sprites/EnemySprite';
import { MissFortuneSprite } from '../sprites/MissFortuneSprite';

function FactionIcon({
  faction,
  className = 'h-3.5 w-3.5',
}: {
  faction: EnemyFaction;
  className?: string;
}) {
  switch (faction) {
    case 'werewolf':
      return <Moon className={className} />;
    case 'draugr':
      return <Flame className={className} />;
    case 'normal':
      return <User className={className} />;
  }
}

function getFloatingTextStyle(kind: FloatingTextKind): string {
  switch (kind) {
    case 'crit':
      return 'text-base font-extrabold text-[#ffe46b] drop-shadow-[0_2px_4px_rgba(180,20,20,0.95)] bg-[#591111]/85 border border-[#facc15] px-2 py-0.5 rounded-md';
    case 'enemy_crit':
      return 'text-sm font-extrabold text-[#ffd29d] drop-shadow-[0_2px_4px_rgba(120,10,10,0.95)] bg-[#6e120c]/95 border border-[#f97316] px-2 py-0.5 rounded-md shadow-lg';
    case 'elemental_bonus':
      return 'text-xs font-extrabold tracking-wide text-[#ffcf70] bg-[#3b1c08]/90 border border-[#fb923c] px-2 py-0.5 rounded-md shadow';
    case 'elemental_weak':
      return 'text-[11px] font-bold text-[#d4c2a1] bg-[#292018]/85 border border-[#7d684f] px-1.5 py-0.5 rounded';
    case 'block':
      return 'text-sm font-extrabold text-[#93d5ff] bg-[#0f2942]/90 border border-[#60a5fa] px-2 py-0.5 rounded-md shadow';
    case 'resist':
      return 'text-[11px] font-bold text-[#a5f3fc] bg-[#0e3445]/90 border border-[#38bdf8] px-1.5 py-0.5 rounded';
    case 'enemy_elemental_bonus':
      return 'text-xs font-extrabold text-[#ff9999] bg-[#5e0f0f]/95 border border-[#ef4444] px-2 py-0.5 rounded-md shadow-lg';
    case 'heal':
      return 'text-sm font-extrabold text-[#86efac] bg-[#12381f]/90 border border-[#4ade80] px-2 py-0.5 rounded-md';
    case 'poison':
      return 'text-xs font-extrabold text-[#f0abfc] bg-[#3b0d3b]/95 border border-[#e879f9] px-2 py-0.5 rounded-md';
    case 'buff':
      return 'text-xs font-extrabold text-[#fde047] bg-[#3b290a]/90 border border-[#eab308] px-2 py-0.5 rounded-md';
    default:
      return 'text-sm font-extrabold text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.95)]';
  }
}

function renderFloatingTexts(texts: FloatingCombatText[]) {
  return texts.map((ft) => (
    <div
      key={ft.id}
      style={{
        left: `calc(50% + ${ft.offsetX}px)`,
        top: `${-16 - ft.offsetY}px`,
      }}
      className={`animate-float-dmg font-numeric pointer-events-none absolute z-30 whitespace-nowrap ${getFloatingTextStyle(ft.kind)}`}
    >
      {ft.text}
    </div>
  ));
}

function BiomeBackdrop({
  biome,
  parallaxOffset,
}: {
  biome: BiomeType;
  parallaxOffset: number;
}) {
  if (biome === 'ruins') {
    // AKT II: Krwawa Dolina i Ruiny — sunset orange/violet, scorched moors, ruined walls
    return (
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-[#3d1e4a] via-[#9e3e2f] to-[#ebb067]" />
        <div className="absolute top-12 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-[#ffcf70]/65 blur-xl" />
        <svg
          className="absolute inset-0 h-full w-[112%] transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(${parallaxOffset}px)` }}
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
        >
          {/* Sunset clouds */}
          <ellipse cx="260" cy="76" rx="115" ry="18" fill="#ffb885" fillOpacity="0.35" />
          <ellipse cx="920" cy="68" rx="125" ry="20" fill="#d97762" fillOpacity="0.35" />
          {/* Distant crimson mesa ridges */}
          <path
            d="M0,250 L130,170 L280,210 L430,150 L580,205 L760,155 L940,195 L1120,160 L1200,195 L1200,400 L0,400 Z"
            fill="#57262d"
            fillOpacity="0.85"
          />
          {/* Ruined wall arches & crumbled towers */}
          <path
            d="M150,270 L150,185 L182,185 L182,215 L208,215 L208,195 L238,195 L238,270 Z M860,272 L860,175 L895,175 L895,210 L928,210 L928,165 L965,165 L965,272 Z M525,268 L525,212 L555,212 L555,268 Z"
            fill="#38181f"
          />
          {/* Scorched heather slopes */}
          <path
            d="M0,275 Q300,250 600,272 T1200,264 L1200,400 L0,400 Z"
            fill="#5e2d25"
          />
          {/* Ashy crimson stone ground */}
          <path
            d="M0,305 Q320,295 600,304 T1200,298 L1200,360 L0,360 Z"
            fill="#7a533b"
          />
          <rect x="0" y="348" width="1200" height="52" fill="#2e1612" />
        </svg>
      </div>
    );
  }

  if (biome === 'peaks') {
    // AKT III: Przeklęte Szczyty Północy — night sky, huge blood moon, snowy peaks, cold mist
    return (
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b1024] via-[#1c2442] to-[#394d66]" />
        {/* Large Blood Moon */}
        <div className="absolute top-5 left-[54%] h-24 w-24 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#f87171] via-[#dc2626] to-[#7f1d1d] opacity-90 shadow-[0_0_45px_rgba(220,38,38,0.7)]" />
        <svg
          className="absolute inset-0 h-full w-[112%] transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(${parallaxOffset}px)` }}
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
        >
          {/* Stars */}
          <circle cx="140" cy="45" r="1.5" fill="#e2e8f0" fillOpacity="0.8" />
          <circle cx="290" cy="82" r="1.3" fill="#e2e8f0" fillOpacity="0.6" />
          <circle cx="430" cy="38" r="1.8" fill="#fef08a" fillOpacity="0.7" />
          <circle cx="810" cy="52" r="1.5" fill="#e2e8f0" fillOpacity="0.75" />
          <circle cx="1020" cy="70" r="1.7" fill="#e2e8f0" fillOpacity="0.65" />

          {/* Jagged snowy peaks */}
          <path
            d="M0,255 L110,120 L230,220 L370,92 L510,210 L680,108 L830,215 L980,88 L1130,205 L1200,150 L1200,400 L0,400 Z"
            fill="#283852"
          />
          <polygon points="370,92 332,145 360,136 376,149 406,134" fill="#dbeafe" fillOpacity="0.82" />
          <polygon points="680,108 646,154 674,146 690,158 716,144" fill="#dbeafe" fillOpacity="0.75" />
          <polygon points="980,88 942,142 972,132 990,145 1018,132" fill="#dbeafe" fillOpacity="0.85" />

          {/* Cold alpine mist */}
          <rect x="0" y="232" width="1200" height="58" fill="#93c5fd" fillOpacity="0.14" />

          {/* Frozen slope & snow-dusted trail */}
          <path
            d="M0,282 Q320,264 600,278 T1200,272 L1200,400 L0,400 Z"
            fill="#3b4d63"
          />
          <path
            d="M0,305 Q320,296 600,304 T1200,299 L1200,360 L0,360 Z"
            fill="#64748b"
          />
          <rect x="0" y="348" width="1200" height="52" fill="#1e293b" />
        </svg>
      </div>
    );
  }

  if (biome === 'fortress') {
    // FINAŁ (Poz. 25): Taras Twierdzy w trakcie burzy + klatka z uwięzioną Miss Fortune po prawej!
    return (
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-[#11131f] via-[#242336] to-[#3a3345]" />
        {/* Subtle periodic lightning flash */}
        <div className="animate-storm-flash absolute inset-0 bg-[#e0e7ff]" />

        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
        >
          {/* Storm clouds */}
          <ellipse cx="240" cy="64" rx="190" ry="38" fill="#1f1e2e" fillOpacity="0.9" />
          <ellipse cx="640" cy="52" rx="240" ry="42" fill="#171624" fillOpacity="0.92" />
          <ellipse cx="1010" cy="68" rx="190" ry="38" fill="#1f1e2e" fillOpacity="0.9" />
          {/* Distant lightning bolt silhouette */}
          <polyline
            points="680,45 658,118 684,122 652,196"
            fill="none"
            stroke="#c7d2fe"
            strokeWidth="2.5"
            strokeOpacity="0.45"
          />

          {/* Distant jagged mountain summits beneath fortress */}
          <path
            d="M0,255 L180,185 L360,240 L540,175 L740,235 L950,180 L1200,230 L1200,400 L0,400 Z"
            fill="#1f1d2b"
          />

          {/* Open stone fortress terrace battlements */}
          <path
            d="M0,282 L0,252 L42,252 L42,268 L92,268 L92,252 L142,252 L142,268 L192,268 L192,252 L242,252 L242,268 L292,268 L292,252 L342,252 L342,268 L900,268 L900,252 L950,252 L950,268 L1000,268 L1000,252 L1050,252 L1050,268 L1100,268 L1100,252 L1150,252 L1150,268 L1200,268 L1200,305 L0,305 Z"
            fill="#34303d"
            stroke="#554e63"
            strokeWidth="2"
          />
          {/* Carved stone terrace floor */}
          <rect x="0" y="298" width="1200" height="62" fill="#46404f" />
          <line x1="0" y1="300" x2="1200" y2="300" stroke="#756b82" strokeWidth="2" />
          <rect x="0" y="348" width="1200" height="52" fill="#211d29" />
        </svg>

        {/* Miss Fortune's Hanging Iron Cage on the right background of the terrace */}
        <div className="absolute right-4 bottom-15 z-0 flex flex-col items-center opacity-95 xl:right-8 2xl:bottom-20">
          {/* Hanging chain */}
          <div className="h-7 w-1 bg-gradient-to-b from-[#4b4754] to-[#8f879c]" />
          {/* Iron cage frame */}
          <div className="relative flex h-28 w-20 flex-col items-center justify-end overflow-hidden rounded-t-2xl border-2 border-[#7f788c] bg-[#16121d]/80 shadow-[0_0_18px_rgba(0,0,0,0.75)] 2xl:h-38 2xl:w-28">
            {/* Captive Miss Fortune detailed sprite */}
            <MissFortuneSprite
              variant="captive"
              className="relative z-0 h-[94%] w-auto"
            />
            {/* Vertical iron cage bars in front of Miss Fortune */}
            <div className="pointer-events-none absolute inset-0 z-10 flex justify-evenly">
              <div className="h-full w-[2.5px] bg-[#7c748a]/88 shadow-[1px_0_2px_rgba(0,0,0,0.7)]" />
              <div className="h-full w-[2.5px] bg-[#7c748a]/88 shadow-[1px_0_2px_rgba(0,0,0,0.7)]" />
              <div className="h-full w-[2.5px] bg-[#7c748a]/88 shadow-[1px_0_2px_rgba(0,0,0,0.7)]" />
            </div>
            {/* Horizontal iron crossbar */}
            <div className="pointer-events-none absolute top-1/2 right-0 left-0 z-10 h-[2px] bg-[#6d657a]/75" />
          </div>
          <span className="mt-0.5 rounded border border-[#b58735] bg-[#21150c]/90 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-[#fad887] shadow">
            Miss Fortune
          </span>
        </div>
      </div>
    );
  }

  // Default AKT I: 'forest' — daylight sky, green pines, mossy stone barrows, grassy meadow
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-b from-[#5d96c4] via-[#9cc5dc] to-[#e9ddb9]" />
      <div className="absolute top-6 left-1/2 h-36 w-36 -translate-x-1/2 rounded-full bg-[#fff5cf]/50 blur-2xl" />

      <svg
        className="absolute inset-0 h-full w-[112%] transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(${parallaxOffset}px)` }}
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
      >
        <ellipse cx="210" cy="68" rx="95" ry="18" fill="#ffffff" fillOpacity="0.45" />
        <ellipse cx="265" cy="76" rx="70" ry="14" fill="#ffffff" fillOpacity="0.38" />
        <ellipse cx="890" cy="62" rx="110" ry="19" fill="#ffffff" fillOpacity="0.4" />
        <ellipse cx="955" cy="72" rx="68" ry="13" fill="#ffffff" fillOpacity="0.32" />

        <path
          d="M0,245 L110,138 L225,212 L365,112 L500,198 L650,126 L785,205 L930,108 L1080,190 L1200,145 L1200,400 L0,400 Z"
          fill="#6c8799"
          fillOpacity="0.72"
        />
        <polygon points="365,112 332,148 358,142 372,152 396,138" fill="#eef4f7" fillOpacity="0.65" />
        <polygon points="930,108 898,146 924,140 942,150 962,135" fill="#eef4f7" fillOpacity="0.6" />

        {/* Mossy stone barrow mounds in background */}
        <path
          d="M0,262 Q180,205 370,248 T770,238 T1200,252 L1200,400 L0,400 Z"
          fill="#4c7042"
        />
        <path d="M510,258 Q565,205 620,258 Z" fill="#596b54" />
        <rect x="556" y="232" width="18" height="26" rx="8" fill="#2a3028" />

        <path
          d="M0,265 L18,228 L36,265 L52,232 L68,265 L90,222 L112,265 L135,235 L155,265 L182,226 L208,265 L235,240 L260,265 L292,225 L320,265 L355,238 L385,265 L830,265 L858,225 L886,265 L915,230 L945,265 L978,220 L1010,265 L1040,235 L1072,265 L1108,222 L1140,265 L1172,234 L1200,265 L1200,310 L0,310 Z"
          fill="#2f4f2b"
        />
        <path
          d="M0,278 Q300,262 600,276 T1200,272 L1200,400 L0,400 Z"
          fill="#668f3c"
        />
        <path
          d="M0,304 Q320,295 600,302 T1200,298 L1200,360 L0,360 Z"
          fill="#9b7b4e"
        />
        <path
          d="M0,304 Q320,295 600,302 T1200,298 L1200,312 Q600,314 0,312 Z"
          fill="#4d732c"
          fillOpacity="0.7"
        />
        <rect x="0" y="348" width="1200" height="52" fill="#2c441e" />
      </svg>
    </div>
  );
}

export function BattleArena() {
  const {
    player,
    computedStats,
    equipment,
    activeLevel,
    combat,
    togglePauseCombat,
    startLevel,
    returnToMap,
  } = useGame();

  const wave = Array.isArray(combat?.wave) ? combat.wave : [];
  const isInvalidArenaState =
    !activeLevel || !combat || wave.length === 0 || combat.phase === 'idle';

  useEffect(() => {
    if (isInvalidArenaState) {
      returnToMap();
    }
  }, [isInvalidArenaState, returnToMap]);

  if (isInvalidArenaState) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#1e140e] text-xs font-semibold text-[#e6cfa1]">
        Powrót na Mapę Świata...
      </div>
    );
  }

  const safeEnemyIndex = Math.min(
    Math.max(0, combat.currentEnemyIndex ?? 0),
    wave.length - 1,
  );
  const currentEnemy = wave[safeEnemyIndex];
  const safeMaxHp = Math.max(1, computedStats?.maxHp ?? 100);
  const safeHp = Math.max(0, computedStats?.hp ?? safeMaxHp);
  const asheHpPercent = Math.min(100, Math.max(0, Math.round((safeHp / safeMaxHp) * 100)));

  const enemyHpPercent = currentEnemy
    ? Math.min(
        100,
        Math.max(
          0,
          Math.round((currentEnemy.hp / Math.max(1, currentEnemy.maxHp)) * 100),
        ),
      )
    : 0;

  const factionInfo =
    (currentEnemy && FACTION_META[currentEnemy.faction]) || FACTION_META.normal;

  const hasHpPenalty = (computedStats?.penalties?.hp ?? 0) < 0;
  const isMarching = combat.phase === 'marching';

  const safeFloatingTexts = Array.isArray(combat.floatingTexts)
    ? combat.floatingTexts
    : [];
  const asheTexts = safeFloatingTexts.filter((ft) => ft.target === 'ashe');
  const enemyTexts = safeFloatingTexts.filter((ft) => ft.target === 'enemy');

  const waveCount = Math.max(1, wave.length);
  const enemyPositions = wave.map((_, idx) => {
    if (waveCount === 1) return 90;
    return Math.round(18 + (idx * 77) / (waveCount - 1));
  });
  const currentTargetPos = enemyPositions[safeEnemyIndex] ?? 18;
  const asheTrackPos = isMarching
    ? Math.max(6, currentTargetPos - 10)
    : Math.max(8, currentTargetPos - 8);

  const asheAnimClass = isMarching
    ? 'animate-march-bob'
    : combat.asheAnim === 'attack'
      ? 'animate-lunge-right'
      : combat.asheAnim === 'hit'
        ? 'animate-hit-shake'
        : '';

  const enemyAnimClass =
    combat.enemyAnim === 'attack'
      ? 'animate-lunge-left'
      : combat.enemyAnim === 'hit'
        ? 'animate-hit-shake'
        : '';

  const parallaxOffset = -(safeEnemyIndex * 22);

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#1e2636]">
      {/* 4 Outdoor 2D Biomes + Miss Fortune Cage on Level 25 */}
      <BiomeBackdrop biome={combat.biome ?? 'forest'} parallaxOffset={parallaxOffset} />

      {/* Top HUD Row (pt-12 clears top-right utility bar cleanly) */}
      <div className="relative z-10 flex shrink-0 items-start justify-between gap-4 px-3.5 pt-12">
        {/* Left: Pause + Retreat to Map + Live Ashe HP Bar */}
        <div className="flex items-start gap-2">
          <button
            type="button"
            onClick={togglePauseCombat}
            disabled={combat.phase === 'defeat'}
            className="iron-button flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg disabled:opacity-50"
            title={combat.isPaused ? 'Wznów walkę (Spacja)' : 'Pauza (Spacja)'}
          >
            {combat.isPaused ? (
              <Play className="h-4 w-4 text-[#f5d37d]" />
            ) : (
              <Pause className="h-4 w-4 text-[#f5d37d]" />
            )}
            <span className="mt-0.5 text-[9px] font-semibold tracking-wide uppercase">
              {combat.isPaused ? 'Start' : 'Pauza'}
            </span>
          </button>

          <button
            type="button"
            onClick={returnToMap}
            className="iron-button flex h-11 shrink-0 flex-col items-center justify-center rounded-lg px-2 text-[#e8c6a8] hover:text-[#ffe4c4]"
            title="Wycofaj się na Mapę Świata"
          >
            <LogOut className="h-3.5 w-3.5 text-[#e69e7a]" />
            <span className="mt-0.5 text-[9px] font-semibold tracking-wide uppercase">
              Wycofaj
            </span>
          </button>

          <div className="wood-card w-60 rounded-lg px-2.5 py-1.5 xl:w-72">
            <div className="mb-1 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="font-fantasy text-sm font-bold text-[#fae8c5]">
                  {player.name}
                </span>
                <span className="font-numeric rounded bg-[#4c341e] px-1.5 py-0.5 text-[10px] font-semibold text-[#f3cf7a]">
                  Poz. {player.level}
                </span>
              </div>
              <span
                className={`font-numeric flex items-center gap-1 text-xs font-bold ${
                  hasHpPenalty ? 'text-[#ff9c9c]' : 'text-[#9ff5b3]'
                }`}
              >
                {hasHpPenalty ? (
                  <AlertTriangle className="h-3.5 w-3.5 text-[#ff6b6b]" />
                ) : (
                  <Heart className="h-3.5 w-3.5 fill-[#38c764] text-[#38c764]" />
                )}
                {computedStats.hp}/{computedStats.maxHp}
              </span>
            </div>
            <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#6e522b] bg-[#160f0a] p-0.5 shadow-inner">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  hasHpPenalty
                    ? 'bg-gradient-to-r from-[#b53737] via-[#d9534f] to-[#f0756e]'
                    : 'bg-gradient-to-r from-[#248f44] via-[#37b85c] to-[#5ee07e]'
                }`}
                style={{ width: `${asheHpPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right: Current Enemy HP Bar + Faction + 3 Stats */}
        {currentEnemy && (
          <div className="wood-card w-72 rounded-lg px-2.5 py-1.5 xl:w-84">
            <div className="mb-1 flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-1.5">
                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${factionInfo.badgeClass}`}
                  title={factionInfo.weakness}
                >
                  <FactionIcon faction={currentEnemy.faction} className="h-3 w-3" />
                  {factionInfo.label}
                </span>
                <span className="font-fantasy truncate text-xs font-bold text-[#fce9cb] xl:text-sm">
                  {currentEnemy.name}
                </span>
              </div>
              <span className="font-numeric shrink-0 rounded bg-[#4a201c] px-1.5 py-0.5 text-[10px] font-semibold text-[#ffb9ad]">
                Poz. {currentEnemy.level}
              </span>
            </div>

            <div className="relative h-3.5 w-full overflow-hidden rounded-full border border-[#7c4036] bg-[#170b0a] p-0.5 shadow-inner">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#8f1d1d] via-[#cc3333] to-[#f05948] transition-all duration-300"
                style={{ width: `${enemyHpPercent}%` }}
              />
              <span className="font-numeric absolute inset-0 flex items-center justify-center text-[10px] leading-none font-bold text-white drop-shadow">
                {currentEnemy.hp}/{currentEnemy.maxHp} HP
              </span>
            </div>

            <div className="mt-1.5 flex items-center justify-between gap-1.5 border-t border-[#593c23] pt-1 text-[11px]">
              <div className="flex items-center gap-1 text-[#92c5ff]">
                <Shield className="h-3.5 w-3.5 text-[#4da3ff]" />
                <span className="text-[10px] text-[#c4b49c]">DEF</span>
                <span className="font-numeric font-bold">{currentEnemy.def}</span>
              </div>
              <div className="flex items-center gap-1 text-[#ffe082]">
                <Star className="h-3.5 w-3.5 fill-[#f2b830] text-[#f2b830]" />
                <span className="text-[10px] text-[#c4b49c]">LCK</span>
                <span className="font-numeric font-bold">{currentEnemy.lck}</span>
              </div>
              <div className="flex items-center gap-1 text-[#ff9494]">
                <Sword className="h-3.5 w-3.5 text-[#ef4444]" />
                <span className="text-[10px] text-[#c4b49c]">ATK</span>
                <span className="font-numeric font-bold">{currentEnemy.atk}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Arena Center */}
      <div className="relative z-10 flex min-h-0 flex-1 items-end justify-around px-12 pb-2.5 xl:px-24 2xl:pb-4">
        {combat.isPaused && combat.phase !== 'defeat' && (
          <div className="parchment-panel absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-lg px-5 py-2 text-center shadow-xl">
            <div className="font-fantasy text-sm font-bold tracking-wider uppercase">
              Walka Wstrzymana
            </div>
            <div className="text-[11px] text-[#5c4227]">
              Spacja wznawia walkę • Możesz używać plecaka, miksera i Czerwonego Slotu (ekwipunek jest zablokowany do końca walki)
            </div>
          </div>
        )}

        {combat.phase === 'defeat' && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#1c0909]/72 px-4 backdrop-blur-[2px]">
            <div className="wood-card flex w-full max-w-md flex-col items-center rounded-xl border-2 border-[#c94141] px-5 py-3.5 text-center shadow-2xl">
              <div className="flex items-center gap-2 text-[#ff7373]">
                <Skull className="h-6 w-6" />
                <h2 className="font-fantasy text-xl font-extrabold tracking-widest uppercase">
                  Porażka
                </h2>
                <Skull className="h-6 w-6" />
              </div>
              <p className="parchment-panel mt-2 w-full rounded-lg px-3 py-2 text-xs leading-snug font-medium text-[#3b1c0e]">
                {combat.defeatHint}
              </p>
              <div className="mt-3 grid w-full grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => startLevel(combat.stageId)}
                  className="brass-button flex h-9 items-center justify-center gap-1.5 rounded-lg text-xs font-extrabold tracking-wide uppercase"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Powtórz poziom
                </button>
                <button
                  type="button"
                  onClick={returnToMap}
                  className="iron-button flex h-9 items-center justify-center gap-1.5 rounded-lg text-xs font-bold tracking-wide uppercase"
                >
                  <MapIcon className="h-3.5 w-3.5 text-[#e5be6a]" />
                  Wróć na Mapę
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Ashe — standing directly on the ground shadow without card frame */}
        <div className={`relative flex flex-col items-center ${asheAnimClass}`}>
          {renderFloatingTexts(asheTexts)}
          <div className="mb-0.5 rounded-full border border-[#d6b267]/80 bg-[#25180f]/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#f7e7c4] shadow">
            Ashe
          </div>
          <AsheSprite
            weapon={equipment?.weapon ?? null}
            shield={equipment?.shield ?? null}
            pose="combat"
            animState={isMarching ? 'march' : combat.asheAnim}
            className="h-28 w-auto drop-shadow-[0_4px_6px_rgba(0,0,0,0.48)] 2xl:h-44"
          />
          <div className="-mt-2 h-3.5 w-24 rounded-full bg-[#1a130b]/50 blur-[2px] 2xl:w-32" />
        </div>

        {/* Center Phase Badge */}
        <div className="mb-10 hidden flex-col items-center sm:flex">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d6b267]/75 bg-[#2b1b10]/75 text-[#f2cb6e] shadow-md">
            <Swords className="h-4.5 w-4.5" />
          </div>
          <span className="mt-1 rounded bg-[#21140b]/75 px-2 py-0.5 text-[10px] font-semibold text-[#f3dfb4]">
            {isMarching ? 'Marsz...' : 'Starcie!'}
          </span>
        </div>

        {/* Current Enemy — standing directly on the ground shadow without card frame */}
        {currentEnemy && (
          <div
            className={`relative flex flex-col items-center transition-opacity duration-300 ${enemyAnimClass} ${
              isMarching ? 'opacity-75' : 'opacity-100'
            }`}
          >
            {renderFloatingTexts(enemyTexts)}
            <div className="mb-0.5 flex items-center gap-1 rounded-full border border-[#c76454]/85 bg-[#2e1412]/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#ffdcd4] shadow">
              {currentEnemy.isBoss ? (
                <Crown className="h-3 w-3 text-[#facc15]" />
              ) : (
                <FactionIcon faction={currentEnemy.faction} className="h-3 w-3" />
              )}
              <span>{currentEnemy.name}</span>
            </div>

            <EnemySprite classId={currentEnemy.classId} size={currentEnemy.size} />

            <div
              className={`-mt-2 h-3.5 rounded-full bg-[#1a130b]/50 blur-[2px] ${
                currentEnemy.size === 'boss'
                  ? 'w-36 2xl:w-48'
                  : currentEnemy.size === 'large'
                    ? 'w-30 2xl:w-40'
                    : 'w-24 2xl:w-32'
              }`}
            />
          </div>
        )}
      </div>

      {/* Bottom Parchment Stage Progress Bar */}
      <div className="relative z-10 shrink-0 px-3 pb-2">
        <div className="parchment-panel flex h-12 items-center gap-4 rounded-lg px-3.5">
          <div className="flex shrink-0 items-center gap-2 border-r border-[#a37d47]/65 pr-3">
            <span className="font-numeric flex h-7 w-7 items-center justify-center rounded-full border border-[#734f1d] bg-[#362211] text-xs font-bold text-[#f4d078]">
              {combat.stageCode}
            </span>
            <div className="leading-tight">
              <div className="font-fantasy text-xs font-bold text-[#2b1a0c]">
                Poziom {combat.stageCode}
              </div>
              <div className="max-w-[140px] truncate text-[10px] font-medium text-[#5c4022]">
                {combat.stageName}
              </div>
            </div>
          </div>

          <div className="relative flex flex-1 items-center">
            <div className="h-2 w-full rounded-full border border-[#96703a] bg-[#cbb180] shadow-inner">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#3b8a4e] to-[#68b861] transition-all duration-700 ease-out"
                style={{ width: `${asheTrackPos}%` }}
              />
            </div>

            <div
              className="absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-in-out"
              style={{ left: `${asheTrackPos}%` }}
              title="Pozycja Ashe na etapie"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#fff3c4] bg-[#2a6b3c] text-[#f4ffef] shadow-md">
                <span className="font-fantasy text-[11px] font-extrabold">A</span>
              </div>
            </div>

            {wave.map((enemy, idx) => {
              const leftPct = enemyPositions[idx] ?? 95;
              const isDefeated = idx < safeEnemyIndex || enemy.hp <= 0;
              const isActive = idx === safeEnemyIndex && enemy.hp > 0;
              const enemyFacMeta = FACTION_META[enemy.faction] ?? FACTION_META.normal;

              return (
                <div
                  key={enemy.id}
                  style={{ left: `${leftPct}%` }}
                  title={`Fala ${idx + 1}/${waveCount}: ${enemy.name} (${enemyFacMeta.label})`}
                  className="absolute top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
                >
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full border-2 shadow-sm transition-transform ${
                      isDefeated
                        ? 'border-[#336b42] bg-[#4c8f5c] text-white opacity-85'
                        : isActive
                          ? 'scale-110 border-[#fff0b3] bg-[#b5332a] text-white shadow-md'
                          : enemy.isBoss
                            ? 'border-[#7a2323] bg-[#3b1515] text-[#f2be72]'
                            : 'border-[#755834] bg-[#473322] text-[#e5cfb0]'
                    }`}
                  >
                    {isDefeated ? (
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    ) : enemy.isBoss ? (
                      <Skull className="h-3.5 w-3.5" />
                    ) : (
                      <FactionIcon faction={enemy.faction} className="h-3.5 w-3.5" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="font-numeric shrink-0 rounded border border-[#96703a]/75 bg-[#e6cfa1] px-2 py-1 text-[11px] font-bold text-[#382311]">
            Fala {Math.min(safeEnemyIndex + 1, waveCount)}/{waveCount}
          </div>
        </div>
      </div>
    </div>
  );
}
