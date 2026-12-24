import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Anvil,
  Ban,
  FlaskRound,
  RefreshCw,
  ScrollText,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {
  areSlotsEqual,
  serializeSlotRef,
  useGame,
} from '../../context/GameContext';
import { getItemShortStatLabel } from '../../data/items';
import { getMixPreviewInfo } from '../../engine/crafting';
import type { ItemInstance, SlotRef } from '../../types/game';
import { ItemIcon } from '../shared/ItemIcon';

const ROTATING_MECHANIC_TIPS: string[] = [
  'Szczęście (LCK) zwiększa zarówno szansę na Kryt (x1.75), jak i na Pełny Blok (0 obrażeń) z założoną tarczą!',
  'Od Poziomu 14 wypada Pusta Fiolka — wyciąga z przedmiotu 1 najwyższą statystykę (do 250 HP lub 200 ATK/DEF/LCK).',
  'Ostrze Prawdziwego Lodu (-400 HP) i Miecz Runicznego Króla (-100 DEF) tracą karę startową po pierwszym zmieszaniu w lewym slocie!',
  'W trakcie walki 2× klik na miksturę lub jedzenie w plecaku natychmiast ją zużywa, a Spacja włącza Pauzę.',
  'Księżycowe Srebro kontruje Wilkołaki, a Słoneczny Ogień niszczy Draugry — dobierz żywioł przed wejściem na Arenę!',
];

