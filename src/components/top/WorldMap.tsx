import { useState } from 'react';
import {
  Award,
  Check,
  Compass,
  Crown,
  Flame,
  Gift,
  Lock,
  Moon,
  Skull,
  Star,
  Swords,
  User,
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { ENEMY_CLASSES } from '../../data/enemies';
import { ITEM_TEMPLATES } from '../../data/items';
import { FACTION_META, MAP_ACTS } from '../../data/mockGameData';
import type { EnemyFaction, MapNode } from '../../types/game';

interface WorldMapProps {
  selectedStageId: string;
  onSelectStage: (node: MapNode) => void;
}

function FactionMiniIcon({ faction }: { faction: EnemyFaction }) {
  switch (faction) {
    case 'werewolf':
      return <Moon className="h-2.5 w-2.5" />;
    case 'draugr':
      return <Flame className="h-2.5 w-2.5" />;
    case 'normal':
      return <User className="h-2.5 w-2.5" />;
  }
}

export function WorldMap({ selectedStageId, onSelectStage }: WorldMapProps) {
  const { mapNodes, completedLevels, campaignCompleted } = useGame();
  const [hoveredNode, setHoveredNode] = useState<MapNode | null>(null);

  const mainPathNodes = mapNodes.filter((n) => n.type !== 'bonus');
  const bonusNodes = mapNodes.filter((n) => n.type === 'bonus');
  const nodeById = new Map(mapNodes.map((n) => [n.id, n]));

  const activeInfoNode =
    hoveredNode ??
    nodeById.get(selectedStageId) ??
    mapNodes.find((n) => n.status === 'current') ??
    mapNodes[0];

  const mainPolylinePoints = mainPathNodes.map((n) => `${n.x},${n.y}`).join(' ');

  // Unique enemy factions present in hovered/selected level
  const uniqueFactions = Array.from(
    new Set(activeInfoNode.wave.map((slot) => ENEMY_CLASSES[slot.classId].faction)),
  );

  // Key loot names for farming clarity
  const keyLootNames = activeInfoNode.keyLootPreview
    .map((id) => ITEM_TEMPLATES[id]?.name)
    .filter((name): name is string => Boolean(name));

  return (
    <div className="world-parchment relative flex h-full w-full flex-col overflow-hidden text-[#2b1d12]">
      <div className="pointer-events-none absolute inset-1.5 rounded-md border border-[#8f6a34]/55 shadow-[inset_0_0_24px_rgba(92,58,20,0.22)]" />

      {/* Decorative background terrain silhouettes (SVG) */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        viewBox="0 0 1000 400"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect x="0" y="0" width="315" height="400" fill="#5e7c44" fillOpacity="0.16" />
        <rect x="315" y="0" width="295" height="400" fill="#9c3f2b" fillOpacity="0.14" />
        <rect x="610" y="0" width="285" height="400" fill="#4f6c8a" fillOpacity="0.18" />
        <rect x="895" y="0" width="105" height="400" fill="#3b2633" fillOpacity="0.22" />

        <line x1="315" y1="44" x2="315" y2="365" stroke="#6b4b24" strokeWidth="1.5" strokeDasharray="5 6" strokeOpacity="0.55" />
        <line x1="610" y1="44" x2="610" y2="365" stroke="#6b4b24" strokeWidth="1.5" strokeDasharray="5 6" strokeOpacity="0.55" />
        <line x1="895" y1="44" x2="895" y2="365" stroke="#6b4b24" strokeWidth="1.5" strokeDasharray="5 6" strokeOpacity="0.65" />

        <path d="M20,330 Q90,285 165,325 T300,320 L300,370 L20,370 Z" fill="#4e6b38" fillOpacity="0.22" />
        <polygon points="55,155 68,118 81,155" fill="#3a5729" fillOpacity="0.4" />
        <polygon points="75,165 86,132 97,165" fill="#3a5729" fillOpacity="0.35" />
        <polygon points="220,145 234,108 248,145" fill="#3a5729" fillOpacity="0.38" />
        <polygon points="242,158 254,125 266,158" fill="#3a5729" fillOpacity="0.34" />

        <path d="M335,340 L375,270 L425,310 L475,255 L530,305 L590,260 L590,370 L335,370 Z" fill="#823426" fillOpacity="0.2" />
        <rect x="498" y="128" width="10" height="32" fill="#6b3729" fillOpacity="0.35" />
        <rect x="515" y="136" width="10" height="24" fill="#6b3729" fillOpacity="0.35" />
        <rect x="494" y="124" width="35" height="6" fill="#6b3729" fillOpacity="0.35" />

        <polygon points="625,210 665,115 705,210" fill="#465e78" fillOpacity="0.3" />
        <polygon points="690,220 740,105 790,220" fill="#3a5068" fillOpacity="0.32" />
        <polygon points="765,215 815,120 865,215" fill="#465e78" fillOpacity="0.28" />
        <polygon points="725,140 740,105 755,140" fill="#f7f4eb" fillOpacity="0.55" />

        <path
          d="M912,240 L912,155 L924,155 L924,170 L936,170 L936,140 L954,140 L954,170 L966,170 L966,155 L978,155 L978,240 Z"
          fill="#2d1d24"
          fillOpacity="0.38"
        />
      </svg>

      {/* Top Strip: Title + Campaign Progress (leaves right clear for utility bar) */}
      <div className="relative z-10 flex h-9 shrink-0 items-center gap-2 px-3.5 pt-1">
        <div className="flex items-center gap-2 rounded-md border border-[#8a6530]/60 bg-[#f6ebd0]/88 px-2.5 py-0.5 shadow-sm">
          <Compass className="h-4 w-4 text-[#7c4d19]" />
          <span className="font-fantasy text-xs font-bold tracking-wider text-[#321e0d] uppercase">
            Ashe &amp; Fortune — Mapa Świata
          </span>
        </div>

        <span className="font-numeric rounded-md border border-[#8a6530]/55 bg-[#e9d5a8]/90 px-2 py-0.5 text-[11px] font-bold text-[#3b2511]">
          Postęp: {completedLevels.length}/28
        </span>

        {campaignCompleted && (
          <span className="hidden items-center gap-1 rounded-md border border-[#b58220] bg-[#f7df8d] px-2 py-0.5 text-[10px] font-extrabold text-[#382104] shadow-sm sm:inline-flex">
            <Crown className="h-3 w-3 text-[#99620a]" />
            Miss Fortune uratowana (Free Play)
          </span>
        )}
      </div>

      {/* Act Header Banners */}
      <div className="relative z-10 grid shrink-0 grid-cols-[31.5%_29.5%_28.5%_10.5%] px-2 pt-1">
        {MAP_ACTS.map((act) => (
          <div key={act.id} className="px-1">
            <div
              className={`rounded border px-2 py-1 text-center shadow-sm ${
                act.id === 4
                  ? 'border-[#7c2929] bg-[#3a1a1a]/90 text-[#fae3c0]'
                  : 'border-[#8f6a34]/75 bg-[#f5e7c4]/85 text-[#2d1c0e]'
              }`}
            >
              <div className="font-fantasy truncate text-[11px] leading-tight font-bold">
                {act.roman}: {act.title}
              </div>
              <div
                className={`font-numeric truncate text-[10px] leading-tight ${
                  act.id === 4 ? 'text-[#e7b78a]' : 'text-[#65492b]'
                }`}
              >
                {act.subtitle}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Map Canvas */}
      <div className="relative z-10 min-h-0 flex-1">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polyline
            points={mainPolylinePoints}
            fill="none"
            stroke="#5e3e1c"
            strokeWidth="0.7"
            strokeDasharray="1.4 1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.82"
          />

          {bonusNodes.map((bNode) => {
            const parent = bNode.branchFrom ? nodeById.get(bNode.branchFrom) : undefined;
            if (!parent) return null;
            return (
              <line
                key={bNode.id}
                x1={parent.x}
                y1={parent.y}
                x2={bNode.x}
                y2={bNode.y}
                stroke="#9c6b17"
                strokeWidth="0.65"
                strokeDasharray="1.2 1.0"
                strokeOpacity="0.9"
              />
            );
          })}
        </svg>

        {mapNodes.map((node) => {
          const isUnlocked = node.status !== 'locked';
          const isSelected = node.id === selectedStageId;
          const isBoss = node.type === 'boss';
          const isFinalBoss = node.type === 'final-boss';
          const isBonus = node.type === 'bonus';

          const sizeClasses = isFinalBoss
            ? 'h-11 w-11 xl:h-12 xl:w-12'
            : isBoss
              ? 'h-8 w-8 xl:h-9 xl:w-9'
              : isBonus
                ? 'h-7 w-7 xl:h-8 xl:w-8'
                : 'h-6 w-6 xl:h-7 xl:w-7';

          let nodeStyle =
            'border-[#594b3e] bg-[#362f2a] text-[#b4a595] cursor-not-allowed opacity-90';

          if (node.status === 'completed') {
            nodeStyle =
              'border-[#2b6339] bg-gradient-to-b from-[#499e5e] to-[#2b6b3b] text-[#f7fff9] cursor-pointer hover:scale-110 shadow-md';
          } else if (node.status === 'current') {
            nodeStyle = isFinalBoss
              ? 'border-[#fde047] bg-gradient-to-b from-[#9c1f1f] to-[#4a0d11] text-[#ffe599] cursor-pointer hover:scale-110 animate-node-pulse shadow-lg'
              : 'border-[#fff2b2] bg-gradient-to-b from-[#f0ba43] to-[#b57414] text-[#211205] cursor-pointer hover:scale-110 animate-node-pulse';
          } else if (isFinalBoss) {
            nodeStyle =
              'border-[#c44545] bg-gradient-to-b from-[#54191e] to-[#2b0c0f] text-[#f7c89c] cursor-not-allowed shadow-lg';
          } else if (isBoss) {
            nodeStyle =
              'border-[#94473c] bg-gradient-to-b from-[#4f2822] to-[#2e1512] text-[#e0b8ab] cursor-not-allowed shadow';
          } else if (isBonus) {
            nodeStyle =
              'border-[#9e7d34] bg-gradient-to-b from-[#4a3c22] to-[#2e2413] text-[#e8cf91] cursor-not-allowed';
          }

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => {
                if (isUnlocked) {
                  onSelectStage(node);
                }
              }}
              onMouseEnter={() => setHoveredNode(node)}
              onMouseLeave={() => setHoveredNode(null)}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              title={`${node.code}: ${node.name} (${isUnlocked ? 'Kliknij, aby walczyć' : 'Zablokowany'})`}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-150 ${
                isSelected && isUnlocked ? 'z-20' : 'z-10'
              }`}
            >
              <div
                className={`relative flex items-center justify-center border-2 font-numeric font-bold ${
                  isBonus ? 'rounded-lg rotate-45' : 'rounded-full'
                } ${sizeClasses} ${nodeStyle}`}
              >
                <div
                  className={
                    isBonus
                      ? '-rotate-45 flex items-center justify-center'
                      : 'flex items-center justify-center'
                  }
                >
                  {isFinalBoss ? (
                    <Crown className="h-5 w-5 text-[#f6cb67]" />
                  ) : isBoss ? (
                    <Skull className="h-4 w-4" />
                  ) : isBonus ? (
                    <Star className="h-3.5 w-3.5 fill-current" />
                  ) : node.status === 'current' ? (
                    <Swords className="h-3.5 w-3.5" />
                  ) : node.status === 'locked' ? (
                    <Lock className="h-3 w-3 opacity-80" />
                  ) : (
                    <span className="text-[11px] leading-none">{node.code}</span>
                  )}
                </div>

                {node.status === 'completed' && (
                  <span
                    className={`absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#eefcf1] bg-[#1f8a3d] text-white shadow ${
                      isBonus ? '-rotate-45' : ''
                    }`}
                  >
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                )}

                {node.status === 'locked' && (isBoss || isFinalBoss || isBonus) && (
                  <span
                    className={`absolute -bottom-1.5 -right-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#7c6a55] bg-[#241d18] text-[#cbbba6] ${
                      isBonus ? '-rotate-45' : ''
                    }`}
                  >
                    <Lock className="h-2 w-2" />
                  </span>
                )}
              </div>

              <span
                className={`font-numeric pointer-events-none absolute top-full left-1/2 mt-0.5 -translate-x-1/2 rounded px-1 text-[10px] leading-tight font-bold whitespace-nowrap ${
                  isFinalBoss
                    ? 'bg-[#3b1515] text-[#fae0ad] shadow'
                    : node.status === 'current'
                      ? 'bg-[#331f0a] text-[#fde08d] shadow'
                      : 'bg-[#f4e5c0]/85 text-[#362312]'
                }`}
              >
                {isFinalBoss ? '25 • Rycerz' : node.code}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bottom Rich Stage Inspector Bar: Stage Name, Enemies & Factions, Base XP, Key Farmable Loot */}
      <div className="relative z-10 flex min-h-[34px] shrink-0 items-center justify-between gap-3 border-t border-[#8a6530]/65 bg-[#e8d3a5]/95 px-3 py-1 text-[11px]">
        <div className="flex min-w-0 items-center gap-2">
          <span className="font-fantasy shrink-0 font-bold text-[#2b1a0c]">
            Poz. {activeInfoNode.code}: {activeInfoNode.name}
          </span>

          <span className="font-numeric shrink-0 rounded border border-[#96703a]/70 bg-[#f6ebd0] px-1.5 py-0.5 text-[10px] font-bold text-[#3b2511]">
            {activeInfoNode.wave.length} wrogów
          </span>

          <div className="flex shrink-0 items-center gap-1">
            {uniqueFactions.map((fac) => (
              <span
                key={fac}
                className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${FACTION_META[fac].badgeClass}`}
              >
                <FactionMiniIcon faction={fac} />
                {FACTION_META[fac].label}
              </span>
            ))}
          </div>

          <span className="font-numeric inline-flex shrink-0 items-center gap-1 rounded border border-[#3b6ca8] bg-[#1e3d66] px-1.5 py-0.5 text-[10px] font-bold text-[#dceeff]">
            <Award className="h-2.5 w-2.5" />
            {activeInfoNode.baseXp} XP
          </span>
        </div>

        {/* Key Loot Preview */}
        <div className="flex min-w-0 items-center gap-1.5">
          <Gift className="h-3.5 w-3.5 shrink-0 text-[#8a5514]" />
          <span className="truncate text-[10px] font-semibold text-[#472f17]">
            Łupy: {keyLootNames.join(', ')}
          </span>
          {activeInfoNode.status !== 'locked' ? (
            <span className="hidden shrink-0 rounded bg-[#2c6b3a] px-1.5 py-0.5 text-[10px] font-bold text-[#f1fff4] xl:inline">
              Kliknij, by walczyć
            </span>
          ) : (
            <span className="hidden shrink-0 rounded bg-[#4a3e33] px-1.5 py-0.5 text-[10px] font-semibold text-[#d8cbb9] xl:inline">
              Wymaga Poz. {activeInfoNode.unlockRequires}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
