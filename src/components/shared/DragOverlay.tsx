import { getItemShortStatLabel } from '../../data/items';
import type { ActiveDragState } from '../../context/GameContext';
import { ItemIcon } from './ItemIcon';

interface DragOverlayProps {
  activeDrag: ActiveDragState | null;
}

export function DragOverlay({ activeDrag }: DragOverlayProps) {
  if (!activeDrag) return null;

  const { item, x, y } = activeDrag;

  return (
    <div
      style={{
        left: `${x}px`,
        top: `${y}px`,
        transform: 'translate(-50%, -50%) scale(1.08)',
      }}
      className="pointer-events-none fixed z-50 flex h-16 w-16 items-center justify-center rounded-xl border-2 border-[#f6d379] bg-[#1e150e]/95 p-1.5 shadow-[0_14px_28px_rgba(0,0,0,0.75)]"
    >
      <ItemIcon
        icon={item.icon}
        rarity={item.rarity}
        element={item.element}
        accentColor={item.accentColor}
        className="h-7 w-7"
      />
      <span className="font-numeric absolute right-0.5 bottom-0.5 rounded bg-[#140e0a]/95 px-1 py-[1px] text-[9px] leading-none font-bold text-[#f7e5be]">
        {getItemShortStatLabel(item)}
      </span>
    </div>
  );
}
