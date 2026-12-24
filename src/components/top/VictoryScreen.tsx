import { useEffect } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Crown,
  Map as MapIcon,
  PackageCheck,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  areSlotsEqual,
  serializeSlotRef,
  useGame,
} from '../../context/GameContext';
import { getItemShortStatLabel } from '../../data/items';
import { LEVEL_BY_ID } from '../../data/levels';
import type { SlotRef } from '../../types/game';
import { ItemIcon } from '../shared/ItemIcon';

export function VictoryScreen() {
  const {
    player,
    completedLevels,
    mixCount,
    victorySummary,
    victoryLoot,
    collectAllLoot,
    startLevel,
    returnToMap,
    activeDrag,
    handleSlotPointerDown,
    handleSlotDoubleClick,
    showTooltipForElement,
    hideTooltip,
  } = useGame();

  useEffect(() => {
    if (!victorySummary) {
      returnToMap();
    }
  }, [victorySummary, returnToMap]);

  if (!victorySummary) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#24160e] text-xs font-semibold text-[#e6cfa1]">
        Powrót na Mapę Świata...
      </div>
    );
  }

  const summary = victorySummary;
  const hasRemainingLoot = victoryLoot.some(Boolean);
  const isGrandFinale = Boolean(summary.isGrandFinale);

  // Only main levels 1..24 have a linear "Następny poziom" (hidden for Level 25 & Bonus B1/B2/B3)
  const numericStage = Number(summary.stageId);
  const nextMainLevelId =
    Number.isInteger(numericStage) &&
    numericStage >= 1 &&
    numericStage < 25 &&
    Boolean(LEVEL_BY_ID[String(numericStage + 1)])
      ? String(numericStage + 1)
      : null;

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden px-4 pt-11 pb-3 ${
        isGrandFinale
          ? 'bg-gradient-to-b from-[#3d2147] via-[#7a4b1f] to-[#24140a]'
          : 'bg-gradient-to-b from-[#49321f] via-[#6e4b28] to-[#2c1c11]'
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background: isGrandFinale
            ? 'radial-gradient(circle at 50% 25%, #fff0a8 0%, rgba(245,176,65,0.42) 40%, transparent 74%)'
            : 'radial-gradient(circle at 30% 35%, #ffe6a3 0%, rgba(217,154,60,0.35) 38%, transparent 72%)',
        }}
      />

      <div className="relative z-10 grid h-full max-h-[325px] w-full max-w-5xl grid-cols-[240px_1fr] gap-4 2xl:max-h-[440px] 2xl:grid-cols-[310px_1fr] 2xl:gap-6">
        {/* Left Side: Victory / Rescue Portrait */}
        <div
          className={`wood-card relative flex flex-col items-center justify-between overflow-hidden rounded-xl p-3 ${
            isGrandFinale ? 'border-[#f5c451] shadow-[0_0_24px_rgba(245,196,81,0.35)]' : ''
          }`}
        >
          <div className="flex w-full items-center justify-center gap-1.5 rounded-md border border-[#d6ab56] bg-gradient-to-r from-[#6b4614] via-[#b8842a] to-[#6b4614] py-1 shadow">
            {isGrandFinale ? (
              <Crown className="h-4 w-4 text-[#fff3c2]" />
            ) : (
              <Trophy className="h-4 w-4 text-[#fff3c2]" />
            )}
            <span className="font-fantasy text-xs font-extrabold tracking-widest text-[#fff7dc] uppercase xl:text-sm">
              {isGrandFinale ? 'Finał Ukończony!' : 'Zwycięstwo!'}
            </span>
          </div>

          <div className="relative my-2 flex w-full flex-1 flex-col items-center justify-center overflow-hidden rounded-lg border-2 border-[#a8803c] bg-gradient-to-b from-[#5d8267] via-[#3d5c45] to-[#223326] shadow-inner">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(255,241,184,0.5),transparent_65%)]" />
            {isGrandFinale ? (
              <svg viewBox="0 0 150 135" className="relative z-10 h-30 w-34 2xl:h-44 2xl:w-48" aria-hidden="true">
                {/* Ashe (left) */}
                <path d="M18,125 L28,58 L62,58 L72,125 Z" fill="#23472e" stroke="#d8b972" strokeWidth="2" />
                <circle cx="45" cy="40" r="14" fill="#2f5c3c" stroke="#e4c986" strokeWidth="2" />
                <circle cx="45" cy="41" r="9" fill="#f2d6b6" />
                <path d="M34,54 Q45,62 56,54" stroke="#c23d32" strokeWidth="4" fill="none" strokeLinecap="round" />
                {/* Freed Miss Fortune (right) */}
                <path d="M84,48 Q78,84 86,115 L124,115 Q132,84 126,48 Z" fill="#b91c1c" />
                <path d="M88,125 L95,60 L118,60 L125,125 Z" fill="#1e293b" stroke="#facc15" strokeWidth="2" />
                <circle cx="106" cy="42" r="10" fill="#f3d5b5" />
                <path d="M88,35 Q106,20 124,35 L119,39 L93,39 Z" fill="#1e1b24" stroke="#facc15" strokeWidth="1.5" />
              </svg>
            ) : (
              <svg viewBox="0 0 120 135" className="relative z-10 h-30 w-26 2xl:h-44 2xl:w-40" aria-hidden="true">
                <path d="M28,125 L40,56 L80,56 L92,125 Z" fill="#23472e" stroke="#d8b972" strokeWidth="2.5" />
                <circle cx="60" cy="39" r="17" fill="#2f5c3c" stroke="#e4c986" strokeWidth="2.5" />
                <circle cx="60" cy="40" r="11" fill="#f2d6b6" />
                <path d="M46,55 Q60,64 74,55" stroke="#c23d32" strokeWidth="5" fill="none" strokeLinecap="round" />
                <line x1="78" y1="62" x2="104" y2="18" stroke="#f4f7fa" strokeWidth="4.5" strokeLinecap="round" />
                <line x1="74" y1="53" x2="86" y2="61" stroke="#e0b24c" strokeWidth="4" strokeLinecap="round" />
              </svg>
            )}
            {summary.leveledUp && (
              <div className="absolute right-2 bottom-2 left-2 z-20 rounded-md border border-[#fde047] bg-gradient-to-r from-[#6b450d] via-[#b87b16] to-[#6b450d] px-2 py-1 text-center shadow-lg">
                <div className="font-fantasy text-[11px] font-extrabold tracking-wider text-[#fff7cc] uppercase">
                  AWANS NA POZIOM {summary.newLevel}!
                </div>
                {summary.statGains && (
                  <div className="font-numeric text-[9px] font-semibold text-[#ffe899]">
                    +{summary.statGains.hp} HP • +{summary.statGains.atk} ATK • +{summary.statGains.def} DEF • +{summary.statGains.lck} LCK
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="text-center leading-tight">
            <div className="font-fantasy text-xs font-bold text-[#f6e4bc]">
              {isGrandFinale
                ? 'Ashe & Miss Fortune'
                : `Poziom ${summary.stageCode}: ${summary.stageName}`}
            </div>
            <div className="text-[10px] text-[#c7b089]">
              {isGrandFinale ? 'Taras Twierdzy zdobyty!' : 'Etap oczyszczony'}
            </div>
          </div>
        </div>

        {/* Right Side: Grand Finale Story OR XP Card + 4 Loot Slots + Actions */}
        <div className="flex min-h-0 flex-col justify-between gap-2 2xl:gap-4">
          {isGrandFinale ? (
            <div className="parchment-panel rounded-xl border-[#d49b2a] px-4 py-2 2xl:py-3">
              <div className="mb-1 flex items-center justify-between border-b border-[#9e7740]/55 pb-1">
                <div className="flex items-center gap-1.5">
                  <Crown className="h-4 w-4 text-[#99620a]" />
                  <h2 className="font-fantasy text-xs font-extrabold tracking-wide text-[#3b1c04] uppercase xl:text-sm">
                    ZWYCIĘSTWO! MISS FORTUNE URATOWANA!
                  </h2>
                </div>
                <span className="font-numeric rounded bg-[#2c5282] px-2 py-0.5 text-[11px] font-bold text-[#e6f2ff]">
                  +{summary.totalXp} XP
                </span>
              </div>
              <p className="text-[11px] leading-snug font-medium text-[#3b2511] xl:text-xs">
                Przeklęty Rycerz padł na burzowym tarasie, a żelazna klatka stanęła otworem!
                Miss Fortune jest wolna — zabierz legendarne łupy i kontynuuj polowanie w trybie Free Play.
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px]">
                <span className="font-numeric rounded border border-[#9e7740]/70 bg-[#f6ebd0] px-2 py-0.5 font-bold text-[#2b1a0c]">
                  Poziom Ashe: {player.level}
                </span>
                <span className="font-numeric rounded border border-[#9e7740]/70 bg-[#f6ebd0] px-2 py-0.5 font-bold text-[#2b1a0c]">
                  Wykonane miksy: {mixCount}
                </span>
                <span className="font-numeric rounded border border-[#9e7740]/70 bg-[#f6ebd0] px-2 py-0.5 font-bold text-[#2b1a0c]">
                  Ukończone poziomy: {completedLevels.length}/28
                </span>
              </div>
            </div>
          ) : (
            <div className="parchment-panel rounded-xl px-4 py-2 2xl:py-3.5">
              <div className="mb-1.5 flex items-center justify-between border-b border-[#9e7740]/55 pb-1">
                <div className="flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-[#8c5915]" />
                  <h2 className="font-fantasy text-xs font-bold tracking-wide text-[#2c1a0c] uppercase xl:text-sm">
                    Podsumowanie Doświadczenia
                  </h2>
                </div>
                <div className="flex items-center gap-1.5">
                  {summary.leveledUp && (
                    <span className="font-fantasy rounded border border-[#9e6b12] bg-[#f7d86c] px-2 py-0.5 text-[10px] font-extrabold text-[#382104] uppercase">
                      Awans: Poz. {summary.newLevel}!
                    </span>
                  )}
                  <span className="font-numeric rounded bg-[#2c5282] px-2 py-0.5 text-[11px] font-bold text-[#e6f2ff]">
                    +{summary.totalXp} XP
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs xl:text-sm">
                <div className="flex items-center justify-between text-[#422c18]">
                  <span>Doświadczenie z walki</span>
                  <span className="font-numeric font-semibold text-[#23150a]">
                    +{summary.xpCombat} XP
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#422c18]">
                  <span>Bonus za krytki ({summary.critsCount})</span>
                  <span className="font-numeric font-semibold text-[#9a5c0c]">
                    +{summary.xpCritBonus} XP
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#422c18]">
                  <span>Bonus za miksowanie ({summary.mixesCount})</span>
                  <span className="font-numeric font-semibold text-[#21693b]">
                    +{summary.xpMixingBonus} XP
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-[#9e7740]/50 pt-0.5 font-bold text-[#1f1207]">
                  <span>Łącznie XP</span>
                  <span className="font-numeric text-[#1e4e8c]">
                    +{summary.totalXp} XP
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* 4 Interactive Loot Slots + "Zabierz wszystko" Button */}
          <div className="wood-card rounded-xl px-4 py-2.5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-fantasy flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#f4dfa8] uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#f0be52]" />
                  Zdobyte łupy
                </span>
                <span className="hidden text-[11px] text-[#c2ab86] md:inline">
                  • Przeciągnij lub kliknij, aby przenieść do plecaka
                </span>
              </div>

              <button
                type="button"
                onClick={collectAllLoot}
                disabled={!hasRemainingLoot}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1 text-[11px] font-extrabold tracking-wide uppercase transition-all ${
                  hasRemainingLoot
                    ? 'brass-button cursor-pointer'
                    : 'cursor-default border border-[#4c4033] bg-[#211a14] text-[#8a7a67]'
                }`}
              >
                {hasRemainingLoot ? (
                  <>
                    <PackageCheck className="h-3.5 w-3.5" />
                    Zabierz wszystko
                  </>
                ) : (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#64c27b]" />
                    Zebrano
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2.5 xl:gap-3">
              {victoryLoot.map((item, idx) => {
                const slotRef: SlotRef = { zone: 'loot', index: idx };
                const isBeingDragged = activeDrag
                  ? areSlotsEqual(activeDrag.source, slotRef)
                  : false;

                return (
                  <div
                    key={item ? item.instanceId : `empty-loot-${idx}`}
                    data-drop-zone={serializeSlotRef(slotRef)}
                    onPointerDown={(e) => handleSlotPointerDown(e, slotRef)}
                    onDoubleClick={() => handleSlotDoubleClick(slotRef)}
                    onPointerEnter={(e) => {
                      if (item && e.pointerType === 'mouse') {
                        showTooltipForElement(item, e.currentTarget);
                      }
                    }}
                    onPointerLeave={hideTooltip}
                    className={`rpg-slot group relative flex h-16 touch-none items-center gap-2 rounded-lg p-1.5 select-none 2xl:h-22 2xl:p-2.5 ${
                      item ? 'cursor-grab active:cursor-grabbing' : ''
                    } ${isBeingDragged ? 'opacity-30' : ''}`}
                  >
                    {item ? (
                      <>
                        <div className="h-11 w-11 shrink-0 2xl:h-14 2xl:w-14">
                          <ItemIcon
                            icon={item.icon}
                            rarity={item.rarity}
                            element={item.element}
                            accentColor={item.accentColor}
                            className="h-5 w-5 xl:h-6 xl:w-6"
                          />
                        </div>
                        <div className="min-w-0 flex-1 leading-tight">
                          <div className="truncate text-[11px] font-semibold text-[#f7ead0] xl:text-xs">
                            {item.name}
                          </div>
                          <div className="font-numeric truncate text-[10px] text-[#cbb38a]">
                            {getItemShortStatLabel(item)}
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="flex w-full items-center justify-center text-[10px] font-medium text-[#6f5d49]">
                        Zabrano
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          {isGrandFinale ? (
            <button
              type="button"
              onClick={returnToMap}
              className="brass-button font-fantasy flex h-11 w-full items-center justify-center gap-2 rounded-lg text-sm font-extrabold tracking-wider uppercase"
            >
              <Crown className="h-4 w-4" />
              Kontynuuj grę (Free Play)
            </button>
          ) : nextMainLevelId ? (
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={returnToMap}
                className="iron-button flex h-10 items-center justify-center gap-2 rounded-lg text-xs font-bold tracking-wide uppercase xl:h-11 xl:text-sm"
              >
                <MapIcon className="h-4 w-4 text-[#e5be6a]" />
                Mapa
              </button>
              <button
                type="button"
                onClick={() => startLevel(summary.stageId)}
                className="iron-button flex h-10 items-center justify-center gap-2 rounded-lg text-xs font-bold tracking-wide uppercase xl:h-11 xl:text-sm"
              >
                <RotateCcw className="h-4 w-4 text-[#e5be6a]" />
                Powtórz poziom
              </button>
              <button
                type="button"
                onClick={() => startLevel(nextMainLevelId)}
                className="brass-button flex h-10 items-center justify-center gap-2 rounded-lg text-xs font-extrabold tracking-wide uppercase xl:h-11 xl:text-sm"
              >
                Następny poziom
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={returnToMap}
                className="brass-button flex h-10 items-center justify-center gap-2 rounded-lg text-xs font-extrabold tracking-wide uppercase xl:h-11 xl:text-sm"
              >
                <MapIcon className="h-4 w-4" />
                Wróć na Mapę
              </button>
              <button
                type="button"
                onClick={() => startLevel(summary.stageId)}
                className="iron-button flex h-10 items-center justify-center gap-2 rounded-lg text-xs font-bold tracking-wide uppercase xl:h-11 xl:text-sm"
              >
                <RotateCcw className="h-4 w-4 text-[#e5be6a]" />
                Powtórz poziom
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
