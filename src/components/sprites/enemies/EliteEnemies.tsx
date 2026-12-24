import { useId } from 'react';

interface EnemyArtProps {
  className?: string;
}

/**
 * 4. Ciężkozbrojny Rycerz (heavy_knight) — Large, Standard Faction, facing LEFT
 * Imposing Gothic full-plate knight with fluted steel pauldrons, closed visored armet helm,
 * crimson crest plume, sweeping tattered cloak, articulated greaves & heavy two-handed claymore.
 */
export function HeavyKnightArt({ className }: EnemyArtProps) {
  const uid = `hknight-${useId()}`;
  return (
    <svg viewBox="0 0 260 280" className={`overflow-visible ${className ?? ''}`} role="img" aria-label="Ciężkozbrojny Rycerz">
      <defs>
        <linearGradient id={`${uid}-plate`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="42%" stopColor="#94a3b8" />
          <stop offset="78%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id={`${uid}-plate-dark`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id={`${uid}-cape`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b91c1c" />
          <stop offset="55%" stopColor="#7f1d1d" />
          <stop offset="100%" stopColor="#3b0a0a" />
        </linearGradient>
      </defs>

      <g className="animate-idle-breathe">
        {/* Flowing crimson knightly cape with folds */}
        <path
          d="M150,96 C181,114 214,154 226,216 C214,225 198,233 181,235 C173,210 165,182 152,155 Z"
          fill={`url(#${uid}-cape)`}
          stroke="#1b0d10"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M167,120 C186,148 200,182 206,224 M159,138 C174,166 184,196 188,231"
          fill="none"
          stroke="#450a0a"
          strokeWidth="2"
          strokeOpacity="0.65"
        />

        {/* Monumental two-handed steel greatsword / claymore held at ready */}
        <path
          d="M72,148 L96,170 L90,176 L66,154 Z"
          fill="#3b2314"
          stroke="#14181f"
          strokeWidth="2"
        />
        <path
          d="M89,175 C92,171 99,171 101,176 C102,181 96,184 91,182 C88,180 87,177 89,175 Z"
          fill={`url(#${uid}-plate)`}
          stroke="#14181f"
          strokeWidth="2"
        />
        {/* Swept steel crossguard */}
        <path
          d="M50,158 L89,129 L94,135 L55,164 Z"
          fill={`url(#${uid}-plate)`}
          stroke="#14181f"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Broad beveled claymore blade */}
        <path
          d="M66,144 L23,66 L18,48 L34,58 L77,137 Z"
          fill={`url(#${uid}-plate)`}
          stroke="#14181f"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path d="M71,140 L26,57" stroke="#334155" strokeWidth="1.8" />
        <path d="M68,142 L24,59" stroke="#ffffff" strokeWidth="1.6" strokeOpacity="0.82" />

        {/* Far/left armored arm & gauntlet */}
        <path
          d="M99,104 C85,116 74,132 69,146 L81,152 C90,138 100,126 111,116 Z"
          fill={`url(#${uid}-plate-dark)`}
          stroke="#14181f"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Far massive layered pauldron */}
        <path
          d="M82,95 C92,81 114,80 123,92 C119,106 106,116 90,115 C82,110 79,102 82,95 Z"
          fill={`url(#${uid}-plate-dark)`}
          stroke="#14181f"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Articulated steel cuisses, poleyns (knee cops), greaves & armored sabatons */}
        {/* Left/front planted leg */}
        <path
          d="M101,180 C93,200 86,219 82,243 C72,248 61,254 58,261 L96,262 C100,247 104,225 111,206 C115,196 119,187 121,180 Z"
          fill={`url(#${uid}-plate)`}
          stroke="#14181f"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Sculpted knee poleyn */}
        <path
          d="M86,207 C94,202 104,203 111,210 C107,219 97,223 87,220 Z"
          fill={`url(#${uid}-plate)`}
          stroke="#14181f"
          strokeWidth="2"
        />
        {/* Right/back bracing leg */}
        <path
          d="M137,180 C145,199 152,219 157,244 C150,249 144,255 144,261 L182,260 C179,245 171,222 165,204 C160,193 156,185 152,179 Z"
          fill={`url(#${uid}-plate-dark)`}
          stroke="#14181f"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M148,207 C156,203 165,205 171,212 C166,220 157,222 149,218 Z"
          fill={`url(#${uid}-plate)`}
          stroke="#14181f"
          strokeWidth="2"
        />

        {/* Heavy fluted Gothic steel breastplate & articulated fauld/tasset skirt */}
        <path
          d="M98,92 C116,84 142,85 160,96 C164,119 162,145 158,167 C139,174 115,174 96,166 C94,142 94,116 98,92 Z"
          fill={`url(#${uid}-plate)`}
          stroke="#14181f"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Central keel ridge & golden brass trim */}
        <path d="M123,88 L120,168" stroke="#334155" strokeWidth="2.2" />
        <path d="M120,90 L117,166" stroke="#ffffff" strokeWidth="1.6" strokeOpacity="0.7" />
        {/* Articulated fauld lames & chainmail skirt beneath */}
        <path
          d="M95,163 C117,171 141,171 160,164 L166,193 C143,200 113,200 91,192 Z"
          fill={`url(#${uid}-plate-dark)`}
          stroke="#14181f"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M93,176 C116,183 141,183 163,176" fill="none" stroke="#94a3b8" strokeWidth="1.8" />

        {/* Closed visored steel armet helmet with crimson horsehair crest */}
        <path
          d="M119,40 C134,30 156,35 165,51 C154,48 142,48 131,52 Z"
          fill="#b91c1c"
          stroke="#1b0d10"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M100,66 C100,47 112,38 128,39 C143,40 152,51 151,69 C150,82 141,91 126,92 C110,92 100,82 100,66 Z"
          fill={`url(#${uid}-plate)`}
          stroke="#14181f"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Pointed hinged bellows visor facing left */}
        <path
          d="M97,65 L118,59 L136,68 L124,84 L103,80 Z"
          fill={`url(#${uid}-plate-dark)`}
          stroke="#14181f"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Dark ocular visor slit & breathing vents */}
        <path d="M99,67 L122,64" stroke="#090d14" strokeWidth="3.8" strokeLinecap="round" />
        <path d="M107,74 L118,74 M109,78 L117,78" stroke="#0f172a" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M112,45 C122,42 134,43 142,48" fill="none" stroke="#ffffff" strokeWidth="2.3" strokeOpacity="0.78" strokeLinecap="round" />

        {/* Massive layered Gothic right/front pauldron & gauntlet gripping claymore */}
        <path
          d="M135,96 C149,83 175,88 182,106 C176,122 159,129 142,124 C134,117 131,105 135,96 Z"
          fill={`url(#${uid}-plate)`}
          stroke="#14181f"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path d="M140,109 C153,115 168,113 178,106" fill="none" stroke="#334155" strokeWidth="2" />
        <path d="M143,95 C154,91 166,93 172,100" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeOpacity="0.75" strokeLinecap="round" />

        {/* Armored foreground vambrace & articulated gauntlet on sword hilt */}
        <path
          d="M145,123 C142,141 124,153 96,154 L94,141 C116,140 128,132 132,120 Z"
          fill={`url(#${uid}-plate)`}
          stroke="#14181f"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M78,142 C72,144 71,152 77,156 C83,158 94,157 96,150 C96,144 86,141 78,142 Z"
          fill={`url(#${uid}-plate)`}
          stroke="#14181f"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}

