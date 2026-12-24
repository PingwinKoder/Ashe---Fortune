import { useId } from 'react';

interface EnemyArtProps {
  className?: string;
}

/**
 * 7. Pradawny Wilkołak Alfa (ancient_werewolf_alpha) — Side Boss, Werewolf Faction, facing LEFT
 * Colossal ancient pack-king werewolf: sweeping silver-black layered mane, massive hunched shoulders,
 * deep crimson scar across snout & glowing golden eye, snapped iron prison chains & giant claws.
 */
export function AncientWerewolfAlphaArt({ className }: EnemyArtProps) {
  const uid = `wwalpha-${useId()}`;
  return (
    <svg viewBox="0 0 300 290" className={`overflow-visible ${className ?? ''}`} role="img" aria-label="Pradawny Wilkołak Alfa">
      <defs>
        <linearGradient id={`${uid}-fur`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#4a4854" />
          <stop offset="52%" stopColor="#292830" />
          <stop offset="100%" stopColor="#121217" />
        </linearGradient>
        <linearGradient id={`${uid}-silver-mane`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="48%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id={`${uid}-chain`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="55%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <filter id={`${uid}-eye-glow`} x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#facc15" floodOpacity="0.95" />
        </filter>
      </defs>

      <g className="animate-idle-breathe">
        {/* Sweeping silver-tipped alpha wolf tail */}
        <path
          d="M214,188 C244,195 275,180 288,144 C276,150 269,149 264,143 C274,132 280,122 281,111 C262,130 247,151 230,162 C221,168 214,170 207,173 Z"
          fill={`url(#${uid}-fur)`}
          stroke="#09090d"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M279,116 C268,131 259,144 251,154 C261,151 271,148 282,141 Z"
          fill={`url(#${uid}-silver-mane)`}
        />

        {/* Far/left colossal clawed arm with snapped prison shackle & dangling chain */}
        <path
          d="M102,102 C77,114 55,126 37,131 L43,154 C67,152 92,143 116,128 Z"
          fill="#1b1a21"
          stroke="#09090d"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M55,126 L74,121 L80,145 L61,150 Z"
          fill={`url(#${uid}-chain)`}
          stroke="#09090d"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Dangling shattered iron chain links */}
        <path
          d="M68,149 C66,158 72,164 69,173 C67,180 73,187 70,194"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="4"
          strokeDasharray="6 3"
          strokeLinecap="round"
        />
        <path
          d="M39,132 L12,126 L33,141 L9,146 L35,151 L18,164 L45,154 Z"
          fill="#f8fafc"
          stroke="#09090d"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />

        {/* Titanic digitigrade alpha legs */}
        <path
          d="M174,182 C194,195 207,213 204,230 C200,242 193,249 200,261 C205,270 207,277 201,282 L171,282 C167,279 172,272 179,269 C178,257 170,247 169,235 C168,225 173,219 168,210 C160,199 154,190 154,181 Z"
          fill="#1a1920"
          stroke="#09090d"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M132,182 C113,195 103,214 106,232 C109,243 121,249 117,262 C113,271 106,276 92,280 C84,282 83,285 95,285 L126,284 C132,279 135,266 139,254 C142,243 135,234 138,223 C140,211 149,199 158,186 Z"
          fill={`url(#${uid}-fur)`}
          stroke="#09090d"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M92,280 L79,285 M99,282 L87,286 M172,279 L160,283" stroke="#f8fafc" strokeWidth="2.8" strokeLinecap="round" />

        {/* Majestic layered silver-black cascading alpha mane */}
        <path
          d="M114,62 C131,42 156,36 177,48 C181,56 178,61 196,60 C206,71 206,81 223,87 C225,103 221,115 231,128 C219,144 205,156 187,164 C166,144 139,122 114,62 Z"
          fill={`url(#${uid}-silver-mane)`}
          stroke="#09090d"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Sweeping silver-white mane fur waves */}
        <path
          d="M148,55 C172,69 194,91 209,122 M138,71 C160,86 180,108 194,136"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeOpacity="0.6"
          strokeLinecap="round"
        />

        {/* Colossal hunched obsidian-grey torso: deep muscular chest tapering into lean athletic wolf waist */}
        <path
          d="M104,88 C128,67 171,67 198,88 C219,106 222,133 206,158 C199,169 203,179 200,188 C188,199 166,200 146,194 C132,190 123,179 122,167 C112,154 102,139 99,119 C97,106 98,96 104,88 Z"
          fill={`url(#${uid}-fur)`}
          stroke="#09090d"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Silver-grey furred muscular chest ruff */}
        <path
          d="M104,104 C122,99 144,108 153,130 C146,141 148,154 139,166 C125,160 113,147 106,131 C102,121 102,111 104,104 Z"
          fill={`url(#${uid}-silver-mane)`}
          stroke="#1e293b"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* Terrifying Alpha Wolf Head with Deep Battle Scar across Snout & Eye */}
        <path d="M104,63 L96,27 L120,52 Z" fill="#1e1d26" stroke="#09090d" strokeWidth="2.3" strokeLinejoin="round" />
        <path d="M119,61 L133,24 L145,60 Z" fill={`url(#${uid}-silver-mane)`} stroke="#09090d" strokeWidth="2.3" strokeLinejoin="round" />
        <path
          d="M144,58 C157,72 157,93 141,106 C127,115 108,114 94,107 C79,105 63,100 52,93 C47,88 50,81 59,76 C73,69 89,63 103,57 C118,50 134,51 144,58 Z"
          fill={`url(#${uid}-fur)`}
          stroke="#09090d"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Silver cheek fur streaks */}
        <path d="M116,76 C128,80 137,89 142,98" fill="none" stroke="#cbd5e1" strokeWidth="3.2" strokeLinecap="round" strokeOpacity="0.65" />

        {/* Massive roaring crimson jaws & curved fangs */}
        <path
          d="M54,93 C70,98 89,100 105,96 C102,110 86,117 68,114 C59,111 53,103 54,93 Z"
          fill="#7f1d1d"
          stroke="#09090d"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M60,112 C77,118 96,117 110,108 L121,113 C106,124 81,125 60,117 Z"
          fill="#1b1a21"
          stroke="#09090d"
          strokeWidth="2.2"
        />
        <path
          d="M60,94 L64,107 L70,96 M76,97 L79,105 L84,98 M68,113 L72,103 L77,113 M86,111 L89,103 L94,110"
          fill="#ffffff"
          stroke="#09090d"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path d="M49,82 C53,77 61,78 62,84 C60,89 52,89 49,82 Z" fill="#09090d" />

        {/* Blazing golden alpha eye + deep jagged crimson battle scar cutting diagonally across snout */}
        <g filter={`url(#${uid}-eye-glow)`}>
          <path d="M87,70 C95,66 105,69 110,76 C102,79 92,78 87,70 Z" fill="#facc15" />
          <path d="M97,69.5 L98.5,76.5" stroke="#1c1917" strokeWidth="1.9" strokeLinecap="round" />
        </g>
        <path
          d="M107,60 L96,74 L86,89 M101,62 L91,75 L82,86"
          fill="none"
          stroke="#dc2626"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path d="M105,62 L95,74 L87,87" fill="none" stroke="#fca5a5" strokeWidth="1.1" strokeLinecap="round" />

        {/* Near/right colossal arm, shattered iron manacle & massive claws */}
        <path
          d="M164,108 C147,131 124,148 99,157 L106,180 C136,175 165,159 183,134 C188,123 178,107 164,108 Z"
          fill={`url(#${uid}-fur)`}
          stroke="#09090d"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Heavy broken wrist shackle & hanging chain */}
        <path
          d="M116,152 L141,143 L149,170 L124,179 Z"
          fill={`url(#${uid}-chain)`}
          stroke="#09090d"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M137,174 C140,186 135,196 139,207 C142,216 137,225 141,233"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="4.4"
          strokeDasharray="6.5 3.5"
          strokeLinecap="round"
        />
        {/* Massive curved alpha claws */}
        <path
          d="M101,159 L70,156 L93,168 L67,176 L94,178 L78,193 L108,180 Z"
          fill="#f8fafc"
          stroke="#09090d"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/**
 * 8. Przeklęty Rycerz (cursed_knight) — Final Boss (Level 25), Standard Faction, facing LEFT
 * Monumental Gothic dark warlord in spiked black obsidian plate armor veined with glowing crimson runes,
 * jagged dark iron crown-helm with blazing scarlet visor slit, shredded crimson royal mantle,
 * rising shadow wisps & gigantic cursed rune-forged greatsword.
 */
