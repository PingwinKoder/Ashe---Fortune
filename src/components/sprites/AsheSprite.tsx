import { useId } from 'react';
import type { ItemInstance } from '../../types/game';
import { EquippedGearOverlay } from './EquippedGearOverlay';

export interface AsheSpriteProps {
  weapon?: ItemInstance | null;
  shield?: ItemInstance | null;
  pose?: 'combat' | 'paperdoll' | 'victory';
  animState?: 'idle' | 'march' | 'attack' | 'hit' | 'heal' | 'block';
  className?: string;
}

/**
 * Detailed cel-shaded 2D fantasy RPG illustration of Ashe:
 * - Adult slender heroic warrior proportions (viewBox 0 0 240 280)
 * - Long, completely loose wavy platinum-white hair with layered strands & sheen
 * - Expressive blue-eyed face (eyelashes, iris gradients, catchlights, brows, nose, lips)
 * - Fitted Freljord navy-blue two-piece underclothes with silver braided filigree
 * - Completely barefoot with anatomical legs, calves, ankles, and toes
 * - Dynamic EquippedGearOverlay for all 6 weapons, 3 shields, and Silver/Sunfire auras
 */
export function AsheSprite({
  weapon = null,
  shield = null,
  pose = 'combat',
  animState = 'idle',
  className = 'h-full w-auto',
}: AsheSpriteProps) {
  const rawUid = useId();
  const uid = `ashe-${rawUid}`;
  const isVictory = pose === 'victory';

  const statusFilter =
    animState === 'block'
      ? `url(#${uid}-fx-block)`
      : animState === 'heal'
        ? `url(#${uid}-fx-heal)`
        : undefined;

  return (
    <svg
      viewBox="0 0 240 280"
      className={`overflow-visible select-none ${className}`}
      role="img"
      aria-label="Ashe"
    >
      <defs>
        {/* Cel-shaded fair ivory skin */}
        <linearGradient id={`${uid}-skin`} x1="0.15" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#fff4eb" />
          <stop offset="55%" stopColor="#f7d7c2" />
          <stop offset="100%" stopColor="#dda88d" />
        </linearGradient>
        <linearGradient id={`${uid}-skin-deep`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8baa0" />
          <stop offset="100%" stopColor="#c4866b" />
        </linearGradient>

        {/* Platinum-white flowing Freljord hair */}
        <linearGradient id={`${uid}-hair-under`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#cbd9ea" />
          <stop offset="55%" stopColor="#9bb2cf" />
          <stop offset="100%" stopColor="#728aad" />
        </linearGradient>
        <linearGradient id={`${uid}-hair-back`} x1="0.25" y1="0" x2="0.75" y2="1">
          <stop offset="0%" stopColor="#eef5fc" />
          <stop offset="48%" stopColor="#c8d8eb" />
          <stop offset="100%" stopColor="#94adc9" />
        </linearGradient>
        <linearGradient id={`${uid}-hair-front`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="58%" stopColor="#e8f1fb" />
          <stop offset="100%" stopColor="#bfd3ea" />
        </linearGradient>

        {/* Deep Freljord navy-blue cloth */}
        <linearGradient id={`${uid}-navy`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#28508c" />
          <stop offset="52%" stopColor="#17325e" />
          <stop offset="100%" stopColor="#0c1c38" />
        </linearGradient>

        {/* Crisp Freljord sapphire-ice eyes */}
        <linearGradient id={`${uid}-eye`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="55%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#e0f2fe" />
        </linearGradient>

        {/* Block & Heal aura filters */}
        <filter id={`${uid}-fx-block`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#60a5fa" floodOpacity="0.92" />
        </filter>
        <filter id={`${uid}-fx-heal`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#4ade80" floodOpacity="0.92" />
        </filter>
      </defs>

      <g
        filter={statusFilter}
        className={animState === 'idle' ? 'animate-idle-breathe' : undefined}
      >
        {/* ===== 1. BACK FLOWING PLATINUM HAIR (multi-layered wind-swept S-waves) ===== */}
        {/* Deep shadowy under-wave */}
        <path
          d="M114,42 C82,48 64,86 58,136 C54,166 56,192 66,214 C75,198 78,184 82,172 C85,188 92,199 102,208 C110,192 117,178 124,162 C131,176 138,186 146,192 C148,162 145,120 137,82 C132,58 126,44 114,42 Z"
          fill={`url(#${uid}-hair-under)`}
          stroke="#253449"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Outer sweeping left platinum cascade with curling wave tips */}
        <path
          d="M107,38 C86,43 72,62 64,95 C56,128 50,162 44,192 C52,188 60,179 66,166 C65,185 68,200 76,213 C84,199 88,180 91,158 C95,140 97,114 102,88 Z"
          fill={`url(#${uid}-hair-back)`}
          stroke="#253449"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Right-side flowing rear lock behind shoulder */}
        <path
          d="M133,47 C146,66 151,100 153,134 C155,156 153,174 146,189 C141,176 138,162 135,146 C133,124 131,94 127,66 Z"
          fill={`url(#${uid}-hair-back)`}
          stroke="#253449"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Internal wavy strand flow lines */}
        <path
          d="M84,68 C73,104 66,142 58,176 M94,76 C84,114 78,154 75,194 M142,82 C146,116 148,148 145,174"
          fill="none"
          stroke="#728aad"
          strokeWidth="1.35"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        {/* Luminous moonlight sheen strokes on back waves */}
        <path
          d="M78,86 C71,106 67,124 64,142 M141,94 C144,112 145,126 144,142"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeOpacity="0.6"
          strokeLinecap="round"
        />

        {/* ===== 2. REAR (RIGHT) ARM & SWORD HAND ===== */}
        {isVictory ? (
          <g>
            {/* Raised triumphant right arm holding weapon proudly upward */}
            <path
              d="M132,90 C144,93 155,95 162,91 C168,87 172,78 175,70 L165,67 C162,74 157,80 151,82 C144,83 137,81 131,80 Z"
              fill={`url(#${uid}-skin)`}
              stroke="#1b1113"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <EquippedGearOverlay weapon={weapon} shield={null} layer="weapon" pose={pose} />
            {/* Detailed hand with thumb & curled fingers gripping raised hilt */}
            <path
              d="M164,68 C166,63 172,62 175,65 C178,68 177,74 173,77 C169,78 164,75 164,68 Z"
              fill={`url(#${uid}-skin)`}
              stroke="#1b1113"
              strokeWidth="1.8"
            />
            <path
              d="M167,67 C171,67 173,69 175,69 M166,71 C170,71 173,73 175,73"
              stroke="#b3785d"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
          </g>
        ) : (
          <g>
            {/* Forward athletic sword arm (deltoid -> biceps -> elbow -> tapered forearm) */}
            <path
              d="M131,90 C142,97 151,106 161,112 L156,122 C145,115 135,107 127,99 Z"
              fill={`url(#${uid}-skin)`}
              stroke="#1b1113"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            {/* Soft under-arm cel shadow */}
            <path
              d="M131,97 C140,105 148,112 156,118 L155,121 C145,114 136,107 128,99 Z"
              fill="#d2967b"
              fillOpacity="0.6"
            />
            {/* Weapon blade layer tucked cleanly inside hand */}
            <EquippedGearOverlay weapon={weapon} shield={null} layer="weapon" pose={pose} />
            {/* Anatomical gripping hand with thumb & fingers wrapping hilt */}
            <path
              d="M156,112 C161,109 167,111 169,116 C170,120 166,125 161,125 C157,125 154,121 155,116 Z"
              fill={`url(#${uid}-skin)`}
              stroke="#1b1113"
              strokeWidth="1.8"
            />
            <path
              d="M160,114 C164,114 166,116 168,117 M159,118 C163,118 166,120 167,121"
              stroke="#b3785d"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* ===== 3. ATHLETIC SCULPTED BARE LEGS & BARE FEET ===== */}
        {/* Back/Right leg (stepped forward dynamically for combat balance) */}
        <path
          d="M119,165 C127,174 132,191 134,207 C135,213 136,217 138,224 C141,234 143,245 145,256 C149,259 156,261 161,263 C162,265 158,267 151,267 C145,267 139,266 135,264 C134,261 134,257 134,253 C131,242 126,230 124,218 C122,213 121,208 119,200 C116,188 111,176 108,167 Z"
          fill={`url(#${uid}-skin-deep)`}
          stroke="#1b1113"
          strokeWidth="1.95"
          strokeLinejoin="round"
        />
        {/* Subtle knee & ankle contour on right leg */}
        <path
          d="M128,210 C131,209 133,210 134,213 M152,264 C154,263 156,264 157,266 M148,265 C150,264 152,265 153,266"
          fill="none"
          stroke="#a86d54"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Front/Left leg (grounded weight-bearing stance with sculpted thigh, knee, calf & bare foot) */}
        <path
          d="M100,165 C96,178 93,195 92,211 C91,216 90,221 89,229 C88,240 87,250 86,258 C88,261 95,263 102,265 C103,267 99,268 92,268 C85,268 78,267 74,265 C74,261 76,257 78,253 C78,242 79,229 81,218 C82,213 83,208 85,199 C87,186 90,174 94,163 Z"
          fill={`url(#${uid}-skin)`}
          stroke="#1b1113"
          strokeWidth="1.95"
          strokeLinejoin="round"
        />
        {/* Inner thigh cel-shadow & thigh highlight */}
        <path
          d="M100,167 C97,180 94,195 92,210 C90,202 91,184 95,167 Z"
          fill="#d69c81"
          fillOpacity="0.48"
        />
        <path
          d="M90,176 C88,187 87,198 86,207"
          fill="none"
          stroke="#fff8f2"
          strokeWidth="2"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        {/* Knee contour & bare toes */}
        <path
          d="M84,212 C86,210 89,211 90,214 M94,265 C96,264 98,265 99,267 M90,266 C92,265 94,266 95,267"
          fill="none"
          stroke="#b3785d"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* ===== 4. SCULPTED FEMININE TORSO & FRELJORD TWO-PIECE UNDERCLOTHES ===== */}
        {/* Neck & sculpted shoulders -> hourglass waist -> curved hips */}
        <path
          d="M109,75 C109,81 106,85 99,87 C92,89 88,94 88,101 C90,111 94,119 98,128 C100,135 98,142 93,152 C90,159 91,166 97,171 C104,175 117,175 124,170 C130,165 130,157 127,150 C123,142 122,135 125,127 C129,119 134,110 135,100 C135,93 130,88 124,86 C119,84 118,80 118,75 Z"
          fill={`url(#${uid}-skin)`}
          stroke="#1b1113"
          strokeWidth="1.95"
          strokeLinejoin="round"
        />
        {/* Neck cast shadow from chin, delicate collarbones & subtle midriff/navel tone */}
        <path
          d="M108,78 C111,83 115,84 118,79 C117,85 111,86 108,82 Z"
          fill="#c98d72"
          fillOpacity="0.65"
        />
        <path
          d="M100,92 C105,94 109,94 112,92 M116,92 C120,94 124,94 128,92"
          fill="none"
          stroke="#c98d72"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M101,126 C105,134 104,142 99,149 M111,141 C111.5,142.5 112.5,142.5 112.5,141"
          fill="none"
          stroke="#c98d72"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />

        {/* Fitted Freljord Navy-Blue & Silver-Trimmed Bra */}
        <path
          d="M95,106 C100,102 108,105 113,111 C118,105 127,102 133,107 C134,115 130,122 122,123 C118,123 115,121 113,119 C110,122 106,124 101,123 C95,121 93,114 95,106 Z"
          fill={`url(#${uid}-navy)`}
          stroke="#101c30"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Thin delicate silver shoulder straps */}
        <path
          d="M101,105 C101,98 102,92 103,87 M125,105 C125,98 124,92 123,86"
          fill="none"
          stroke="#17325e"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M101,105 C101,98 102,92 103,87 M125,105 C125,98 124,92 123,86"
          fill="none"
          stroke="#cfe2fa"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        {/* Silver braided top edge trim & central Freljord diamond clasp */}
        <path
          d="M96,107 C101,104 108,106 113,112 C118,106 126,104 132,108"
          fill="none"
          stroke="#dbeafe"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M113,111 L115.5,115 L113,119 L110.5,115 Z"
          fill="#bae6fd"
          stroke="#0f2547"
          strokeWidth="0.9"
        />

        {/* Fitted Freljord Navy-Blue & Silver-Trimmed Briefs */}
        <path
          d="M92,151 C102,155 119,155 128,150 C129,158 126,166 119,172 C115,176 108,176 104,172 C97,166 92,159 92,151 Z"
          fill={`url(#${uid}-navy)`}
          stroke="#101c30"
          strokeWidth="1.85"
          strokeLinejoin="round"
        />
        {/* Silver V-band trim & glacial crest emblem */}
        <path
          d="M93,152 C102,156 119,156 127,151"
          fill="none"
          stroke="#dbeafe"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M111,155 L114,159.5 L111,164 L108,159.5 Z"
          fill="#bae6fd"
          stroke="#0f2547"
          strokeWidth="0.9"
        />

        {/* ===== 5. DETAILED HEAD, EXPRESSIVE FACE & FRAMING PLATINUM HAIR ===== */}
        {/* Sculpted heart-shaped adult face */}
        <path
          d="M99,51 C101,42 110,38 119,39 C127,40 132,47 132,57 C132,66 128,74 122,78 C117,81 111,81 107,77 C101,72 98,62 99,51 Z"
          fill={`url(#${uid}-skin)`}
          stroke="#1b1113"
          strokeWidth="1.85"
          strokeLinejoin="round"
        />
        {/* Soft cheek blush & subtle jawline shading */}
        <path
          d="M104,67 C106,65 110,66 110,68 C108,70 105,69 104,67 Z"
          fill="#f4978e"
          fillOpacity="0.34"
        />
        <path
          d="M123,67 C125,65 128,66 128,68 C126,70 124,69 123,67 Z"
          fill="#f4978e"
          fillOpacity="0.34"
        />

        {/* LEFT EYE (expressive almond shape, eyelashes, sapphire gradient iris, pupil, dual catchlights) */}
        <path
          d="M106,60 C108,56.5 113,56.5 115,59.8 C113,62.5 108,62.5 106,60 Z"
          fill="#ffffff"
        />
        <path
          d="M108.5,57.5 C111.5,57.2 114,58.5 113.8,60.8 C113.5,62.3 110,62.5 108.4,61 C107.6,59.7 107.6,58.1 108.5,57.5 Z"
          fill={`url(#${uid}-eye)`}
        />
        <path
          d="M110.2,58.8 C111.5,58.7 112.4,59.5 112.1,60.7 C111.7,61.4 110.4,61.4 110,60.6 C109.7,59.8 109.7,59 110.2,58.8 Z"
          fill="#0f172a"
        />
        {/* Dual specular catchlights */}
        <path
          d="M109.4,58.2 C110.2,57.9 110.8,58.5 110.4,59.1 C109.8,59.4 109.1,58.8 109.4,58.2 Z"
          fill="#ffffff"
        />
        <path
          d="M112.2,60.9 C112.6,60.7 113,61.1 112.7,61.5 C112.4,61.7 112,61.3 112.2,60.9 Z"
          fill="#ffffff"
        />
        {/* Curved upper & subtle lower eyelashes */}
        <path
          d="M105.2,59.5 C107.8,55.5 113.2,55.6 115.6,59.4"
          fill="none"
          stroke="#151018"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M107.5,62.1 C109.8,62.7 112.4,62.6 114.2,61.8"
          fill="none"
          stroke="#3b2626"
          strokeWidth="0.9"
          strokeLinecap="round"
        />

        {/* RIGHT EYE (3/4 perspective slightly narrower) */}
        <path
          d="M120.5,59.8 C122.4,56.5 127.2,56.5 129,59.7 C127.2,62.3 122.4,62.4 120.5,59.8 Z"
          fill="#ffffff"
        />
        <path
          d="M122.8,57.4 C125.6,57.2 127.9,58.5 127.7,60.7 C127.4,62.2 124.2,62.4 122.8,61 C122.1,59.7 122.1,58.1 122.8,57.4 Z"
          fill={`url(#${uid}-eye)`}
        />
        <path
          d="M124.5,58.8 C125.7,58.7 126.5,59.5 126.2,60.7 C125.9,61.3 124.6,61.3 124.3,60.5 C124,59.8 124,59 124.5,58.8 Z"
          fill="#0f172a"
        />
        <path
          d="M123.7,58.2 C124.5,57.9 125.1,58.5 124.7,59.1 C124.1,59.4 123.4,58.8 123.7,58.2 Z"
          fill="#ffffff"
        />
        <path
          d="M126.4,60.9 C126.8,60.7 127.2,61.1 126.9,61.5 C126.6,61.7 126.2,61.3 126.4,60.9 Z"
          fill="#ffffff"
        />
        <path
          d="M120,59.3 C122.2,55.5 127.4,55.6 129.6,59.4"
          fill="none"
          stroke="#151018"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M121.8,62.1 C124,62.7 126.4,62.6 128,61.8"
          fill="none"
          stroke="#3b2626"
          strokeWidth="0.9"
          strokeLinecap="round"
        />

        {/* Sleek platinum-silver determined eyebrows */}
        <path
          d={
            isVictory
              ? 'M105.5,54.8 C108.5,52.6 112.5,52.8 115.2,54.4 M120.5,54.4 C123.2,52.8 127,52.6 129.6,54.5'
              : 'M105.5,53.8 C108.8,53.2 112.5,54.1 115.5,55.6 M120.2,55.6 C123.2,54.1 126.8,53.2 129.6,53.8'
          }
          fill="none"
          stroke="#475d78"
          strokeWidth="1.65"
          strokeLinecap="round"
        />

        {/* Delicate nose bridge & shadow */}
        <path
          d="M118.2,61.5 C119.2,64 119.5,65.5 117.6,66.8"
          fill="none"
          stroke="#c2876d"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Soft shaded lips */}
        {isVictory ? (
          <path
            d="M112.5,71.2 C115.5,74.2 120.2,74.2 123,71.2 C120.2,72.4 115.5,72.4 112.5,71.2 Z"
            fill="#d97777"
            stroke="#8a3d42"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M113.5,71.8 C116.2,72.6 119.6,72.5 122,71.4"
            fill="none"
            stroke="#9e4d52"
            strokeWidth="1.55"
            strokeLinecap="round"
          />
        )}

        {/* FRONT HAIR CROWN, SWEEPING BANGS & SHOULDER-DRAPING PLATINUM LOCKS */}
        <path
          d="M95,62 C93,46 102,32 117,32 C131,32 140,44 139,62 C139,77 137,93 135,109 C132,96 132,81 132,66 C131,56 129,48 124,44 C121,49 116,52 110,54 C113,49 115,45 114,43 C107,46 102,52 99,61 C97,74 96,90 94,106 C90,94 90,77 95,62 Z"
          fill={`url(#${uid}-hair-front)`}
          stroke="#253449"
          strokeWidth="1.85"
          strokeLinejoin="round"
        />
        {/* Sweeping cheek-framing platinum side locks falling gracefully over collarbone */}
        <path
          d="M97,62 C92,80 88,100 91,121 C94,111 97,98 99,84 C100,74 100,67 97,62 Z"
          fill={`url(#${uid}-hair-front)`}
          stroke="#253449"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M134,58 C139,74 140,94 136,116 C133,106 132,92 132,78 C132,70 132,63 134,58 Z"
          fill={`url(#${uid}-hair-front)`}
          stroke="#253449"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Glossy platinum crown highlight ribbon */}
        <path
          d="M104,40 C110,36 120,36 127,40"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.8"
          strokeOpacity="0.88"
          strokeLinecap="round"
        />

        {/* ===== 6. FRONT (LEFT) ARM & DYNAMIC SHIELD ===== */}
        {/* Sculpted left shoulder, upper arm, elbow & forearm */}
        <path
          d={
            shield
              ? 'M94,91 C84,100 79,113 80,126 C81,134 86,141 93,144 L99,136 C93,133 90,128 90,122 C90,113 94,105 99,98 Z'
              : isVictory
                ? 'M94,91 C83,102 79,117 85,129 C89,135 95,139 101,141 L104,132 C98,130 94,126 93,121 C92,114 95,105 100,98 Z'
                : 'M94,91 C83,103 80,118 85,131 C89,139 95,144 103,146 L106,138 C99,135 95,130 93,124 C92,116 95,107 100,98 Z'
          }
          fill={`url(#${uid}-skin)`}
          stroke="#1b1113"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Left hand when no shield covers it */}
        {!shield && (
          <path
            d="M100,137 C105,137 109,140 109,144 C108,148 103,150 99,147 C97,145 97,140 100,137 Z"
            fill={`url(#${uid}-skin)`}
            stroke="#1b1113"
            strokeWidth="1.75"
          />
        )}

        {/* Dynamic Equipped Shield Layer */}
        <EquippedGearOverlay weapon={null} shield={shield} layer="shield" pose={pose} />
      </g>
    </svg>
  );
}