/**
 * 5. Wielki Wilkołak Berserker (werewolf_berserker) — Large, Werewolf Faction, facing LEFT
 * Massive dark-furred muscular berserker werewolf with bristling dorsal mane, glowing crimson scars,
 * spiked iron forearm bracers, blood-amber eyes, gaping fanged jaws & monstrous claws.
 */
export function WerewolfBerserkerArt({ className }: EnemyArtProps) {
  const uid = `wwb-${useId()}`;
  return (
    <svg viewBox="0 0 280 280" className={`overflow-visible ${className ?? ''}`} role="img" aria-label="Wielki Wilkołak Berserker">
      <defs>
        <linearGradient id={`${uid}-fur`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#5c4f48" />
          <stop offset="50%" stopColor="#382f2b" />
          <stop offset="100%" stopColor="#1b1513" />
        </linearGradient>
        <linearGradient id={`${uid}-mane`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2e2623" />
          <stop offset="100%" stopColor="#120e0d" />
        </linearGradient>
        <linearGradient id={`${uid}-iron`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="55%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <filter id={`${uid}-rage`} x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#f97316" floodOpacity="0.9" />
        </filter>
      </defs>

      <g className="animate-idle-breathe">
        {/* Thick bristling dark tail */}
        <path
          d="M196,178 C224,185 251,173 265,142 C255,147 248,147 244,142 C252,133 257,124 258,116 C241,132 227,150 212,158 C203,162 196,163 190,166 Z"
          fill={`url(#${uid}-mane)`}
          stroke="#0f0b0a"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />

        {/* Far/left massive muscular arm with spiked iron bracer & slashing claws */}
        <path
          d="M95,100 C73,111 54,121 37,125 L43,146 C64,144 86,136 108,123 Z"
          fill={`url(#${uid}-mane)`}
          stroke="#0f0b0a"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Far spiked iron bracer */}
        <path
          d="M55,120 L74,115 L79,138 L60,143 Z"
          fill={`url(#${uid}-iron)`}
          stroke="#0f0b0a"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M62,118 L57,107 L68,116 M70,116 L69,105 L75,115" fill="#e2e8f0" stroke="#0f0b0a" strokeWidth="1.5" />
        <path
          d="M39,126 L15,121 L34,134 L12,138 L35,142 L20,154 L44,146 Z"
          fill="#fef9c3"
          stroke="#0f0b0a"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Hulking digitigrade hind legs */}
        <path
          d="M160,174 C178,185 190,202 187,218 C184,229 178,236 184,248 C189,256 191,264 186,269 L159,269 C155,266 159,260 166,257 C165,246 158,237 157,226 C156,216 160,210 155,202 C148,192 142,183 142,174 Z"
          fill={`url(#${uid}-mane)`}
          stroke="#0f0b0a"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M123,174 C106,186 96,204 99,221 C102,231 113,237 109,249 C105,258 99,263 87,267 C79,269 78,271 89,272 L117,271 C123,266 125,254 129,243 C132,232 125,224 128,213 C130,202 138,191 146,178 Z"
          fill={`url(#${uid}-fur)`}
          stroke="#0f0b0a"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path d="M87,267 L75,272 M93,269 L82,273 M160,266 L149,270" stroke="#fef9c3" strokeWidth="2.6" strokeLinecap="round" />

        {/* Massive hunched muscular berserker torso + wild bristling dorsal mane */}
        <path
          d="M119,67 L135,51 L142,67 L160,55 L164,73 L184,67 L184,87 L202,89 L197,108 L212,119 L201,134 L192,155 L118,124 Z"
          fill={`url(#${uid}-mane)`}
          stroke="#0f0b0a"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M98,88 C119,68 158,67 183,86 C202,103 206,127 192,150 C186,160 189,169 187,178 C176,188 156,189 138,184 C124,180 116,170 115,159 C106,147 96,134 92,116 C90,104 92,95 98,88 Z"
          fill={`url(#${uid}-fur)`}
          stroke="#0f0b0a"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Rippling muscular chest & battle-scarred pectoral slashes */}
        <path
          d="M104,114 C117,120 132,121 143,115 M112,135 C124,140 138,140 149,134"
          fill="none"
          stroke="#1b1513"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M112,117 L146,143 M108,127 L141,152 M116,110 L145,132"
          stroke="#dc2626"
          strokeWidth="2.7"
          strokeLinecap="round"
        />
        <path
          d="M114,118 L144,142 M110,128 L139,150"
          stroke="#fca5a5"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Fierce snarling berserker wolf head facing LEFT */}
        <path d="M97,66 L90,34 L112,56 Z" fill={`url(#${uid}-mane)`} stroke="#0f0b0a" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M111,64 L122,31 L133,63 Z" fill={`url(#${uid}-fur)`} stroke="#0f0b0a" strokeWidth="2.2" strokeLinejoin="round" />
        <path
          d="M133,62 C144,75 144,94 130,106 C117,114 100,113 88,106 C74,104 60,100 50,94 C46,89 48,83 56,78 C68,72 82,66 95,61 C108,55 123,55 133,62 Z"
          fill={`url(#${uid}-fur)`}
          stroke="#0f0b0a"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Wide-open raging crimson jaws & lethal fangs */}
        <path
          d="M52,94 C66,98 83,100 97,97 C94,109 80,115 64,112 C56,110 51,103 52,94 Z"
          fill="#7f1d1d"
          stroke="#0f0b0a"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M57,110 C72,115 88,114 101,106 L111,110 C97,120 75,121 57,114 Z"
          fill={`url(#${uid}-mane)`}
          stroke="#0f0b0a"
          strokeWidth="2"
        />
        <path
          d="M57,95 L61,105 L66,97 M71,97 L74,104 L78,98 M64,111 L68,103 L72,111 M80,109 L83,102 L87,108"
          fill="#fefce8"
          stroke="#0f0b0a"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M47,84 C51,79 58,80 59,85 C57,90 50,90 47,84 Z" fill="#0d0a0a" />

        {/* Blazing crimson-amber berserker eye */}
        <g filter={`url(#${uid}-rage)`}>
          <path d="M81,73 C88,70 97,72 102,78 C95,81 86,80 81,73 Z" fill="#ef4444" />
          <path d="M85,74.5 C90,73 95,74 97,77 C93,78.5 88,78 85,74.5 Z" fill="#fde047" />
        </g>

        {/* Near/right bulging forearm, spiked iron bracer & giant talons */}
        <path
          d="M150,106 C134,126 114,142 91,150 L97,171 C124,166 150,152 167,130 C172,120 163,106 150,106 Z"
          fill={`url(#${uid}-fur)`}
          stroke="#0f0b0a"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M107,145 L130,136 L138,162 L115,171 Z"
          fill={`url(#${uid}-iron)`}
          stroke="#0f0b0a"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path d="M116,141 L110,127 L124,138 M125,137 L126,123 L133,136" fill="#e2e8f0" stroke="#0f0b0a" strokeWidth="1.6" />
        <path
          d="M93,152 L66,149 L86,160 L63,167 L87,169 L73,182 L99,171 Z"
          fill="#fef9c3"
          stroke="#0f0b0a"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/**
 * 6. Starożytny Draugr Wódz (draugr_chieftain) — Large, Draugr Faction, facing LEFT
 * Towering ancient undead Nordic warlord in rune-carved bronze/iron armor, spiked crown-horned helm,
 * thick snow-wolf pelt cloak, frost-glowing eyes & massive glowing Nordic runic greataxe.
 */
