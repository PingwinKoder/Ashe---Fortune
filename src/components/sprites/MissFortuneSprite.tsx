import { useId } from 'react';

export interface MissFortuneSpriteProps {
  variant: 'captive' | 'freed';
  className?: string;
}

/**
 * Detailed cel-shaded 2D fantasy RPG illustration of Miss Fortune:
 * - Adult shapely heroine (viewBox 0 0 240 280)
 * - Very long, thick, lush wavy completely loose fiery crimson-red hair (NO hat!)
 * - Expressive emerald-green eyes with eyelashes, catchlights, brows, nose & lips
 *   (worried in cage for variant="captive", radiant joyful smile for variant="freed")
 * - Fitted crimson-black two-piece underclothes with intricate antique gold filigree trim
 * - Completely barefoot with sculpted thighs, calves, ankles & toes
 */
export function MissFortuneSprite({
  variant,
  className = 'h-full w-auto',
}: MissFortuneSpriteProps) {
  const rawUid = useId();
  const uid = `mf-${rawUid}`;
  const isFreed = variant === 'freed';

  return (
    <svg
      viewBox="0 0 240 280"
      className={`overflow-visible select-none ${className}`}
      role="img"
      aria-label="Miss Fortune"
    >
      <defs>
        {/* Warm sun-kissed ivory skin */}
        <linearGradient id={`${uid}-skin`} x1="0.15" y1="0" x2="0.88" y2="1">
          <stop offset="0%" stopColor="#fff2e6" />
          <stop offset="55%" stopColor="#f6d2ba" />
          <stop offset="100%" stopColor="#d99f80" />
        </linearGradient>
        <linearGradient id={`${uid}-skin-deep`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e5b397" />
          <stop offset="100%" stopColor="#c08062" />
        </linearGradient>

        {/* Voluminous fiery crimson-scarlet cascading hair */}
        <linearGradient id={`${uid}-hair-under`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#a6161b" />
          <stop offset="55%" stopColor="#750c12" />
          <stop offset="100%" stopColor="#45060b" />
        </linearGradient>
        <linearGradient id={`${uid}-hair-back`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#e02b20" />
          <stop offset="52%" stopColor="#a81319" />
          <stop offset="100%" stopColor="#660a10" />
        </linearGradient>
        <linearGradient id={`${uid}-hair-front`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#ff7b29" />
          <stop offset="38%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#850f15" />
        </linearGradient>

        {/* Vivid Bilgewater emerald-green eyes */}
        <linearGradient id={`${uid}-eye`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#065f46" />
          <stop offset="55%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#bbf7d0" />
        </linearGradient>

        {/* Rich crimson-black lace fabric */}
        <linearGradient id={`${uid}-crimson`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#991529" />
          <stop offset="58%" stopColor="#4a0915" />
          <stop offset="100%" stopColor="#1f050a" />
        </linearGradient>
      </defs>

      <g className="animate-idle-breathe">
        {/* ===== 1. MASSIVE LUSH FIERY RED WAVY BACK HAIR ===== */}
        {/* Deep shadowy under-volume reaching past hips in graceful S-curves */}
        <path
          d="M118,35 C90,41 72,72 68,120 C65,156 66,192 75,224 C83,209 87,194 91,180 C96,198 103,212 114,220 C123,206 129,192 136,178 C143,193 150,208 160,221 C170,194 174,158 171,118 C168,70 148,39 118,35 Z"
          fill={`url(#${uid}-hair-under)`}
          stroke="#2b060a"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Left cascading sculpted crimson S-waves */}
        <path
          d="M107,36 C88,43 74,66 69,102 C64,136 58,168 65,208 C73,198 78,184 82,168 C84,188 88,204 96,216 C102,199 103,178 103,156 C103,132 103,104 107,78 Z"
          fill={`url(#${uid}-hair-back)`}
          stroke="#2b060a"
          strokeWidth="1.95"
          strokeLinejoin="round"
        />
        {/* Right cascading sculpted crimson S-waves */}
        <path
          d="M131,37 C151,44 165,68 170,104 C175,138 178,170 170,210 C162,198 157,184 153,168 C151,186 146,202 138,214 C133,198 132,178 133,156 C134,132 134,104 130,76 Z"
          fill={`url(#${uid}-hair-back)`}
          stroke="#2b060a"
          strokeWidth="1.95"
          strokeLinejoin="round"
        />
        {/* Flowing dark-crimson curl lines & fiery copper highlights */}
        <path
          d="M84,76 C75,112 72,148 75,186 M93,92 C87,130 86,166 90,202 M153,76 C162,112 165,148 161,188 M144,94 C149,130 149,166 145,200"
          fill="none"
          stroke="#4d070e"
          strokeWidth="1.45"
          strokeOpacity="0.68"
          strokeLinecap="round"
        />
        <path
          d="M78,92 C73,116 71,140 73,162 M159,94 C164,116 165,140 163,162"
          fill="none"
          stroke="#ff9642"
          strokeWidth="2.3"
          strokeOpacity="0.58"
          strokeLinecap="round"
        />

        {/* ===== 2. SCULPTED ARMS (behind/beside torso) ===== */}
        {isFreed ? (
          <>
            {/* Joyfully raised waving left arm */}
            <path
              d="M99,91 C84,92 71,86 63,76 C58,69 55,61 54,54 L63,52 C65,59 69,66 74,71 C81,77 90,81 101,82 Z"
              fill={`url(#${uid}-skin)`}
              stroke="#1b1113"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            {/* Open waving hand with slender fingers */}
            <path
              d="M53,53 C49,47 51,41 55,41 C57,41 58,44 59,46 C60,42 64,42 65,46 C66,49 64,54 61,56 C57,57 54,56 53,53 Z"
              fill={`url(#${uid}-skin)`}
              stroke="#1b1113"
              strokeWidth="1.75"
            />
            {/* Confident right arm resting on hip */}
            <path
              d="M137,91 C148,101 154,114 152,126 C150,134 143,140 135,144 L131,136 C137,133 141,129 142,123 C143,115 139,106 132,99 Z"
              fill={`url(#${uid}-skin)`}
              stroke="#1b1113"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M130,136 C126,138 125,143 128,146 C132,148 137,145 136,140 C135,137 132,135 130,136 Z"
              fill={`url(#${uid}-skin)`}
              stroke="#1b1113"
              strokeWidth="1.7"
            />
          </>
        ) : (
          <>
            {/* Captive pose: both arms bent outward/forward gripping the cage bars */}
            <path
              d="M100,91 C89,101 84,113 86,125 C88,131 94,135 101,135 L103,126 C98,125 96,122 96,118 C96,111 100,104 105,98 Z"
              fill={`url(#${uid}-skin)`}
              stroke="#1b1113"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M136,91 C147,101 152,113 150,125 C148,131 142,135 135,135 L133,126 C138,125 140,122 140,118 C140,111 136,104 131,98 Z"
              fill={`url(#${uid}-skin)`}
              stroke="#1b1113"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </>
        )}

        {/* ===== 3. SHAPELY BARE LEGS & BARE FEET ===== */}
        {/* Right leg */}
        <path
          d={
            isFreed
              ? 'M122,167 C131,177 137,194 139,210 C140,216 141,222 143,231 C145,241 147,250 148,257 C152,260 159,262 164,264 C165,266 160,268 153,268 C146,268 140,267 137,264 C136,261 137,256 137,252 C134,240 130,228 128,217 C126,211 125,206 122,197 C119,185 115,175 112,167 Z'
              : 'M122,167 C128,179 131,196 132,212 C133,218 133,224 134,233 C135,243 136,251 137,258 C140,260 146,262 150,264 C151,266 146,267 140,267 C134,267 128,266 126,264 C125,260 126,256 126,252 C124,240 122,227 121,216 C120,209 119,198 117,187 C115,178 114,172 113,167 Z'
          }
          fill={`url(#${uid}-skin-deep)`}
          stroke="#1b1113"
          strokeWidth="1.95"
          strokeLinejoin="round"
        />
        {/* Left leg */}
        <path
          d={
            isFreed
              ? 'M105,167 C99,180 96,196 94,212 C93,218 92,223 91,231 C90,241 89,250 88,257 C85,260 78,262 73,264 C72,266 77,268 84,268 C91,268 97,267 100,264 C101,261 100,256 100,252 C102,240 104,228 106,217 C107,211 108,205 111,196 C113,184 115,175 116,167 Z'
              : 'M106,167 C101,180 99,196 98,212 C97,218 97,224 96,233 C95,243 94,251 93,258 C90,260 84,262 80,264 C79,266 84,267 90,267 C96,267 102,266 104,264 C105,260 104,256 104,252 C106,240 108,227 109,216 C110,209 111,198 113,187 C114,178 115,172 116,167 Z'
          }
          fill={`url(#${uid}-skin)`}
          stroke="#1b1113"
          strokeWidth="1.95"
          strokeLinejoin="round"
        />
        {/* Thigh sheen, knee contours & delicate bare toes */}
        <path
          d="M101,179 C98,191 97,201 96,209"
          fill="none"
          stroke="#fff7f0"
          strokeWidth="2"
          strokeOpacity="0.62"
          strokeLinecap="round"
        />
        <path
          d={
            isFreed
              ? 'M95,213 C98,211 101,212 102,215 M130,213 C133,211 136,212 137,215 M80,265 C78,264 76,265 75,267 M155,265 C157,264 159,265 160,267'
              : 'M99,213 C102,211 104,212 105,215 M124,213 C127,211 129,212 130,215 M86,265 C84,264 82,265 81,267 M143,265 C145,264 147,265 148,267'
          }
          fill="none"
          stroke="#b07358"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* ===== 4. CURVY HOURGLASS TORSO & CRIMSON-BLACK GOLD-TRIMMED UNDERCLOTHES ===== */}
        <path
          d="M113,75 C113,81 110,85 103,87 C96,89 92,94 92,102 C94,113 98,121 102,130 C104,137 101,144 95,154 C91,161 93,169 101,174 C109,178 127,178 135,173 C142,168 143,160 139,152 C134,143 132,136 135,128 C139,120 144,111 144,101 C144,94 139,89 133,87 C127,85 123,81 123,75 Z"
          fill={`url(#${uid}-skin)`}
          stroke="#1b1113"
          strokeWidth="1.95"
          strokeLinejoin="round"
        />
        {/* Chin shadow on neck, collarbones & subtle navel */}
        <path
          d="M112,78 C115,83 120,84 123,79 C122,85 115,86 112,82 Z"
          fill="#c48367"
          fillOpacity="0.65"
        />
        <path
          d="M104,92 C109,94 113,94 116,92 M120,92 C124,94 128,94 132,92"
          fill="none"
          stroke="#c48367"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M117.5,142 C118,143.5 119,143.5 119,142"
          fill="none"
          stroke="#bd7c60"
          strokeWidth="1.25"
          strokeLinecap="round"
        />

        {/* Fitted Crimson-Black Bra with Golden Lace Filigree */}
        <path
          d="M97,107 C103,102 112,105 118,112 C124,105 133,102 139,107 C140,116 136,124 128,125 C124,125 120,123 118,120 C115,123 111,125 106,125 C99,123 96,115 97,107 Z"
          fill={`url(#${uid}-crimson)`}
          stroke="#170408"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Delicate straps */}
        <path
          d="M105,105 C105,98 106,92 107,87 M131,105 C131,98 130,92 129,87"
          fill="none"
          stroke="#3b0710"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M105,105 C105,98 106,92 107,87 M131,105 C131,98 130,92 129,87"
          fill="none"
          stroke="#facc15"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        {/* Golden filigree lace upper rim & central gold medallion */}
        <path
          d="M98,108 C104,104 112,107 118,113 C124,107 132,104 138,108"
          fill="none"
          stroke="#fde047"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M118,112 L120.8,116 L118,120 L115.2,116 Z"
          fill="#facc15"
          stroke="#451a03"
          strokeWidth="0.9"
        />

        {/* Fitted Crimson-Black Briefs with Gold Rim & Charm */}
        <path
          d="M94,153 C106,158 128,158 140,153 C140,161 136,170 127,175 C122,179 113,179 108,175 C99,170 94,161 94,153 Z"
          fill={`url(#${uid}-crimson)`}
          stroke="#170408"
          strokeWidth="1.85"
          strokeLinejoin="round"
        />
        <path
          d="M95,154 C106,159 128,159 139,154"
          fill="none"
          stroke="#fde047"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M118,157 L121,161.5 L118,166 L115,161.5 Z"
          fill="#facc15"
          stroke="#451a03"
          strokeWidth="0.9"
        />

        {/* Captive hands gripping front cage bars cleanly over torso edges */}
        {!isFreed && (
          <g>
            <path
              d="M99,125 C103,124 107,127 107,131 C106,135 102,137 98,135 C96,133 96,128 99,125 Z"
              fill={`url(#${uid}-skin)`}
              stroke="#1b1113"
              strokeWidth="1.7"
            />
            <path
              d="M137,125 C133,124 129,127 129,131 C130,135 134,137 138,135 C140,133 140,128 137,125 Z"
              fill={`url(#${uid}-skin)`}
              stroke="#1b1113"
              strokeWidth="1.7"
            />
          </g>
        )}

        {/* ===== 5. EXPRESSIVE HEAD, EMERALD EYES & VOLUMINOUS FIERY RED BANGS ===== */}
        {/* Heart-shaped sculpted face */}
        <path
          d="M101,51 C103,41 111,37 120,38 C129,39 135,46 135,57 C135,66 130,74 124,78 C119,81 113,81 109,77 C103,72 100,62 101,51 Z"
          fill={`url(#${uid}-skin)`}
          stroke="#1b1113"
          strokeWidth="1.85"
          strokeLinejoin="round"
        />
        {/* Rosy cheeks */}
        <path
          d="M105,67 C107,65 111,66 111,68 C109,70 106,69 105,67 Z"
          fill="#f4847a"
          fillOpacity="0.38"
        />
        <path
          d="M124,67 C126,65 130,66 130,68 C128,70 125,69 124,67 Z"
          fill="#f4847a"
          fillOpacity="0.38"
        />

        {/* LEFT EMERALD EYE */}
        <path
          d="M107,60 C109,56.5 114,56.5 116,59.8 C114,62.5 109,62.5 107,60 Z"
          fill="#ffffff"
        />
        <path
          d="M109.5,57.4 C112.4,57.2 114.9,58.5 114.7,60.8 C114.4,62.3 111,62.5 109.5,61 C108.7,59.7 108.7,58.1 109.5,57.4 Z"
          fill={`url(#${uid}-eye)`}
        />
        <path
          d="M111.2,58.8 C112.4,58.7 113.3,59.5 113,60.7 C112.6,61.3 111.3,61.3 111,60.6 C110.7,59.8 110.7,59 111.2,58.8 Z"
          fill="#06281e"
        />
        <path
          d="M110.4,58.2 C111.2,57.9 111.8,58.5 111.4,59.1 C110.8,59.4 110.1,58.8 110.4,58.2 Z"
          fill="#ffffff"
        />
        <path
          d="M113.1,60.9 C113.5,60.7 113.9,61.1 113.6,61.5 C113.3,61.7 112.9,61.3 113.1,60.9 Z"
          fill="#ffffff"
        />
        <path
          d="M106,59.3 C108.6,55.3 114.2,55.5 116.5,59.4"
          fill="none"
          stroke="#1a0d12"
          strokeWidth="2.15"
          strokeLinecap="round"
        />

        {/* RIGHT EMERALD EYE */}
        <path
          d="M121.5,59.8 C123.5,56.5 128.4,56.5 130.4,59.8 C128.4,62.5 123.5,62.5 121.5,59.8 Z"
          fill="#ffffff"
        />
        <path
          d="M123.8,57.4 C126.7,57.2 129.1,58.5 128.9,60.8 C128.6,62.3 125.3,62.5 123.8,61 C123,59.7 123,58.1 123.8,57.4 Z"
          fill={`url(#${uid}-eye)`}
        />
        <path
          d="M125.5,58.8 C126.7,58.7 127.6,59.5 127.3,60.7 C126.9,61.3 125.6,61.3 125.3,60.6 C125,59.8 125,59 125.5,58.8 Z"
          fill="#06281e"
        />
        <path
          d="M124.7,58.2 C125.5,57.9 126.1,58.5 125.7,59.1 C125.1,59.4 124.4,58.8 124.7,58.2 Z"
          fill="#ffffff"
        />
        <path
          d="M127.4,60.9 C127.8,60.7 128.2,61.1 127.9,61.5 C127.6,61.7 127.2,61.3 127.4,60.9 Z"
          fill="#ffffff"
        />
        <path
          d="M121,59.4 C123.3,55.5 128.8,55.3 131.4,59.3"
          fill="none"
          stroke="#1a0d12"
          strokeWidth="2.15"
          strokeLinecap="round"
        />

        {/* Expressive crimson eyebrows (worried tilted up in cage, confident arch when freed) */}
        <path
          d={
            isFreed
              ? 'M106.5,54.6 C109.5,52.2 113.5,52.6 116.2,54.4 M121.5,54.4 C124.2,52.6 128.2,52.2 131.2,54.6'
              : 'M106.5,55.6 C109.5,54.4 113.2,53 116,52.2 M121.8,52.2 C124.6,53 128.3,54.4 131.3,55.6'
          }
          fill="none"
          stroke="#7f1d1d"
          strokeWidth="1.65"
          strokeLinecap="round"
        />

        {/* Nose */}
        <path
          d="M118.8,61.8 C119.5,64.2 119.6,65.5 118,66.8"
          fill="none"
          stroke="#bd7d62"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Lips: bright joyful smile when freed vs worried frown when captive */}
        {isFreed ? (
          <path
            d="M113,71.2 C116.2,74.8 121.6,74.8 124.8,71.2 C121.8,72.6 116,72.6 113,71.2 Z"
            fill="#e11d48"
            stroke="#881337"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M114.5,73.2 C117,70.8 120.8,70.8 123.3,73.2"
            fill="none"
            stroke="#9f1239"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        )}

        {/* VOLUMINOUS FIERY RED CROWN, SWEEPING SIDE BANGS & SHOULDER WAVES (NO HAT!) */}
        <path
          d="M95,62 C93,42 104,28 120,28 C136,28 147,42 145,62 C145,79 142,96 138,113 C135,98 136,82 135,66 C134,54 131,46 125,42 C121,48 115,52 108,54 C112,48 114,44 114,41 C106,45 101,53 99,64 C97,79 97,95 95,112 C91,96 90,77 95,62 Z"
          fill={`url(#${uid}-hair-front)`}
          stroke="#2b060a"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Lush wavy crimson locks framing cheeks & falling forward over bust edges */}
        <path
          d="M97,60 C90,79 86,102 90,126 C95,115 98,100 99,84 C100,74 100,66 97,60 Z"
          fill={`url(#${uid}-hair-front)`}
          stroke="#2b060a"
          strokeWidth="1.55"
          strokeLinejoin="round"
        />
        <path
          d="M140,60 C147,79 150,102 145,126 C140,115 138,100 137,84 C136,74 137,66 140,60 Z"
          fill={`url(#${uid}-hair-front)`}
          stroke="#2b060a"
          strokeWidth="1.55"
          strokeLinejoin="round"
        />
        {/* Fiery golden-orange specular highlight ribbon across crown */}
        <path
          d="M105,36 C113,31 124,31 133,36"
          fill="none"
          stroke="#fed7aa"
          strokeWidth="2.9"
          strokeOpacity="0.82"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
