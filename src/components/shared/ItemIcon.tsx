import {
  Apple,
  Award,
  Bone,
  BookOpen,
  Cherry,
  Clover,
  Crown,
  Droplets,
  Flame,
  FlaskConical,
  FlaskRound,
  Gem,
  IceCreamCone,
  Medal,
  Moon,
  ScrollText,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Skull,
  Snowflake,
  Sparkles,
  Sword,
  Swords,
  TestTube2,
  UtensilsCrossed,
  Zap,
} from 'lucide-react';
import type { ElementType, ItemIconKey, ItemRarity } from '../../types/game';

interface ItemIconProps {
  icon: ItemIconKey;
  rarity: ItemRarity;
  element?: ElementType;
  accentColor?: string;
  className?: string;
  showElementBadge?: boolean;
}

const RARITY_STYLES: Record<ItemRarity, { ring: string; bg: string }> = {
  common: {
    ring: 'border-[#8f7c62]',
    bg: 'from-[#3d342b] to-[#211c17]',
  },
  uncommon: {
    ring: 'border-[#4da365]',
    bg: 'from-[#1d3926] to-[#112116]',
  },
  rare: {
    ring: 'border-[#5a94e0]',
    bg: 'from-[#1a2e4a] to-[#0f1b2c]',
  },
  epic: {
    ring: 'border-[#c076f0]',
    bg: 'from-[#361e4a] to-[#1c0f28]',
  },
  legendary: {
    ring: 'border-[#f5c451]',
    bg: 'from-[#4d3712] to-[#261a07]',
  },
};

export function ItemIcon({
  icon,
  rarity,
  element = 'normal',
  accentColor = '#f5e7c9',
  className = 'h-6 w-6',
  showElementBadge = true,
}: ItemIconProps) {
  const style = RARITY_STYLES[rarity] ?? RARITY_STYLES.common;

  const elementRingClass =
    element === 'silver'
      ? 'element-glow-silver'
      : element === 'sunfire'
        ? 'element-glow-sunfire'
        : style.ring;

  const glyphStyle = { color: accentColor };

  const renderGlyph = () => {
    switch (icon) {
      case 'dagger':
        return <Sword className={`${className} -rotate-45 drop-shadow`} style={glyphStyle} />;
      case 'sword':
        return <Sword className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'shadow_blade':
        return <Swords className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'scimitar':
        return <Sword className={`${className} rotate-12 drop-shadow`} style={glyphStyle} />;
      case 'ice_blade':
        return <Snowflake className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'runic_sword':
        return <Crown className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'buckler':
        return <Shield className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'steel_shield':
        return <ShieldCheck className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'skull_shield':
        return <ShieldAlert className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'potion':
        return <FlaskConical className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'elixir':
        return <FlaskRound className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'essence':
        return <Sparkles className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'medallion':
        return <Medal className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'bracelet':
        return <Gem className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'amulet':
        return <Award className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'totem':
        return <Skull className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'mark':
        return <Zap className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'seal':
        return <Crown className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'rune':
        return <Sparkles className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'scroll':
        return <ScrollText className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'book':
        return <BookOpen className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'crown_jewel':
        return <Crown className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'clover':
        return <Clover className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'silver':
        return <Moon className={`${className} fill-[#bae6fd]/30 drop-shadow`} style={glyphStyle} />;
      case 'sunfire':
        return <Flame className={`${className} fill-[#fdba74]/35 drop-shadow`} style={glyphStyle} />;
      case 'bone':
        return <Bone className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'vial':
        return <TestTube2 className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'poison':
        return <Skull className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'water':
        return <Droplets className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'apple':
        return <Apple className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'rotten_apple':
        return <Apple className={`${className} opacity-75 drop-shadow`} style={glyphStyle} />;
      case 'pie':
        return <UtensilsCrossed className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'berry':
        return <Cherry className={`${className} drop-shadow`} style={glyphStyle} />;
      case 'sorbet':
        return <IceCreamCone className={`${className} drop-shadow`} style={glyphStyle} />;
    }
  };

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center rounded-md border bg-gradient-to-b ${style.bg} ${elementRingClass} shadow-inner`}
    >
      {renderGlyph()}

      {/* Elemental corner indicator pip */}
      {showElementBadge && element === 'silver' && (
        <span
          title="Księżycowe Srebro"
          className="pointer-events-none absolute -top-1 -left-1 flex h-4 w-4 items-center justify-center rounded-full border border-[#bae6fd] bg-[#0c2d48] text-[#e0f2fe] shadow-[0_0_6px_rgba(125,211,252,0.85)]"
        >
          <Moon className="h-2.5 w-2.5 fill-current" />
        </span>
      )}
      {showElementBadge && element === 'sunfire' && (
        <span
          title="Słoneczny Ogień"
          className="pointer-events-none absolute -top-1 -left-1 flex h-4 w-4 items-center justify-center rounded-full border border-[#fed7aa] bg-[#592108] text-[#ffedd5] shadow-[0_0_6px_rgba(251,146,60,0.9)]"
        >
          <Flame className="h-2.5 w-2.5 fill-current" />
        </span>
      )}
    </div>
  );
}
