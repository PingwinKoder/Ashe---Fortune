import { useId } from 'react';
import type { ElementType, ItemInstance } from '../../types/game';

interface EquippedGearOverlayProps {
  weapon: ItemInstance | null;
  shield: ItemInstance | null;
  layer: 'weapon' | 'shield';
  pose?: 'combat' | 'paperdoll' | 'victory';
}

function getElementFilterId(idPrefix: string, element: ElementType): string | undefined {
  if (element === 'silver') return `url(#${idPrefix}-glow-silver)`;
  if (element === 'sunfire') return `url(#${idPrefix}-glow-sunfire)`;
  return undefined;
}

function ElementalAuraSparks({
  element,
  mode,
}: {
  element: ElementType;
  mode: 'weapon' | 'shield';
}) {
  if (element === 'normal') return null;

  if (element === 'silver') {
    if (mode === 'weapon') {
      return (
        <g className="pointer-events-none">
          {/* Cool silver-blue moonlight arc & crisp star-sparks along blade */}
          <path
            d="M170,104 C183,88 198,68 214,47"
            fill="none"
            stroke="#bae6fd"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
          <path
            d="M185,68 L187,61 L189,68 L196,70 L189,72 L187,79 L185,72 L178,70 Z"
            fill="#e0f2fe"
          />
          <path
            d="M206,46 L207.8,40 L209.6,46 L215.6,47.8 L209.6,49.6 L207.8,55.6 L206,49.6 L200,47.8 Z"
            fill="#7dd3fc"
          />
          <path
            d="M177,94 L178.3,90 L179.6,94 L183.6,95.3 L179.6,96.6 L178.3,100.6 L177,96.6 L173,95.3 Z"
            fill="#f0f9ff"
          />
          <path
            d="M202,75 C206,71 210,72 208,77 C205,76 203,76 202,75 Z"
            fill="#bae6fd"
            fillOpacity="0.88"
          />
        </g>
      );
    }
    return (
      <g className="pointer-events-none">
        {/* Lunar silver halo gleams around shield */}
        <path
          d="M66,112 L67.8,106 L69.6,112 L75.6,113.8 L69.6,115.6 L67.8,121.6 L66,115.6 L60,113.8 Z"
          fill="#e0f2fe"
        />
        <path
          d="M107,156 L108.5,151 L110,156 L115,157.5 L110,159 L108.5,164 L107,159 L102,157.5 Z"
          fill="#7dd3fc"
        />
        <path
          d="M71,164 C75,159 80,160 78,166 C74,165 72,165 71,164 Z"
          fill="#bae6fd"
          fillOpacity="0.88"
        />
      </g>
    );
  }

  // Sunfire: licking golden-orange flames & embers
  if (mode === 'weapon') {
    return (
      <g className="pointer-events-none">
        <path
          d="M171,105 C177,91 174,84 183,77 C181,87 189,81 196,67 C194,76 203,68 212,51 C217,61 213,74 202,84 C206,79 200,88 190,95 C195,91 185,101 175,108 Z"
          fill="#fb923c"
          fillOpacity="0.52"
        />
        <path
          d="M180,95 C186,84 197,71 210,55 C210,66 200,79 188,90 Z"
          fill="#fde047"
          fillOpacity="0.62"
        />
        <path
          d="M185,59 C187,52 193,50 192,58 C189,61 185,61 185,59 Z"
          fill="#fef08a"
        />
        <path
          d="M209,68 C212,62 217,61 216,68 C213,71 209,70 209,68 Z"
          fill="#fb923c"
        />
        <path
          d="M198,42 C200,36 205,36 204,43 C201,45 198,44 198,42 Z"
          fill="#fde047"
        />
      </g>
    );
  }

  return (
    <g className="pointer-events-none">
      <path
        d="M62,126 C59,114 66,105 72,102 C69,111 75,113 74,122 Z"
        fill="#fb923c"
        fillOpacity="0.7"
      />
      <path
        d="M108,127 C115,115 113,106 105,103 C107,112 102,115 103,124 Z"
        fill="#f97316"
        fillOpacity="0.7"
      />
      <path
        d="M84,167 C82,174 87,179 92,173 C93,169 89,166 84,167 Z"
        fill="#fde047"
        fillOpacity="0.82"
      />
      <path
        d="M61,150 C63,144 68,144 67,151 C64,153 61,152 61,150 Z"
        fill="#fef08a"
      />
    </g>
  );
}

