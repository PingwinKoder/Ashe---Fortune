import { AlertTriangle, Flame, Moon, Sparkles } from 'lucide-react';
import { CATEGORY_LABELS, ELEMENT_META, STAT_META } from '../../data/items';
import type { ItemInstance, StatKey } from '../../types/game';
import { ItemIcon } from './ItemIcon';

export interface TooltipAnchor {
  item: ItemInstance;
  rect: { left: number; top: number; width: number; height: number };
}

interface ItemTooltipProps {
  anchor: TooltipAnchor | null;
}

const STAT_ORDER: StatKey[] = ['atk', 'def', 'hp', 'lck'];

export function ItemTooltip({ anchor }: ItemTooltipProps) {
  if (!anchor) return null;

  const { item, rect } = anchor;
  const tooltipWidth = 276;
  const margin = 12;

  // Smart horizontal placement inside viewport
  const viewportW = typeof window !== 'undefined' ? window.innerWidth : 1366;
  const centerX = rect.left + rect.width / 2;
  const left = Math.max(
    margin,
    Math.min(viewportW - tooltipWidth - margin, centerX - tooltipWidth / 2),
  );

  // Place above slot by default; if too close to top, place below
  const showBelow = rect.top < 210;
  const top = showBelow ? rect.top + rect.height + 10 : rect.top - 10;

  const statEntries = STAT_ORDER.filter(
    (key) => typeof item.stats[key] === 'number' || typeof item.maxCaps[key] === 'number',
  );
  const penaltyEntries = item.penalty
    ? STAT_ORDER.filter(
        (key) => typeof item.penalty?.[key] === 'number' && item.penalty[key] !== 0,
      )
    : [];

  const isWeaponOrShield = item.category === 'weapon' || item.category === 'shield';

  return (
    <div
      role="tooltip"
      style={{
        left: `${left}px`,
        top: `${top}px`,
        width: `${tooltipWidth}px`,
        transform: showBelow ? 'translateY(0)' : 'translateY(-100%)',
      }}
      className="pointer-events-none fixed z-50 rounded-xl border-2 border-[#b58a44] bg-gradient-to-b from-[#2c1f15] via-[#21160e] to-[#170f09] p-3 text-[#f6ead0] shadow-[0_12px_28px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(247,219,148,0.3)]"
    >
      {/* Header: Icon + Name + Category */}
      <div className="flex items-start gap-2.5 border-b border-[#6e5028]/70 pb-2">
        <div className="h-10 w-10 shrink-0">
          <ItemIcon
            icon={item.icon}
            rarity={item.rarity}
            element={item.element}
            accentColor={item.accentColor}
            className="h-5 w-5"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-fantasy text-xs leading-snug font-bold text-[#fae8c0]">
            {item.name}
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
            <span className="rounded bg-[#3b2919] px-1.5 py-0.5 text-[10px] font-medium text-[#d8c19a]">
              {CATEGORY_LABELS[item.category]}
            </span>
            {item.element !== 'normal' && (
              <span
                className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${ELEMENT_META[item.element].badgeClass}`}
              >
                {item.element === 'silver' ? (
                  <Moon className="h-2.5 w-2.5 fill-current" />
                ) : (
                  <Flame className="h-2.5 w-2.5 fill-current" />
                )}
                {ELEMENT_META[item.element].label}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Stats in aktualna/maks. format */}
      {statEntries.length > 0 && (
        <div className="mt-2 space-y-1 rounded-lg border border-[#523a21] bg-[#160e09]/85 px-2.5 py-1.5">
          {statEntries.map((key) => {
            const current = item.stats[key] ?? 0;
            const cap = item.maxCaps[key] ?? current;
            const meta = STAT_META[key];
            return (
              <div
                key={key}
                className="flex items-center justify-between text-xs"
              >
                <span className="font-semibold text-[#cbb48d]">{meta.label}:</span>
                <span className={`font-numeric font-bold ${meta.textClass}`}>
                  {current}/{cap}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Penalty warning in red */}
      {penaltyEntries.length > 0 && (
        <div className="mt-2 space-y-0.5 rounded-lg border border-[#992b2b] bg-[#361111]/90 px-2.5 py-1.5 text-[11px] font-semibold text-[#ff9b9b]">
          {penaltyEntries.map((key) => {
            const val = item.penalty![key]!;
            const isRemovableWeaponPenalty = item.category === 'weapon';
            return (
              <div key={key} className="flex items-start gap-1.5">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff6b6b]" />
                <span className="font-numeric leading-snug">
                  Kara: {val} {STAT_META[key].label}
                  {isRemovableWeaponPenalty ? ' — zniknie po zmieszaniu' : ''}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Enchantability note for weapons & shields */}
      {isWeaponOrShield && (
        <div className="mt-1.5 flex items-center gap-1 text-[10px] text-[#c7b089]">
          <Sparkles className="h-3 w-3 text-[#e0b85c]" />
          <span>
            {item.canEnchant
              ? 'Można zakląć żywiołem (Srebro / Ogień)'
              : 'Nie można zakląć żywiołem'}
          </span>
        </div>
      )}

      {/* Parchment-tinted description footer */}
      <p className="mt-2 rounded-md border border-[#73562d]/60 bg-[#e9d7b0]/95 px-2 py-1.5 text-[11px] leading-snug text-[#2b1c0e]">
        {item.description}
      </p>
    </div>
  );
}