export function DraugrChieftainArt({ className }: EnemyArtProps) {
  const uid = `dchief-${useId()}`;
  return (
    <svg viewBox="0 0 260 280" className={`overflow-visible ${className ?? ''}`} role="img" aria-label="Starożytny Draugr Wódz">
      <defs>
        <linearGradient id={`${uid}-corpse`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#85a1ad" />
          <stop offset="55%" stopColor="#526c78" />
          <stop offset="100%" stopColor="#26363e" />
        </linearGradient>
        <linearGradient id={`${uid}-armor`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#a68a5c" />
          <stop offset="50%" stopColor="#695232" />
          <stop offset="100%" stopColor="#2e2214" />
        </linearGradient>
        <linearGradient id={`${uid}-iron`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="50%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id={`${uid}-pelt`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="60%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#7b8fa3" />
        </linearGradient>
        <filter id={`${uid}-rune-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#38bdf8" floodOpacity="0.95" />
        </filter>
      </defs>

      <g className="animate-idle-breathe">
        {/* Massive two-handed Nordic runic greataxe */}
        <path
          d="M99,182 L47,76 L57,72 L109,178 Z"
          fill="#4a311e"
          stroke="#12181f"
          strokeWidth="2.2"
        />
        {/* Huge double-flared Nordic battleaxe blade with glowing frost runes */}
        <path
          d="M52,86 C33,76 15,84 8,104 C14,119 22,130 17,145 C34,151 55,142 68,122 L60,111 L70,104 Z"
          fill={`url(#${uid}-iron)`}
          stroke="#12181f"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <g filter={`url(#${uid}-rune-glow)`}>
          <path
            d="M37,96 L28,128 M27,104 L43,112 M26,118 L40,124"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>

        {/* Heavy armored undead legs & fur-lined war boots */}
        <path
          d="M106,184 C98,205 92,226 88,248 C78,253 67,258 65,264 L103,265 C107,248 113,221 122,186 Z"
          fill={`url(#${uid}-corpse)`}
          stroke="#12181f"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M139,184 C149,205 157,226 164,248 C158,253 153,258 153,264 L190,263 C186,247 176,219 161,184 Z"
          fill="#354852"
          stroke="#12181f"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Armored shin greaves */}
        <path
          d="M89,224 L108,226 L104,254 L85,252 Z M153,225 L173,222 L180,250 L160,253 Z"
          fill={`url(#${uid}-armor)`}
          stroke="#12181f"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Ornate Norse bronze-iron cuirass with glowing chest rune */}
        <path
          d="M101,100 C121,92 146,93 164,102 C168,128 164,154 167,179 C145,187 119,187 97,178 C98,151 98,125 101,100 Z"
          fill={`url(#${uid}-armor)`}
          stroke="#12181f"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <g filter={`url(#${uid}-rune-glow)`}>
          <path
            d="M131,118 L131,152 M121,128 L141,124 M123,142 L140,136"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
        {/* Tattered warlord loin-banner */}
        <path
          d="M95,172 C121,181 146,181 169,173 L176,208 L159,198 L146,214 L131,200 L115,215 L90,203 Z"
          fill="#2d1f16"
          stroke="#12181f"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Thick frosted snow-wolf pelt mantle across broad shoulders */}
        <path
          d="M84,99 C98,86 125,83 149,88 C166,92 178,101 182,115 L168,124 L156,114 L141,126 L124,116 L108,126 L92,116 Z"
          fill={`url(#${uid}-pelt)`}
          stroke="#12181f"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Gaunt skull-like Draugr Warlord face, grimacing mouth & long frozen braided beard */}
        <path
          d="M105,69 C105,55 117,47 132,48 C145,49 152,60 151,74 C150,86 142,94 132,96 C121,98 111,94 107,84 C105,79 105,74 105,69 Z"
          fill={`url(#${uid}-corpse)`}
          stroke="#12181f"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Hollow cheekbone furrows & grimacing skull teeth */}
        <path d="M109,77 C113,79 115,82 115,86 M137,78 C140,77 143,79 144,83" fill="none" stroke="#1e293b" strokeWidth="1.7" />
        <path
          d="M115,83 C121,85 131,85 137,83 C136,88 131,90 126,90 C120,90 116,88 115,83 Z"
          fill="#111820"
        />
        <path d="M119,84 L119,89 M124,84.5 L124,89.5 M129,84.5 L129,89.5 M133,84 L133,89" stroke="#e2e8f0" strokeWidth="1.3" />
        {/* Long frosty braided Nordic beard */}
        <path
          d="M109,88 C110,102 114,115 120,123 C125,115 128,112 131,124 C137,115 142,103 144,89 C137,93 116,93 109,88 Z"
          fill="#94a3b8"
          stroke="#1e293b"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Fierce glowing icy-blue eyes with ethereal mist trail */}
        <g filter={`url(#${uid}-rune-glow)`}>
          <path d="M111,71 C115,69 119,70 120,73 C117,75 113,74 111,71 Z" fill="#a5f3fc" />
          <path d="M127,71.5 C131,69.5 135,70.5 136,73.5 C133,75.5 129,74.5 127,71.5 Z" fill="#a5f3fc" />
        </g>

        {/* Crowned & towering horned Nordic Warlord Helmet */}
        <path
          d="M108,58 C90,51 79,34 83,15 C90,27 97,38 114,45 Z"
          fill="#e7e0d0"
          stroke="#12181f"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M148,58 C166,51 178,34 173,14 C166,27 159,38 142,45 Z"
          fill="#e7e0d0"
          stroke="#12181f"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Spiked bronze war-crown rising over iron dome */}
        <path
          d="M107,48 L113,26 L123,41 L131,20 L139,41 L148,26 L152,48 Z"
          fill={`url(#${uid}-armor)`}
          stroke="#12181f"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M101,66 C103,45 115,36 131,36 C147,36 156,47 156,66 C146,62 135,61 126,62 C116,62 108,64 101,66 Z"
          fill={`url(#${uid}-iron)`}
          stroke="#12181f"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Foreground armored undead arm gripping the greataxe shaft */}
        <path
          d="M156,115 C144,136 124,148 93,146 L94,132 C118,133 132,124 142,108 Z"
          fill={`url(#${uid}-corpse)`}
          stroke="#12181f"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M111,132 L134,129 L136,147 L113,150 Z"
          fill={`url(#${uid}-armor)`}
          stroke="#12181f"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M84,132 C78,134 77,142 83,147 C89,149 97,146 98,139 C97,133 90,130 84,132 Z"
          fill={`url(#${uid}-corpse)`}
          stroke="#12181f"
          strokeWidth="1.9"
        />
      </g>
    </svg>
  );
}
