import { Backpack, BookOpen, Trash2 } from 'lucide-react';
import {
  areSlotsEqual,
  serializeSlotRef,
  useGame,
} from '../../context/GameContext';
import { getItemShortStatLabel } from '../../data/items';
import type { SlotRef } from '../../types/game';
import { ItemIcon } from '../shared/ItemIcon';

export function InventoryPanel() {
  const {
    inventory,
    activeDrag,
    selectedSource,
    activeSourceSlot,
    isSlotValidDropTarget,
    isSlotHoveredDuringDrag,
    handleSlotPointerDown,
    handleSlotDoubleClick,
    showTooltipForElement,
    hideTooltip,
    setRecipeBookOpen,
    discoveredRecipes,
    isEquipmentLocked,
  } = useGame();

  const filledCount = inventory.filter(Boolean).length;
  const trashRef: SlotRef = { zone: 'trash' };
  const isHoldingItem = Boolean(activeSourceSlot);
  const isTrashHovered = isSlotHoveredDuringDrag(trashRef) && isHoldingItem;

  return (
    <section
      aria-label="Plecak i Księga Przepisów"
      className="wood-card relative flex h-full min-h-0 flex-col justify-between rounded-xl p-2.5 2xl:p-4"
    >
      {/* Top Bar: Księga Przepisów (Left) + Plecak Count + Kosz (Right) */}
      <div className="flex shrink-0 items-center justify-between gap-2 pb-1.5">
        <button
          type="button"
          onClick={() => setRecipeBookOpen(true)}
          className="iron-button flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-[11px] font-bold tracking-wide text-[#f6e5c0] xl:h-10 xl:px-3 xl:text-xs"
        >
          <BookOpen className="h-4 w-4 text-[#e8be62]" />
          <span>Księga Przepisów</span>
          <span className="font-numeric rounded bg-[#1b120b]/85 px-1.5 py-0.5 text-[10px] text-[#f2cb6e]">
            {discoveredRecipes.size}/12
          </span>
        </button>

        <div className="hidden items-center gap-1 text-[11px] text-[#cbb692] sm:flex">
          <Backpack className="h-3.5 w-3.5 text-[#c79c49]" />
          <span className="font-fantasy font-bold tracking-wide uppercase">
            Plecak
          </span>
          <span className="font-numeric text-[#e8d5b0]">({filledCount}/12)</span>
        </div>

        {/* Trash Drop Slot (lights up red when hovered with an item) */}
        <div
          data-drop-zone={serializeSlotRef(trashRef)}
          onPointerDown={(e) => handleSlotPointerDown(e, trashRef)}
          title="Przeciągnij tutaj przedmiot lub kliknij, aby go usunąć"
          className={`flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border-2 border-dashed px-2.5 text-[11px] font-semibold shadow-inner transition-all select-none xl:h-10 xl:px-3 ${
            isTrashHovered
              ? 'scale-105 border-[#ff4d4d] bg-[#6b1414] text-white shadow-[0_0_18px_rgba(239,68,68,0.85)]'
              : isHoldingItem
                ? 'border-[#ef4444] bg-[#451313] text-[#ffb8b8] shadow-[0_0_10px_rgba(239,68,68,0.45)]'
                : 'border-[#8a4a3f] bg-[#241210]/90 text-[#e69e92] hover:border-[#d65c4b] hover:text-[#ffc4ba]'
          }`}
        >
          <Trash2 className={`h-4 w-4 ${isTrashHovered ? 'scale-110' : ''}`} />
          <span>Kosz</span>
        </div>
      </div>

      {/* Main 4x3 Backpack Grid (12 square slots) */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center py-0.5">
        <div className="grid aspect-[4/3] h-full max-h-full max-w-full grid-cols-4 grid-rows-3 gap-2 xl:gap-2.5">
          {inventory.slice(0, 12).map((item, idx) => {
            const slotRef: SlotRef = { zone: 'inventory', index: idx };
            const isValidTarget = isSlotValidDropTarget(slotRef);
            const isHoverTarget = isSlotHoveredDuringDrag(slotRef) && isValidTarget;
            const isSelected = areSlotsEqual(selectedSource, slotRef);
            const isBeingDragged = activeDrag
              ? areSlotsEqual(activeDrag.source, slotRef)
              : false;

            const stateClass = isHoverTarget
              ? 'slot-drop-hover'
              : isValidTarget
                ? 'slot-drop-valid'
                : isSelected
                  ? 'slot-selected-source'
                  : '';

            return (
              <div
                key={`inv-slot-${idx}`}
                data-drop-zone={serializeSlotRef(slotRef)}
                onPointerDown={(e) => handleSlotPointerDown(e, slotRef)}
                onDoubleClick={() => handleSlotDoubleClick(slotRef)}
                onPointerEnter={(e) => {
                  if (item && e.pointerType === 'mouse') {
                    showTooltipForElement(item, e.currentTarget);
                  }
                }}
                onPointerLeave={hideTooltip}
                className={`rpg-slot ${stateClass} group relative flex aspect-square touch-none items-center justify-center rounded-lg p-1.5 select-none ${
                  item ? 'cursor-grab active:cursor-grabbing' : ''
                }`}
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
                      className="h-6 w-6 xl:h-7 xl:w-7 2xl:h-8 2xl:w-8"
                    />
                    <span className="font-numeric pointer-events-none absolute -right-0.5 -bottom-0.5 rounded bg-[#140e0a]/92 px-1 py-[1px] text-[9px] leading-none font-bold text-[#f5dfb0] shadow">
                      {getItemShortStatLabel(item)}
                    </span>
                  </div>
                ) : (
                  <span className="font-numeric text-[10px] font-medium text-[#4d4136]/55">
                    {idx + 1}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Helper Strip */}
      <div className="mt-1.5 flex h-7 shrink-0 items-center justify-between rounded-md border border-[#593c23] bg-[#1a110b]/90 px-2.5 text-[11px]">
        {activeDrag ? (
          <span className="truncate font-semibold text-[#8df0a8]">
            Przenosisz: {activeDrag.item.name} — upuść na zielony slot lub Kosz
          </span>
        ) : selectedSource ? (
          <span className="truncate font-semibold text-[#fde08d]">
            Wybrano przedmiot — kliknij zielony slot docelowy lub Kosz
          </span>
        ) : (
          <span className="truncate text-[#9e896c]">
            {isEquipmentLocked
              ? 'Walka trwa: 2× klik na miksturę/jedzenie natychmiast ją używa • Spacja: Pauza'
              : 'Przeciągnij lub 2× kliknij broń/tarczę/akcesorium, aby założyć'}
          </span>
        )}
      </div>
    </section>
  );
}