export function CraftingPanel() {
  const {
    inventory,
    completedLevels,
    lastDefeatFaction,
    craftingSlots,
    activeDrag,
    selectedSource,
    isSlotValidDropTarget,
    isSlotHoveredDuringDrag,
    handleSlotPointerDown,
    handleSlotDoubleClick,
    showTooltipForElement,
    hideTooltip,
    discoveredRecipes,
    mixCount,
    isMixing,
    executeMix,
  } = useGame();

  const [rotatingTipIdx, setRotatingTipIdx] = useState(0);

  const isMixerEmpty =
    !craftingSlots.left && !craftingSlots.right && !craftingSlots.result;

  // Gently rotate general mechanic tips when mixer is idle
  useEffect(() => {
    if (!isMixerEmpty) return;
    const timer = window.setInterval(() => {
      setRotatingTipIdx((prev) => (prev + 1) % ROTATING_MECHANIC_TIPS.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [isMixerEmpty]);

  const rawPreview = getMixPreviewInfo(
    craftingSlots.left,
    craftingSlots.right,
    discoveredRecipes,
    Boolean(craftingSlots.result),
  );

  // Dynamic contextual advisor message when both input slots & output are empty
  const isBackpackFull = inventory.every(Boolean);
  const justUnlockedLvl4 =
    completedLevels.includes('3') && !completedLevels.includes('4');
  const justUnlockedLvl8 =
    completedLevels.includes('7') && !completedLevels.includes('8');

  let dynamicMessage = rawPreview.message;
  let dynamicSeverity = rawPreview.severity;

  if (isMixerEmpty) {
    if (isBackpackFull) {
      dynamicMessage =
        'Plecak jest pełny! Przeciągnij niepotrzebne przedmioty do Kosza albo zmieszaj je ze sprzętem.';
      dynamicSeverity = 'warning';
    } else if (lastDefeatFaction) {
      if (lastDefeatFaction === 'werewolf') {
        dynamicMessage =
          'Pokonał Cię Wilkołak! Zaklnij broń Odłamkiem Srebra przed walką i zabierz mikstury leczenia do plecaka.';
      } else if (lastDefeatFaction === 'draugr') {
        dynamicMessage =
          'Pokonał Cię Draugr! Słoneczny Żar na broni da Ci x1.5 obrażeń — wzmocnij też tarczę i zabierz mikstury HP.';
      } else {
        dynamicMessage =
          'Przegrana walka? Ulepsz broń i tarczę w Mikserze oraz zabierz mikstury leczenia (2× klik w plecaku leczy w walce!).';
      }
      dynamicSeverity = 'warning';
    } else if (justUnlockedLvl4) {
      dynamicMessage =
        'Uwaga! Od Poziomu 4 pojawiają się Wilkołaki. Zaklnij broń Odłamkiem Srebra przed walką!';
      dynamicSeverity = 'special';
    } else if (justUnlockedLvl8) {
      dynamicMessage =
        'Od Poziomu 8 czekają Przeklęte Draugry — Słoneczny Żar na broni da Ci przeciw nim potężny Elemental Bonus.';
      dynamicSeverity = 'special';
    } else {
      dynamicMessage = ROTATING_MECHANIC_TIPS[rotatingTipIdx];
      dynamicSeverity = 'info';
    }
  }

  const canClickMix =
    Boolean(craftingSlots.left && craftingSlots.right) &&
    !craftingSlots.result &&
    rawPreview.canMix &&
    !isMixing;

  const renderCraftingSlot = (
    key: 'left' | 'right' | 'result',
    label: string,
    placeholder: React.ReactNode,
  ) => {
    const slotRef: SlotRef = { zone: 'crafting', key };
    const item: ItemInstance | null = craftingSlots[key];
    const isValidTarget = isSlotValidDropTarget(slotRef);
    const isHoverTarget = isSlotHoveredDuringDrag(slotRef) && isValidTarget;
    const isSelected = areSlotsEqual(selectedSource, slotRef);
    const isBeingDragged = activeDrag
      ? areSlotsEqual(activeDrag.source, slotRef)
      : false;

    const isResult = key === 'result';
    const stateClass = isHoverTarget
      ? 'slot-drop-hover'
      : isValidTarget
        ? 'slot-drop-valid'
        : isSelected
          ? 'slot-selected-source'
          : isMixing && !isResult
            ? 'border-[#facc15] shadow-[0_0_16px_rgba(250,204,21,0.75)] scale-95'
            : isResult && item
              ? 'border-[#fde047] shadow-[0_0_18px_rgba(250,204,21,0.55)]'
              : '';

    return (
      <div
        data-drop-zone={serializeSlotRef(slotRef)}
        onPointerDown={(e) => handleSlotPointerDown(e, slotRef)}
        onDoubleClick={() => handleSlotDoubleClick(slotRef)}
        onPointerEnter={(e) => {
          if (item && e.pointerType === 'mouse') {
            showTooltipForElement(item, e.currentTarget);
          }
        }}
        onPointerLeave={hideTooltip}
        aria-label={label}
        className={`rpg-slot ${stateClass} relative flex touch-none flex-col items-center justify-center p-1.5 transition-all select-none ${
          isResult
            ? 'h-15 w-15 rounded-xl border-[#c7983e] bg-gradient-to-b from-[#2f261b] to-[#1a140e] shadow-[inset_0_3px_8px_rgba(0,0,0,0.8),0_0_12px_rgba(204,154,58,0.22)] 2xl:h-20 2xl:w-20'
            : 'h-14 w-14 rounded-lg 2xl:h-20 2xl:w-20'
        } ${item && !isMixing ? 'cursor-grab active:cursor-grabbing' : ''}`}
      >
        {item ? (
          <div
            className={`relative h-full w-full ${isBeingDragged ? 'opacity-30' : ''}`}
          >
            <ItemIcon
              icon={item.icon}
              rarity={item.rarity}
              element={item.element}
              accentColor={item.accentColor}
              className="h-6 w-6 2xl:h-8 2xl:w-8"
            />
            <span className="font-numeric pointer-events-none absolute -right-1 -bottom-1 rounded bg-[#140e0a]/95 px-1 py-[1px] text-[8px] leading-none font-bold text-[#f5dfb0] shadow">
              {getItemShortStatLabel(item)}
            </span>
          </div>
        ) : (
          placeholder
        )}
      </div>
    );
  };

  const hintBoxStyle = (() => {
    switch (dynamicSeverity) {
      case 'warning':
        return 'border-2 border-[#dc572a] bg-gradient-to-b from-[#fff1de] to-[#fbd5b0] text-[#731c08] shadow-[0_0_10px_rgba(220,87,42,0.3)]';
      case 'blocked':
        return 'border-2 border-[#b53737] bg-gradient-to-b from-[#fce8e8] to-[#f2c4c4] text-[#6b1414]';
      case 'special':
        return 'border-2 border-[#d49b2a] bg-gradient-to-b from-[#fff7dc] to-[#f4df9e] text-[#3d2305] shadow-[0_0_10px_rgba(212,155,42,0.3)]';
      case 'ready':
        return 'border-2 border-[#3d8c52] bg-gradient-to-b from-[#effae8] to-[#d6f0cb] text-[#153b1f]';
      default:
        return 'parchment-panel';
    }
  })();

  const renderHintIcon = () => {
    switch (dynamicSeverity) {
      case 'warning':
        return <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#c93d12]" />;
      case 'blocked':
        return <Ban className="mt-0.5 h-4 w-4 shrink-0 text-[#b52a2a]" />;
      case 'special':
        return <Wand2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9c6509]" />;
      case 'ready':
        return <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#24753a]" />;
      default:
        return <ScrollText className="mt-0.5 h-4 w-4 shrink-0 text-[#8a5514]" />;
    }
  };

  const conduitColor = isMixing
    ? '#fef08a'
    : dynamicSeverity === 'warning' && !isMixerEmpty
      ? '#fb923c'
      : canClickMix
        ? '#facc15'
        : '#a6803d';

  return (
    <section
      aria-label="Stół Craftingu i Mikser"
      className="wood-card flex h-full min-h-0 flex-col justify-between rounded-xl p-2.5 2xl:p-4"
    >
      {/* Top: Dynamic Contextual Advisor / Warning Box */}
      <button
        type="button"
        onClick={() => {
          if (isMixerEmpty) {
            setRotatingTipIdx((prev) => (prev + 1) % ROTATING_MECHANIC_TIPS.length);
          }
        }}
        title={isMixerEmpty ? 'Kliknij, aby przełączyć poradę' : undefined}
        className={`flex min-h-[50px] shrink-0 items-start gap-2 rounded-lg px-2.5 py-1.5 text-left transition-colors 2xl:min-h-[60px] 2xl:py-2 ${hintBoxStyle}`}
      >
        {renderHintIcon()}
        <p className="text-[11px] leading-snug font-semibold xl:text-xs">
          {isMixing ? 'Miksowanie składników...' : dynamicMessage}
        </p>
      </button>

      {/* Center: 2 Upper Input Slots ("Baza", "Składnik") Connected Visually to 1 Lower Output Slot ("Wynik") */}
      <div className="relative my-1 flex min-h-0 flex-1 flex-col items-center justify-center">
        <span
          title="Łączna liczba wykonanych miksów (bonus XP w podsumowaniu)"
          className="font-numeric absolute top-0 right-0 rounded border border-[#6e5028]/70 bg-[#1a110a]/85 px-1.5 py-0.5 text-[10px] font-semibold text-[#cbb48c]"
        >
          Miksy: {mixCount}
        </span>

        <div className="relative z-10 flex w-full max-w-[260px] items-center justify-between px-3 xl:max-w-[300px]">
          <div className="flex flex-col items-center">
            <span className="mb-1 text-[10px] font-bold tracking-wider text-[#e5cba0] uppercase">
              Baza
            </span>
            {renderCraftingSlot(
              'left',
              'Slot wejściowy: Baza',
              <>
                <Anvil className="h-5 w-5 text-[#7a6852] 2xl:h-7 2xl:w-7" />
                <span className="mt-0.5 text-[9px] text-[#7a6852] 2xl:text-[11px]">
                  Baza
                </span>
              </>,
            )}
          </div>

          <div
            className={`mt-4 flex h-7 w-7 items-center justify-center rounded-full border text-xs font-bold shadow transition-all ${
              isMixing
                ? 'border-[#fef08a] bg-[#8f5e11] text-[#fff8d6]'
                : canClickMix
                  ? 'border-[#facc15] bg-[#4a3111] text-[#fde047]'
                  : 'border-[#8f6a2e] bg-[#2a1c11] text-[#e6bd64]'
            }`}
          >
            {isMixing ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            ) : (
              '+'
            )}
          </div>

          <div className="flex flex-col items-center">
            <span className="mb-1 text-[10px] font-bold tracking-wider text-[#e5cba0] uppercase">
              Składnik
            </span>
            {renderCraftingSlot(
              'right',
              'Slot wejściowy: Składnik',
              <>
                <FlaskRound className="h-5 w-5 text-[#7a6852] 2xl:h-7 2xl:w-7" />
                <span className="mt-0.5 text-[9px] text-[#7a6852] 2xl:text-[11px]">
                  Składnik
                </span>
              </>,
            )}
          </div>
        </div>

        <svg
          className={`my-0.5 h-8 w-full max-w-[240px] shrink-0 transition-opacity 2xl:h-12 2xl:max-w-[290px] ${
            isMixing ? 'animate-pulse' : ''
          }`}
          viewBox="0 0 240 44"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M46,2 L46,18 Q46,24 52,24 L188,24 Q194,24 194,18 L194,2"
            stroke="#593d1c"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <line
            x1="120"
            y1="24"
            x2="120"
            y2="41"
            stroke="#593d1c"
            strokeWidth="6"
            strokeLinecap="round"
          />

          <path
            d="M46,2 L46,18 Q46,24 52,24 L188,24 Q194,24 194,18 L194,2"
            stroke={conduitColor}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <line
            x1="120"
            y1="24"
            x2="120"
            y2="39"
            stroke={conduitColor}
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          <circle
            cx="120"
            cy="24"
            r="5"
            fill={conduitColor}
            stroke="#593d1c"
            strokeWidth="2"
          />
          <polygon points="114,35 126,35 120,43" fill={conduitColor} />
        </svg>

        {/* Bottom Output Slot (2x click moves directly to backpack!) */}
        <div className="relative z-10 flex flex-col items-center">
          {renderCraftingSlot(
            'result',
            'Slot wynikowy craftingu (2× klik przenosi do plecaka)',
            <>
              <Sparkles
                className={`h-5 w-5 2xl:h-7 2xl:w-7 ${
                  isMixing ? 'animate-spin text-[#fde047]' : 'text-[#c79e4a]'
                }`}
              />
              <span className="mt-0.5 text-[9px] font-semibold tracking-wide text-[#d4b67c] 2xl:text-[11px]">
                Wynik
              </span>
            </>,
          )}
        </div>
      </div>

      {/* Bottom: MIX Button */}
      <div className="shrink-0">
        <button
          type="button"
          onClick={executeMix}
          disabled={!canClickMix}
          className={`font-fantasy flex h-10 w-full items-center justify-center gap-2 rounded-lg text-sm font-extrabold tracking-[0.18em] uppercase transition-all 2xl:h-12 2xl:text-base ${
            canClickMix
              ? 'brass-button cursor-pointer shadow-[0_0_16px_rgba(234,179,8,0.45)]'
              : isMixing
                ? 'border-2 border-[#fde047] bg-[#784e10] text-[#fff4c2] shadow-[0_0_18px_rgba(250,204,21,0.55)]'
                : 'cursor-not-allowed border-2 border-[#544637] bg-[#2a211a] text-[#7a6b5a] opacity-75'
          }`}
        >
          {isMixing ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin" />
              Miksowanie...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              MIX
            </>
          )}
        </button>
      </div>
    </section>
  );
}