export function CursedKnightArt({ className }: EnemyArtProps) {
  const uid = `cknight-${useId()}`;
  return (
    <svg viewBox="0 0 290 300" className={`overflow-visible ${className ?? ''}`} role="img" aria-label="Przeklęty Rycerz">
      <defs>
        <linearGradient id={`${uid}-obsidian`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#4c4759" />
          <stop offset="40%" stopColor="#231f2b" />
          <stop offset="78%" stopColor="#121017" />
          <stop offset="100%" stopColor="#07060a" />
        </linearGradient>
        <linearGradient id={`${uid}-cloak`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#991b1b" />
          <stop offset="55%" stopColor="#5c0b12" />
          <stop offset="100%" stopColor="#240408" />
        </linearGradient>
        <linearGradient id={`${uid}-cursed-blade`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3f3a4a" />
          <stop offset="50%" stopColor="#18151f" />
          <stop offset="100%" stopColor="#09070d" />
        </linearGradient>
        <filter id={`${uid}-crimson-glow`} x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="0" stdDeviation="4.5" floodColor="#ef4444" floodOpacity="0.95" />
        </filter>
      </defs>

      <g className="animate-idle-breathe">
        {/* Swirling eerie dark-crimson aura wisps behind Final Boss */}
        <path
          d="M115,65 C95,38 112,18 128,12 C119,32 132,46 146,58 M174,78 C196,52 218,54 232,36 C222,62 206,79 186,96"
          fill="none"
          stroke="#7f1d1d"
          strokeWidth="5"
          strokeOpacity="0.38"
          strokeLinecap="round"
        />

        {/* Shredded billowing royal crimson warlord mantle */}
        <path
          d="M167,102 C205,120 245,168 262,240 L240,226 L235,252 L212,238 L202,262 L177,232 C173,202 167,172 158,144 Z"
          fill={`url(#${uid}-cloak)`}
          stroke="#140407"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M185,126 C209,158 228,196 239,238 M174,146 C194,176 208,210 214,244"
          fill="none"
          stroke="#2b0409"
          strokeWidth="2.3"
          strokeOpacity="0.72"
        />

        {/* GIGANTIC CURSED RUNE-FORGED GREATSWORD (slashing diagonally up-left) */}
        <path
          d="M84,164 L112,191 L105,198 L77,171 Z"
          fill="#2e0c12"
          stroke="#0a080f"
          strokeWidth="2.2"
        />
        {/* Spiked obsidian pommel */}
        <path
          d="M104,196 L116,192 L120,205 L108,209 Z"
          fill={`url(#${uid}-obsidian)`}
          stroke="#dc2626"
          strokeWidth="1.5"
        />
        {/* Wicked horned Gothic crossguard */}
        <path
          d="M52,175 L82,155 L104,132 L111,140 L92,165 L61,185 Z"
          fill={`url(#${uid}-obsidian)`}
          stroke="#0a080f"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Enormous jagged obsidian greatsword blade */}
        <path
          d="M74,158 L22,62 L13,34 L34,47 L89,149 Z"
          fill={`url(#${uid}-cursed-blade)`}
          stroke="#0a080f"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Glowing hellfire-crimson cursed rune vein running down blade */}
        <g filter={`url(#${uid}-crimson-glow)`}>
          <path
            d="M80,151 L26,52"
            fill="none"
            stroke="#ef4444"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M78,148 L29,57"
            fill="none"
            stroke="#fde047"
            strokeWidth="1.4"
            strokeDasharray="6 5"
            strokeLinecap="round"
          />
        </g>

        {/* Far/left spiked Gothic pauldron & armored arm */}
        <path
          d="M86,101 L71,86 L99,86 L124,80 L132,99 C125,115 110,124 94,121 Z"
          fill={`url(#${uid}-obsidian)`}
          stroke="#0a080f"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M105,112 C90,127 79,144 73,161 L87,168 C97,152 108,138 121,126 Z"
          fill={`url(#${uid}-obsidian)`}
          stroke="#0a080f"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Monumental spiked Gothic leg armor & jagged sabatons */}
        <path
          d="M109,192 C100,216 93,238 88,264 C75,270 63,276 59,284 L103,285 C108,267 113,242 121,221 C125,209 129,199 131,192 Z"
          fill={`url(#${uid}-obsidian)`}
          stroke="#0a080f"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M90,222 L106,214 L121,226 L104,239 Z"
          fill={`url(#${uid}-obsidian)`}
          stroke="#991b1b"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M149,192 C158,215 167,238 173,265 C165,271 159,277 159,284 L203,283 C199,266 189,240 182,219 C177,207 172,198 167,191 Z"
          fill="#110f17"
          stroke="#0a080f"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M161,222 L176,215 L188,227 L173,239 Z"
          fill={`url(#${uid}-obsidian)`}
          stroke="#991b1b"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Spiked Obsidian Gothic Breastplate & Tasset Armor Plates */}
        <path
          d="M106,96 C127,87 157,88 178,101 C182,128 179,157 174,182 C152,190 124,190 103,181 C100,154 101,125 106,96 Z"
          fill={`url(#${uid}-obsidian)`}
          stroke="#0a080f"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Glowing cursed crimson filigree veins across dark chestplate */}
        <g filter={`url(#${uid}-crimson-glow)`}>
          <path
            d="M136,105 L133,172 M116,121 L135,137 L157,121 M119,144 L134,156 L154,144"
            fill="none"
            stroke="#dc2626"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        {/* Jagged Gothic tasset war-skirt */}
        <path
          d="M101,176 C126,186 153,186 176,177 L185,213 L164,203 L152,218 L136,204 L119,218 L94,208 Z"
          fill={`url(#${uid}-obsidian)`}
          stroke="#0a080f"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />

        {/* Terrifying Crowned & Horned Gothic Greathelm with Blazing Scarlet Visor */}
        <path
          d="M107,62 L95,28 L119,45 L133,16 L146,45 L168,26 L160,62 C159,80 149,93 133,96 C116,95 106,81 107,62 Z"
          fill={`url(#${uid}-obsidian)`}
          stroke="#0a080f"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Chiseled dark steel faceplate ridges & metallic rim highlight */}
        <path d="M126,51 L122,94" stroke="#4c4759" strokeWidth="2.1" />
        <path d="M133,22 L133,44" stroke="#94a3b8" strokeWidth="1.5" strokeOpacity="0.65" />
        {/* Blazing crimson visor eye-slit radiating malevolent light */}
        <g filter={`url(#${uid}-crimson-glow)`}>
          <path
            d="M108,67 L125,69 L144,66 L125,73 Z"
            fill="#ff2e2e"
          />
          <path
            d="M113,68.5 L125,70 L139,68"
            fill="none"
            stroke="#fef08a"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>

        {/* Towering Spiked Right/Front Gothic Pauldron & Horned Gauntlet */}
        <path
          d="M150,99 C165,81 189,78 212,72 L198,96 L216,105 L195,123 C181,134 162,137 148,128 C143,118 144,107 150,99 Z"
          fill={`url(#${uid}-obsidian)`}
          stroke="#0a080f"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Specular steel edge highlights on dark spikes */}
        <path d="M159,97 C174,89 189,84 205,77" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeOpacity="0.65" strokeLinecap="round" />
        <path d="M156,115 C171,121 186,117 198,108" fill="none" stroke="#dc2626" strokeWidth="1.8" strokeOpacity="0.8" />

        {/* Foreground armored arm & clawed gauntlet gripping greatsword hilt */}
        <path
          d="M161,132 C156,154 136,169 103,170 L101,154 C127,153 141,143 146,127 Z"
          fill={`url(#${uid}-obsidian)`}
          stroke="#0a080f"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M84,155 C77,157 76,167 83,172 C90,175 102,173 105,165 C105,158 93,153 84,155 Z"
          fill={`url(#${uid}-obsidian)`}
          stroke="#0a080f"
          strokeWidth="2.2"
        />
      </g>
    </svg>
  );
}
