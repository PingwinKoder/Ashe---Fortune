import {
  FlaskConical,
  Gem,
  Heart,
  Lock,
  Shield,
  Star,
  Sword,
} from 'lucide-react';
import {
  areSlotsEqual,
  serializeSlotRef,
  useGame,
} from '../../context/GameContext';
import { ELEMENT_META, getItemShortStatLabel } from '../../data/items';
import type { EquipmentSlotKey, ItemInstance, SlotRef } from '../../types/game';
import { ItemIcon } from '../shared/ItemIcon';
import { AsheSprite } from '../sprites/AsheSprite';

export function CharacterPanel() {
  const {
    player,
    equipment,
    computedStats,
    isCombatActive,
    isEquipmentLocked,
    activeDrag,
    selectedSource,
    isSlotValidDropTarget,
    isSlotHoveredDuringDrag,
    handleSlotPointerDown,
    handleSlotDoubleClick,
    showTooltipForElement,
    hideTooltip,
  } = useGame();

  const xpPercent = Math.min(
    100,
    Math.round((player.xp / player.xpToNext) * 100),
  );

  const renderEquipSlot = (
    key: EquipmentSlotKey,
    label: string,
    placeholderIcon: React.ReactNode,
    options?: { isConsumable?: boolean },
  ) => {
    const slotRef: SlotRef = { zone: 'equipment', key };
    const item: ItemInstance | null = equipment[key];
    const isLocked = Boolean(!options?.isConsumable && isEquipmentLocked);
    const isValidTarget = isSlotValidDropTarget(slotRef);
    const isHoverTarget = isSlotHoveredDuringDrag(slotRef) && isValidTarget;
    const isSelected = areSlotsEqual(selectedSource, slotRef);
    const isBeingDragged = activeDrag ? areSlotsEqual(activeDrag.source, slotRef) : false;

    const baseSlotClass = options?.isConsumable
      ? 'rpg-slot-consumable h-12 w-12 2xl:h-15 2xl:w-15'
      : 'rpg-slot h-13 w-13 2xl:h-17 2xl:w-17';

    const stateClass = isHoverTarget
      ? 'slot-drop-hover'
      : isValidTarget
        ? 'slot-drop-valid'
        : isSelected
          ? 'slot-selected-source'
          : isLocked
            ? 'border-[#614d3d] opacity-75 cursor-not-allowed'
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
        className={`${baseSlotClass} ${stateClass} relative flex touch-none items-center justify-center rounded-lg p-1.5 select-none ${
          item && !isLocked ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
      >
        {item ? (
          <div className={`relative h-full w-full ${isBeingDragged ? 'opacity-30' : ''}`}>
            <ItemIcon
              icon={item.icon}
              rarity={item.rarity}
              element={item.element}
              accentColor={item.accentColor}
              className="h-5 w-5 2xl:h-7 2xl:w-7"
            />
            <span className="font-numeric pointer-events-none absolute -right-1 -bottom-1 rounded bg-[#140e0a]/95 px-1 py-[1px] text-[8px] leading-none font-bold text-[#f5dfb0] shadow">
              {getItemShortStatLabel(item)}
            </span>
          </div>
        ) : (
          placeholderIcon
        )}

        {/* Combat lock indicator on all 4 permanent gear slots while fighting */}
        {isLocked && (
          <span
            title="Broń, tarczę i akcesoria można zmieniać dopiero po walce!"
            className="pointer-events-none absolute -top-1.5 -right-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-[#f5b74d] bg-[#4a1b10] text-[#ffd466] shadow"
          >
            <Lock className="h-2.5 w-2.5" />
          </span>
        )}
      </div>
    );
  };

  const weapon = equipment.weapon;
  const shield = equipment.shield;

  return (
    <section
      aria-label="Panel postaci i statystyk"
      className="wood-card flex h-full min-h-0 flex-col justify-between rounded-xl p-2.5 2xl:p-4"
    >
      {/* Top: Ashe Level & Blue XP Bar */}
      <div className="shrink-0">
        <div className="mb-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="font-fantasy text-xs font-bold tracking-wider text-[#f5dfb0] uppercase xl:text-sm">
              {player.name}
            </h2>
            <span className="hidden text-[10px] text-[#baa27c] xl:inline">
              • {player.title}
            </span>
          </div>
          <span className="font-numeric text-[11px] font-semibold text-[#b8dcff] xl:text-xs">
            Poziom {player.level} • {player.xp}/{player.xpToNext} XP
          </span>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full border border-[#5a7599] bg-[#121924] p-[1px] shadow-inner xl:h-3">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2364b8] via-[#3c8ce7] to-[#74b9ff] transition-all"
            style={{ width: `${Math.max(xpPercent, 3)}%` }}
          />
        </div>
      </div>

      {/* Center: Paper-Doll Preview Surrounded by 5 Equipment Slots */}
      <div className="my-1.5 grid min-h-0 flex-1 grid-cols-[66px_1fr_66px] items-center gap-2 2xl:grid-cols-[84px_1fr_84px] 2xl:gap-3.5">
        {/* Left Column: Broń Biała + Akcesorium 1 */}
        <div className="flex h-full flex-col items-center justify-center gap-2 2xl:gap-4">
          <div className="flex flex-col items-center">
            {renderEquipSlot(
              'weapon',
              'Broń Biała',
              <Sword className="h-5 w-5 text-[#7a6953] xl:h-6 xl:w-6" />,
            )}
            <span className="mt-0.5 text-[9px] font-medium tracking-wide text-[#cbb692] xl:text-[10px]">
              Broń Biała
            </span>
          </div>

          <div className="flex flex-col items-center">
            {renderEquipSlot(
              'accessory1',
              'Akcesorium 1',
              <Gem className="h-5 w-5 text-[#6d5f4e] xl:h-6 xl:w-6" />,
            )}
            <span className="mt-0.5 text-[9px] font-medium tracking-wide text-[#cbb692] xl:text-[10px]">
              Akcesorium 1
            </span>
          </div>
        </div>

        {/* Center Column: Paper-Doll + Red Consumable Slot */}
        <div className="flex h-full min-h-0 flex-col items-center justify-between gap-1.5">
          {/* Paper-Doll Window showing equipped Weapon & Shield + elemental glows */}
          <div className="relative flex min-h-0 w-full flex-1 flex-col items-center justify-center overflow-hidden rounded-lg border-2 border-[#7e5e2e] bg-gradient-to-b from-[#2f3d33] via-[#212b24] to-[#161a16] shadow-inner">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(232,199,117,0.16),transparent_65%)]" />

            {/* Equipped Weapon & Shield Live Badges inside Paper-Doll */}
            <div className="pointer-events-none absolute top-1 right-1 left-1 z-20 flex items-start justify-between gap-1">
              {weapon ? (
                <div
                  className={`flex max-w-[49%] items-center gap-1 rounded border border-[#7c6137] bg-[#17110b]/85 px-1.5 py-0.5 text-[9px] font-semibold text-[#f7e7c5] shadow ${
                    (ELEMENT_META[weapon.element] ?? ELEMENT_META.normal).glowClass
                  }`}
                >
                  <div className="h-3.5 w-3.5 shrink-0">
                    <ItemIcon
                      icon={weapon.icon}
                      rarity={weapon.rarity}
                      element={weapon.element}
                      accentColor={weapon.accentColor}
                      className="h-2.5 w-2.5"
                      showElementBadge={false}
                    />
                  </div>
                  <span className="truncate">{weapon.name}</span>
                </div>
              ) : (
                <span />
              )}

              {shield && (
                <div
                  className={`flex max-w-[49%] items-center gap-1 rounded border border-[#7c6137] bg-[#17110b]/85 px-1.5 py-0.5 text-[9px] font-semibold text-[#f7e7c5] shadow ${
                    (ELEMENT_META[shield.element] ?? ELEMENT_META.normal).glowClass
                  }`}
                >
                  <div className="h-3.5 w-3.5 shrink-0">
                    <ItemIcon
                      icon={shield.icon}
                      rarity={shield.rarity}
                      element={shield.element}
                      accentColor={shield.accentColor}
                      className="h-2.5 w-2.5"
                      showElementBadge={false}
                    />
                  </div>
                  <span className="truncate">{shield.name}</span>
                </div>
              )}
            </div>

            <AsheSprite
              weapon={weapon}
              shield={shield}
              pose="paperdoll"
              animState="idle"
              className="relative z-10 mt-3 h-[90%] max-h-34 w-auto drop-shadow-[0_3px_5px_rgba(0,0,0,0.45)] 2xl:max-h-48"
            />

            <span className="absolute right-1.5 bottom-1 rounded bg-[#140e09]/75 px-1.5 py-0.5 text-[8px] font-medium tracking-wider text-[#b7c4ac] uppercase">
              {weapon || shield ? 'Ekwipunek aktywny' : 'Podgląd Ashe'}
            </span>
          </div>

          {/* 5. Czerwony Slot Jednorazowy */}
          <div className="flex shrink-0 items-center gap-2">
            {renderEquipSlot(
              'consumable',
              'Czerwony Slot Jednorazowy',
              <FlaskConical className="h-5 w-5 text-[#e66c6c] xl:h-6 xl:w-6" />,
              { isConsumable: true },
            )}
            <div className="leading-tight">
              <div className="text-[10px] font-bold tracking-wide text-[#ff9999] uppercase">
                Jednorazowy
              </div>
              <div className="text-[9px] text-[#c7a99e]">
                {isCombatActive ? 'Upuść lub kliknij!' : 'Mikstury / Jedzenie'}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Tarcza + Akcesorium 2 */}
        <div className="flex h-full flex-col items-center justify-center gap-2 2xl:gap-4">
          <div className="flex flex-col items-center">
            {renderEquipSlot(
              'shield',
              'Tarcza',
              <Shield className="h-5 w-5 text-[#7a6953] xl:h-6 xl:w-6" />,
            )}
            <span className="mt-0.5 text-[9px] font-medium tracking-wide text-[#cbb692] xl:text-[10px]">
              Tarcza
            </span>
          </div>

          <div className="flex flex-col items-center">
            {renderEquipSlot(
              'accessory2',
              'Akcesorium 2',
              <Gem className="h-5 w-5 text-[#6d5f4e] xl:h-6 xl:w-6" />,
            )}
            <span className="mt-0.5 text-[9px] font-medium tracking-wide text-[#cbb692] xl:text-[10px]">
              Akcesorium 2
            </span>
          </div>
        </div>
      </div>

      {/* Bottom: 4 Live Computed Stats Row (HP, DEF, LCK, ATK) + Active Combat Temp Buffs */}
      <div className="grid shrink-0 grid-cols-4 gap-1.5 border-t border-[#593c23] pt-2 xl:gap-2">
        <div
          title={`Baza: ${player.baseStats.hp} | Ekwipunek: +${computedStats.bonus.hp}${
            computedStats.penalties.hp < 0 ? ` | Kara: ${computedStats.penalties.hp}` : ''
          }`}
          className={`flex flex-col items-center rounded-lg border px-1.5 py-1 shadow-inner ${
            computedStats.penalties.hp < 0
              ? 'border-[#b53737] bg-[#361515]'
              : 'border-[#2d693e] bg-[#16291b]'
          }`}
        >
          <div className="flex items-center gap-1 text-[10px] font-semibold text-[#8bf0a6]">
            <Heart className="h-3.5 w-3.5 fill-[#38c764] text-[#38c764]" />
            <span>HP</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span
              className={`font-numeric text-xs font-bold xl:text-sm ${
                computedStats.penalties.hp < 0 ? 'text-[#ff9c9c]' : 'text-white'
              }`}
            >
              {isCombatActive ? `${computedStats.hp}/${computedStats.maxHp}` : computedStats.maxHp}
            </span>
            {computedStats.penalties.hp < 0 && !isCombatActive && (
              <span className="font-numeric text-[9px] font-bold text-[#ff6b6b]">
                ({computedStats.penalties.hp})
              </span>
            )}
          </div>
        </div>

        <div
          title={`Baza: ${player.baseStats.def} | Ekwipunek: +${computedStats.bonus.def}${
            computedStats.tempBuffs.def > 0 ? ` | Buff: +${computedStats.tempBuffs.def}` : ''
          }${computedStats.penalties.def < 0 ? ` | Kara: ${computedStats.penalties.def}` : ''}`}
          className={`flex flex-col items-center rounded-lg border px-1.5 py-1 shadow-inner ${
            computedStats.penalties.def < 0
              ? 'border-[#b53737] bg-[#361515]'
              : computedStats.tempBuffs.def > 0
                ? 'border-[#4ade80] bg-[#142c36]'
                : 'border-[#2b568a] bg-[#142336]'
          }`}
        >
          <div className="flex items-center gap-1 text-[10px] font-semibold text-[#94c8ff]">
            <Shield className="h-3.5 w-3.5 text-[#4da3ff]" />
            <span>DEF</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span
              className={`font-numeric text-xs font-bold xl:text-sm ${
                computedStats.def < 0 ? 'text-[#ff9c9c]' : 'text-white'
              }`}
            >
              {computedStats.def}
            </span>
            {computedStats.tempBuffs.def > 0 && (
              <span className="font-numeric text-[10px] font-extrabold text-[#4ade80]">
                +{computedStats.tempBuffs.def}
              </span>
            )}
            {computedStats.penalties.def < 0 && (
              <span className="font-numeric text-[9px] font-bold text-[#ff6b6b]">
                ({computedStats.penalties.def})
              </span>
            )}
          </div>
        </div>

        <div
          title={`Baza: ${player.baseStats.lck} | Ekwipunek: +${computedStats.bonus.lck}${
            computedStats.tempBuffs.lck > 0 ? ` | Buff: +${computedStats.tempBuffs.lck}` : ''
          }`}
          className={`flex flex-col items-center rounded-lg border px-1.5 py-1 shadow-inner ${
            computedStats.tempBuffs.lck > 0
              ? 'border-[#facc15] bg-[#382b0e]'
              : 'border-[#826320] bg-[#2e2310]'
          }`}
        >
          <div className="flex items-center gap-1 text-[10px] font-semibold text-[#ffe082]">
            <Star className="h-3.5 w-3.5 fill-[#f2b830] text-[#f2b830]" />
            <span>LCK</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-numeric text-xs font-bold text-white xl:text-sm">
              {computedStats.lck}
            </span>
            {computedStats.tempBuffs.lck > 0 && (
              <span className="font-numeric text-[10px] font-extrabold text-[#fde047]">
                +{computedStats.tempBuffs.lck}
              </span>
            )}
          </div>
        </div>

        <div
          title={`Baza: ${player.baseStats.atk} | Ekwipunek: +${computedStats.bonus.atk}${
            computedStats.tempBuffs.atk > 0 ? ` | Buff: +${computedStats.tempBuffs.atk}` : ''
          }`}
          className={`flex flex-col items-center rounded-lg border px-1.5 py-1 shadow-inner ${
            computedStats.tempBuffs.atk > 0
              ? 'border-[#4ade80] bg-[#361c15]'
              : 'border-[#8a2e2e] bg-[#301515]'
          }`}
        >
          <div className="flex items-center gap-1 text-[10px] font-semibold text-[#ff9c9c]">
            <Sword className="h-3.5 w-3.5 text-[#ef4444]" />
            <span>ATK</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-numeric text-xs font-bold text-white xl:text-sm">
              {computedStats.atk}
            </span>
            {computedStats.tempBuffs.atk > 0 && (
              <span className="font-numeric text-[10px] font-extrabold text-[#4ade80]">
                +{computedStats.tempBuffs.atk}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