/**
 * Coordinates match AsheSprite's 240x280 viewBox:
 * - Weapon hand grip center (combat/paperdoll): ~(162, 118)
 * - Weapon hand grip center (victory raised):   ~(170, 82)
 * - Shield forearm center:                      ~(86, 138)
 */
export function EquippedGearOverlay({
  weapon,
  shield,
  layer,
  pose = 'combat',
}: EquippedGearOverlayProps) {
  const rawUid = useId();
  const uid = `gear-${rawUid}`;

  if (layer === 'weapon') {
    if (!weapon) return null;
    const elem = weapon.element ?? 'normal';
    const filterUrl = getElementFilterId(uid, elem);

    // Victory raises the weapon hand proudly while keeping even the Runic King Sword tip inside viewBox!
    // Victory hand sits around (170, 71), grip center is at (162, 118) -> shift (+8, -47) so hand grips the hilt below the guard!
    const transform =
      pose === 'victory'
        ? 'translate(10, -47) rotate(-14 162 118)'
        : 'translate(0, 0)';

    const renderBlade = () => {
      switch (weapon.templateId) {
        case 'dagger_hunter':
          return (
            <g>
              {/* Leather-wrapped agile grip */}
              <path
                d="M153,126 C157,121 162,115 167,110 L172,115 C167,120 162,126 158,131 Z"
                fill="#5c361d"
                stroke="#1b1113"
                strokeWidth="2"
              />
              {/* Grip leather cord wraps */}
              <path
                d="M157,121 L162,126 M161,116 L166,121"
                stroke="#361e0f"
                strokeWidth="1.4"
              />
              {/* Leaf-shaped brass pommel */}
              <path
                d="M150,130 C151,126 155,125 158,128 C160,131 158,135 154,135 C151,135 149,132 150,130 Z"
                fill={`url(#${uid}-brass)`}
                stroke="#1b1113"
                strokeWidth="1.8"
              />
              {/* Swept compact hunter crossguard */}
              <path
                d="M162,104 C168,106 175,112 178,119 C174,120 170,118 166,113 C163,110 161,107 162,104 Z"
                fill={`url(#${uid}-steel)`}
                stroke="#1b1113"
                strokeWidth="2"
              />
              {/* Razor curved hunting dagger blade */}
              <path
                d="M169,109 C178,98 190,84 205,72 C200,86 189,102 175,115 Z"
                fill={`url(#${uid}-steel)`}
                stroke="#1b1113"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Beveled metallic ridge & sheen */}
              <path
                d="M174,108 C182,98 190,89 200,79"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.6"
                strokeOpacity="0.78"
                strokeLinecap="round"
              />
            </g>
          );

        case 'steel_sword':
          return (
            <g>
              {/* Leather sword grip */}
              <path
                d="M150,130 C154,124 161,116 167,110 L172,115 C166,121 160,129 155,135 Z"
                fill="#4a2b18"
                stroke="#1b1113"
                strokeWidth="2"
              />
              <path
                d="M155,125 L160,130 M160,119 L165,124"
                stroke="#29160b"
                strokeWidth="1.4"
              />
              {/* Faceted steel wheel pommel */}
              <path
                d="M145,134 C147,129 153,128 156,132 C158,136 153,140 149,139 C146,138 144,136 145,134 Z"
                fill={`url(#${uid}-steel)`}
                stroke="#1b1113"
                strokeWidth="2"
              />
              {/* Classic sculpted crossguard with flared quillons */}
              <path
                d="M156,97 C163,102 175,113 184,122 C180,126 175,123 168,116 C161,109 155,103 154,100 Z"
                fill={`url(#${uid}-steel)`}
                stroke="#1b1113"
                strokeWidth="2"
              />
              {/* Double-edged tapered broadsword blade */}
              <path
                d="M167,108 L212,54 L222,46 L216,58 L175,115 Z"
                fill={`url(#${uid}-steel)`}
                stroke="#1b1113"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              {/* Shadowed half-blade bevel */}
              <path
                d="M172,111 L219,50 L216,58 L175,115 Z"
                fill="#64748b"
                fillOpacity="0.45"
              />
              {/* Central blood-groove fuller + specular edge */}
              <path
                d="M172,109 L213,57"
                fill="none"
                stroke="#475569"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M170,106 L214,53"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.4"
                strokeOpacity="0.82"
                strokeLinecap="round"
              />
            </g>
          );

        case 'shadow_blade':
          return (
            <g>
              {/* Diamond-wrapped dark katana tsuka */}
              <path
                d="M148,133 L167,110 L172,115 L153,138 Z"
                fill="#1d142e"
                stroke="#10081c"
                strokeWidth="2"
              />
              <path
                d="M154,126 L159,131 M159,120 L164,125"
                stroke="#7e22ce"
                strokeWidth="1.4"
              />
              {/* Violet-edged crescent tsuba */}
              <path
                d="M159,101 C166,104 176,112 179,119 C176,121 170,118 166,114 C161,109 157,104 159,101 Z"
                fill="#3b1d5e"
                stroke="#c084fc"
                strokeWidth="1.6"
              />
              {/* Sleek curved obsidian saber / katana blade */}
              <path
                d="M168,109 C185,89 203,66 225,38 C221,54 202,84 174,115 Z"
                fill={`url(#${uid}-shadow)`}
                stroke="#11071f"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Glowing violet hamon temper edge */}
              <path
                d="M173,111 C191,90 209,65 222,44"
                fill="none"
                stroke="#e9d5ff"
                strokeWidth="2"
                strokeOpacity="0.92"
                strokeLinecap="round"
              />
            </g>
          );

        case 'north_scimitar':
          return (
            <g>
              {/* Carved grip & flared northern pommel */}
              <path
                d="M150,131 C155,124 162,117 168,110 L173,115 C167,122 160,129 155,136 Z"
                fill="#59321b"
                stroke="#1b1113"
                strokeWidth="2"
              />
              {/* Sweeping golden brass knuckle bow */}
              <path
                d="M157,99 C166,104 178,113 182,121 C175,127 163,131 155,133"
                fill="none"
                stroke={`url(#${uid}-brass)`}
                strokeWidth="3.6"
                strokeLinecap="round"
              />
              {/* Broad curved heavy northern scimitar with hooked clip point */}
              <path
                d="M167,108 C180,92 195,69 213,43 C222,46 229,53 226,64 C218,81 199,101 175,116 Z"
                fill={`url(#${uid}-steel)`}
                stroke="#1b1113"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* Decorative brass spine inlay */}
              <path
                d="M171,106 C183,91 197,71 212,48"
                fill="none"
                stroke="#ca8a04"
                strokeWidth="2"
                strokeOpacity="0.7"
              />
              {/* Razor polished curved edge */}
              <path
                d="M176,113 C197,97 215,78 223,60"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeOpacity="0.88"
                strokeLinecap="round"
              />
            </g>
          );

        case 'true_ice_blade':
          return (
            <g>
              {/* Frost-leather hilt */}
              <path
                d="M149,132 L167,110 L173,115 L155,136 Z"
                fill="#173357"
                stroke="#0a192f"
                strokeWidth="2"
              />
              {/* Jagged glacial ice crystal crossguard */}
              <path
                d="M153,95 L168,106 L176,114 L188,126 L173,120 L164,113 L152,106 Z"
                fill="#7dd3fc"
                stroke="#0c3457"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              {/* Translucent faceted True Ice blade */}
              <path
                d="M167,107 L190,77 L197,75 L211,52 L227,36 L221,58 L210,71 L207,78 L176,116 Z"
                fill={`url(#${uid}-ice)`}
                fillOpacity="0.93"
                stroke="#0c4a6e"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Crystalline inner refraction facets */}
              <path
                d="M173,108 L197,76 L223,43 M186,95 L208,68 M180,90 L195,88"
                fill="none"
                stroke="#f0f9ff"
                strokeWidth="1.8"
                strokeOpacity="0.88"
                strokeLinecap="round"
              />
            </g>
          );

        case 'runic_king_sword':
          return (
            <g>
              {/* Royal crimson-wrapped long two-handed grip */}
              <path
                d="M144,137 L166,110 L172,115 L150,142 Z"
                fill="#4c131b"
                stroke="#1a070b"
                strokeWidth="2"
              />
              {/* Crowned diamond gold pommel */}
              <path
                d="M139,140 L145,134 L152,141 L146,147 Z"
                fill={`url(#${uid}-gold)`}
                stroke="#451a03"
                strokeWidth="1.8"
              />
              {/* Ornate winged golden royal crossguard with central sapphire gem */}
              <path
                d="M150,91 C160,96 168,104 174,110 C180,116 188,122 194,127 C185,129 177,124 169,116 C161,109 152,101 150,91 Z"
                fill={`url(#${uid}-gold)`}
                stroke="#451a03"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M167,108 L171,106 L173,110 L169,112 Z"
                fill="#38bdf8"
                stroke="#0c4a6e"
                strokeWidth="1"
              />
              {/* Monumental royal runic greatsword (pointed tip comfortably inside viewBox) */}
              <path
                d="M165,105 L211,48 L226,38 L220,55 L177,116 Z"
                fill={`url(#${uid}-runic)`}
                stroke="#261406"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* Glowing etched golden runes down central channel */}
              <path
                d="M174,106 L216,50"
                fill="none"
                stroke="#fde047"
                strokeWidth="2.5"
                strokeDasharray="4.5 3.5"
                strokeLinecap="round"
              />
              <path
                d="M169,104 L212,51"
                fill="none"
                stroke="#fef9c3"
                strokeWidth="1.3"
                strokeOpacity="0.82"
              />
            </g>
          );

        default:
          return null;
      }
    };

    return (
      <g transform={transform}>
        <defs>
          <linearGradient id={`${uid}-steel`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="50%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id={`${uid}-brass`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#ca8a04" />
            <stop offset="100%" stopColor="#713f12" />
          </linearGradient>
          <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>
          <linearGradient id={`${uid}-shadow`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#581c87" />
            <stop offset="50%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#090617" />
          </linearGradient>
          <linearGradient id={`${uid}-ice`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f0f9ff" />
            <stop offset="45%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>
          <linearGradient id={`${uid}-runic`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef3c7" />
            <stop offset="35%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <filter id={`${uid}-glow-silver`} x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#7dd3fc" floodOpacity="0.95" />
          </filter>
          <filter id={`${uid}-glow-sunfire`} x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#fb923c" floodOpacity="0.95" />
          </filter>
        </defs>

        <g filter={filterUrl}>{renderBlade()}</g>
        <ElementalAuraSparks element={elem} mode="weapon" />
      </g>
    );
  }

  // SHIELD LAYER (anchored on Ashe's front/left forearm around x=86, y=138)
  if (!shield) return null;
  const elem = shield.element ?? 'normal';
  const filterUrl = getElementFilterId(uid, elem);

  const shieldTransform =
    pose === 'victory'
      ? 'translate(-12, 6) rotate(9 86 138)'
      : pose === 'paperdoll'
        ? 'translate(-4, 2)'
        : 'translate(0, 0)';

  const renderShield = () => {
    switch (shield.templateId) {
      case 'wooden_buckler':
        return (
          <g>
            {/* Round iron-banded oak buckler in 3/4 oval perspective */}
            <path
              d="M86,113 C102,113 111,125 111,139 C111,153 102,165 86,165 C70,165 61,153 61,139 C61,125 70,113 86,113 Z"
              fill={`url(#${uid}-oak)`}
              stroke="#475569"
              strokeWidth="4.2"
            />
            <path
              d="M86,113 C102,113 111,125 111,139 C111,153 102,165 86,165 C70,165 61,153 61,139 C61,125 70,113 86,113 Z"
              fill="none"
              stroke="#1b1113"
              strokeWidth="1.8"
            />
            {/* Oak plank grain lines */}
            <path
              d="M76,116 L76,162 M96,116 L96,162"
              stroke="#4a2b13"
              strokeWidth="1.5"
              strokeOpacity="0.72"
            />
            {/* Rim steel rivets */}
            <path
              d="M86,117 L86.5,117 M106,139 L106.5,139 M86,161 L86.5,161 M66,139 L66.5,139"
              stroke="#cbd5e1"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {/* Central hammered steel umbo boss */}
            <path
              d="M86,130 C92,130 95,134 95,139 C95,144 92,148 86,148 C80,148 77,144 77,139 C77,134 80,130 86,130 Z"
              fill={`url(#${uid}-shield-steel)`}
              stroke="#1b1113"
              strokeWidth="1.8"
            />
            <path
              d="M81,135 C83,132 87,132 89,134"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeOpacity="0.8"
              strokeLinecap="round"
            />
          </g>
        );

      case 'steel_shield':
        return (
          <g>
            {/* Sculpted knightly heater shield */}
            <path
              d="M64,114 C75,110 97,110 108,114 C110,138 105,157 86,172 C67,157 62,138 64,114 Z"
              fill={`url(#${uid}-shield-steel)`}
              stroke="#1e293b"
              strokeWidth="3.6"
              strokeLinejoin="round"
            />
            {/* Half-plate shading for sharp metallic ridge */}
            <path
              d="M86,111 C96,111 103,113 108,114 C110,138 105,157 86,172 Z"
              fill="#334155"
              fillOpacity="0.34"
            />
            {/* Inner steel bevel border */}
            <path
              d="M69,118 C78,116 94,116 103,118 C103,136 99,152 86,165 C73,152 69,136 69,118 Z"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="1.5"
            />
            <path
              d="M86,114 L86,169"
              stroke="#1e293b"
              strokeWidth="1.5"
              strokeOpacity="0.6"
            />
            {/* Embossed Freljord ice-blue chevron crest */}
            <path
              d="M73,131 L86,144 L99,131 L99,139 L86,152 L73,139 Z"
              fill="#1d4ed8"
              stroke="#e2e8f0"
              strokeWidth="1.3"
            />
          </g>
        );

      case 'cursed_skull_shield':
        return (
          <g>
            {/* Spiked obsidian gothic tower shield */}
            <path
              d="M57,108 L72,113 L86,105 L100,113 L115,108 L111,141 L116,151 L104,161 L86,180 L68,161 L56,151 L61,141 Z"
              fill={`url(#${uid}-cursed)`}
              stroke="#13081a"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            {/* Violet runic trim */}
            <path
              d="M65,116 L86,111 L107,116 L104,151 L86,171 L68,151 Z"
              fill="none"
              stroke="#9333ea"
              strokeWidth="1.7"
              strokeOpacity="0.8"
            />
            {/* Carved bone skull centerpiece */}
            <path
              d="M86,124 C95,124 99,131 98,140 C97,144 94,146 93,151 L91,155 L81,155 L79,151 C78,146 75,144 74,140 C73,131 77,124 86,124 Z"
              fill="#e7e5e4"
              stroke="#1c1917"
              strokeWidth="1.9"
            />
            {/* Hollow cheekbones shading */}
            <path
              d="M75,142 C78,140 80,143 81,147 M97,142 C94,140 92,143 91,147"
              fill="none"
              stroke="#78716c"
              strokeWidth="1.3"
            />
            {/* Glowing arcane violet eye sockets */}
            <path d="M78,136 C81,134 84,135 84,139 C81,141 78,139 78,136 Z" fill="#c084fc" />
            <path d="M94,136 C91,134 88,135 88,139 C91,141 94,139 94,136 Z" fill="#c084fc" />
            {/* Nasal cavity & teeth */}
            <path d="M86,142 L84.3,146 L87.7,146 Z" fill="#1c1917" />
            <path d="M82.5,150 L82.5,154.5 M86,150 L86,154.5 M89.5,150 L89.5,154.5" stroke="#1c1917" strokeWidth="1.4" />
          </g>
        );

      default:
        return null;
    }
  };

  return (
    <g transform={shieldTransform}>
      <defs>
        <linearGradient id={`${uid}-oak`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c48a4f" />
          <stop offset="55%" stopColor="#8c5828" />
          <stop offset="100%" stopColor="#523013" />
        </linearGradient>
        <linearGradient id={`${uid}-shield-steel`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="50%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id={`${uid}-cursed`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4c3563" />
          <stop offset="55%" stopColor="#261836" />
          <stop offset="100%" stopColor="#11091a" />
        </linearGradient>
        <filter id={`${uid}-glow-silver`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#7dd3fc" floodOpacity="0.95" />
        </filter>
        <filter id={`${uid}-glow-sunfire`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#fb923c" floodOpacity="0.95" />
        </filter>
      </defs>

      <g filter={filterUrl}>{renderShield()}</g>
      <ElementalAuraSparks element={elem} mode="shield" />
    </g>
  );
}
