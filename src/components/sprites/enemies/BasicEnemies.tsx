import { useId } from 'react';

interface EnemyArtProps {
  className?: string;
}

/**
 * 1. Zbrojny Żołdak (footman) — Small, Standard Faction, facing LEFT
 * Grizzled medieval mercenary in quilted brown gambeson, leather cross-straps,
 * riveted open steel nasal helmet, steel pauldrons, broadsword, oak-iron buckler & cuffed leather boots.
 */
export function FootmanArt({ className }: EnemyArtProps) {
  const uid = `footman-${useId()}`;
  return (
    <svg viewBox="0 0 230 260" className={`overflow-visible ${className ?? ''}`} role="img" aria-label="Zbrojny Żołdak">
      <defs>
        <linearGradient id={`${uid}-steel`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="48%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id={`${uid}-gambeson`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#8c5b36" />
          <stop offset="55%" stopColor="#613b20" />
          <stop offset="100%" stopColor="#3b2110" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3cfb0" />
          <stop offset="100%" stopColor="#c48a63" />
        </linearGradient>
        <linearGradient id={`${uid}-oak`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c2874c" />
          <stop offset="55%" stopColor="#854f22" />
          <stop offset="100%" stopColor="#4a280e" />
        </linearGradient>
      </defs>

      <g className="animate-idle-breathe">
        {/* Back/left sword arm & short steel broadsword (facing left) */}
        <path
          d="M99,104 C85,112 72,120 59,126 L64,137 C79,132 93,124 106,115 Z"
          fill={`url(#${uid}-gambeson)`}
          stroke="#1b120e"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Short soldier broadsword angled forward-up toward Ashe */}
        <path
          d="M52,135 L66,120 L71,125 L57,140 Z"
          fill="#3d2312"
          stroke="#1b120e"
          strokeWidth="1.9"
        />
        <path
          d="M50,108 L71,131 L66,135 L46,112 Z"
          fill={`url(#${uid}-steel)`}
          stroke="#1b120e"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M55,118 L24,78 L18,68 L29,73 L62,113 Z"
          fill={`url(#${uid}-steel)`}
          stroke="#1b120e"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path d="M55,114 L24,74" stroke="#ffffff" strokeWidth="1.4" strokeOpacity="0.75" strokeLinecap="round" />
        {/* Leather-gloved sword hand */}
        <path
          d="M54,124 C50,125 49,130 53,134 C57,136 63,134 64,129 C64,125 59,123 54,124 Z"
          fill="#4a2d1a"
          stroke="#1b120e"
          strokeWidth="1.9"
        />

        {/* Rear/left shoulder pauldron */}
        <path
          d="M84,96 C91,87 104,87 110,95 C107,104 99,110 89,110 C84,106 82,101 84,96 Z"
          fill={`url(#${uid}-steel)`}
          stroke="#1b120e"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Sturdy armored legs & cuffed medieval leather boots */}
        {/* Front/left planted leg */}
        <path
          d="M96,168 C90,185 84,202 80,218 L96,221 C102,204 108,187 113,170 Z"
          fill="#3d352e"
          stroke="#1b120e"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M79,212 C86,214 93,215 99,214 L96,243 C87,246 73,248 63,247 C61,244 65,239 74,235 L77,220 Z"
          fill="#4a2c18"
          stroke="#1b120e"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path d="M78,215 C85,217 92,218 98,216" fill="none" stroke="#855834" strokeWidth="2" />

        {/* Back/right bracing leg */}
        <path
          d="M122,168 C130,185 137,202 141,218 L156,215 C151,198 144,182 136,166 Z"
          fill="#332c26"
          stroke="#1b120e"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M140,214 C147,214 153,213 158,210 L164,239 C155,244 143,247 134,246 C133,242 137,238 143,235 L141,222 Z"
          fill="#3e2413"
          stroke="#1b120e"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />

        {/* Quilted leather gambeson tunic & padded skirt */}
        <path
          d="M96,95 C109,90 129,92 141,100 C145,118 144,142 147,168 C136,174 123,176 111,175 C99,174 89,170 84,165 C88,142 90,117 96,95 Z"
          fill={`url(#${uid}-gambeson)`}
          stroke="#1b120e"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Vertical quilting lines & chainmail collar hem */}
        <path
          d="M104,100 L100,148 M116,98 L113,150 M128,100 L127,150"
          stroke="#3b200e"
          strokeWidth="1.4"
          strokeOpacity="0.65"
        />
        {/* Leather cross-strap baldric & heavy brass belt */}
        <path
          d="M96,98 L138,144 M89,144 C107,149 128,149 144,144"
          fill="none"
          stroke="#2b170b"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M96,98 L138,144 M89,144 C107,149 128,149 144,144"
          fill="none"
          stroke="#754624"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Brass belt buckle */}
        <path
          d="M104,140 L114,140 L114,151 L104,151 Z"
          fill="#eab308"
          stroke="#291705"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Head: grizzled bearded mercenary face under open steel barbute/kettle helmet */}
        <path
          d="M106,82 C105,89 109,94 116,95 C124,95 129,90 129,82 Z"
          fill={`url(#${uid}-skin)`}
          stroke="#1b120e"
          strokeWidth="1.8"
        />
        <path
          d="M96,67 C97,56 107,50 120,51 C131,52 136,61 135,73 C133,83 125,88 114,88 C104,88 97,80 96,67 Z"
          fill={`url(#${uid}-skin)`}
          stroke="#1b120e"
          strokeWidth="2"
        />
        {/* Grizzled short brown beard & stern jaw */}
        <path
          d="M98,74 C102,77 109,78 117,77 C124,76 130,73 133,70 C133,81 125,89 114,89 C104,89 98,82 98,74 Z"
          fill="#5c3a21"
          stroke="#2b180c"
          strokeWidth="1.5"
        />
        {/* Determined stern eyes & furrowed brows facing left */}
        <path d="M101,67 L107,68.5 M114,68.5 L121,67" stroke="#2b180c" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M102,70 C104,69 106,69.5 107,71 C105,72 103,72 102,70 Z" fill="#1c1917" />
        <path d="M115,70 C117,69 119,69.5 120,71 C118,72 116,72 115,70 Z" fill="#1c1917" />
        {/* Stern mouth */}
        <path d="M106,80 C109,79 113,79 116,80.5" fill="none" stroke="#2b180c" strokeWidth="1.6" strokeLinecap="round" />

        {/* Riveted medieval open steel helmet with central ridge & nasal guard */}
        <path
          d="M92,65 C93,47 106,39 121,40 C134,41 143,52 142,67 C134,63 126,62 116,62 C106,62 98,64 92,65 Z"
          fill={`url(#${uid}-steel)`}
          stroke="#1b120e"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Steel cheek-flange & nasal nose-guard */}
        <path
          d="M127,63 L137,65 L136,80 L127,76 Z M107,61 L112,61 L111,76 L108,76 Z"
          fill={`url(#${uid}-steel)`}
          stroke="#1b120e"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        {/* Helmet rim band & metallic specular arc */}
        <path d="M94,61 C107,58 125,58 140,63" fill="none" stroke="#334155" strokeWidth="2" />
        <path d="M103,46 C111,43 121,43 128,47" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeOpacity="0.7" strokeLinecap="round" />

        {/* Front/right shoulder pauldron, arm & round riveted wooden shield */}
        <path
          d="M124,96 C133,89 148,92 153,103 C149,113 139,118 128,116 C123,110 121,102 124,96 Z"
          fill={`url(#${uid}-steel)`}
          stroke="#1b120e"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path d="M130,96 C137,94 144,96 147,101" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeOpacity="0.65" strokeLinecap="round" />

        {/* Round oak-and-iron mercenary shield on front arm */}
        <path
          d="M126,118 C144,118 154,132 154,149 C154,166 144,180 126,180 C108,180 98,166 98,149 C98,132 108,118 126,118 Z"
          fill={`url(#${uid}-oak)`}
          stroke="#475569"
          strokeWidth="4.5"
        />
        <path
          d="M126,118 C144,118 154,132 154,149 C154,166 144,180 126,180 C108,180 98,166 98,149 C98,132 108,118 126,118 Z"
          fill="none"
          stroke="#1b120e"
          strokeWidth="2"
        />
        <path d="M115,122 L115,176 M137,122 L137,176" stroke="#3b1f0b" strokeWidth="1.6" strokeOpacity="0.7" />
        <path
          d="M126,139 C132,139 136,143 136,149 C136,155 132,159 126,159 C120,159 116,155 116,149 C116,143 120,139 126,139 Z"
          fill={`url(#${uid}-steel)`}
          stroke="#1b120e"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}

/**
 * 2. Wilkołak Łowca (werewolf_hunter) — Small, Werewolf Faction, facing LEFT
 * Lean, hunched, muscular predatory werewolf with layered shaggy grey-brown fur tufts,
 * snarling lupine muzzle & fangs, piercing amber-gold eyes, razor claws, digitigrade hind legs, bushy tail.
 */
export function WerewolfHunterArt({ className }: EnemyArtProps) {
  const uid = `wwh-${useId()}`;
  return (
    <svg viewBox="0 0 250 260" className={`overflow-visible ${className ?? ''}`} role="img" aria-label="Wilkołak Łowca">
      <defs>
        <linearGradient id={`${uid}-fur`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#85786c" />
          <stop offset="50%" stopColor="#5c5149" />
          <stop offset="100%" stopColor="#322b27" />
        </linearGradient>
        <linearGradient id={`${uid}-fur-dark`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4f453e" />
          <stop offset="100%" stopColor="#241e1b" />
        </linearGradient>
        <linearGradient id={`${uid}-belly`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a69788" />
          <stop offset="100%" stopColor="#6e6156" />
        </linearGradient>
      </defs>

      <g className="animate-idle-breathe">
        {/* Lush shaggy curling wolf tail */}
        <path
          d="M167,168 C191,176 216,169 229,142 C222,147 216,147 212,143 C218,136 222,129 224,122 C209,135 198,148 184,152 C176,154 169,154 164,156 Z"
          fill={`url(#${uid}-fur-dark)`}
          stroke="#191412"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />

        {/* Far/left muscular slashing forearm & ivory claws */}
        <path
          d="M94,104 C75,112 58,121 43,125 L48,140 C66,138 84,132 102,122 Z"
          fill={`url(#${uid}-fur-dark)`}
          stroke="#191412"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Far clawed wolf paw */}
        <path
          d="M45,126 L26,122 L40,132 L24,135 L42,138 L31,146 L49,140 Z"
          fill="#f5f0e1"
          stroke="#191412"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* Digitigrade muscular hind legs (thigh -> knee -> reverse hock -> clawed paws) */}
        {/* Back/right hind leg */}
        <path
          d="M140,165 C154,174 164,187 162,202 C159,212 153,217 159,227 C163,234 166,241 163,246 L142,247 C137,245 141,240 147,237 C146,228 140,220 139,211 C138,203 141,197 137,190 C131,182 126,174 126,166 Z"
          fill={`url(#${uid}-fur-dark)`}
          stroke="#191412"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Front/left hind leg stepped forward */}
        <path
          d="M113,164 C100,174 92,188 94,203 C97,212 106,217 102,228 C99,236 95,241 85,245 C78,247 75,249 84,250 L107,249 C112,245 114,235 117,225 C120,215 114,208 116,199 C118,189 125,179 131,168 Z"
          fill={`url(#${uid}-fur)`}
          stroke="#191412"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Paw claws */}
        <path d="M84,246 L74,250 M89,248 L80,251 M143,244 L134,248" stroke="#f5f0e1" strokeWidth="2.2" strokeLinecap="round" />

        {/* Hunched muscular predatory torso: broad ribcage tapering cleanly into a lean tucked wolf waist */}
        <path
          d="M95,94 C112,77 139,76 158,92 C173,106 177,125 166,144 C162,152 164,160 163,167 C154,176 138,176 124,172 C112,168 106,160 105,151 C100,141 93,131 90,117 C88,108 90,100 95,94 Z"
          fill={`url(#${uid}-fur)`}
          stroke="#191412"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Lighter chest fur tufts & anatomical rib/pectoral shading */}
        <path
          d="M96,105 C107,102 120,108 125,123 C121,129 124,138 119,148 C110,145 103,136 98,125 C95,117 95,110 96,105 Z"
          fill={`url(#${uid}-belly)`}
          stroke="#3b332d"
          strokeWidth="1.3"
        />
        {/* Layered shaggy dorsal fur tufts along arched back */}
        <path
          d="M126,81 L139,71 L142,82 L156,77 L156,90 L169,92 L166,104 L177,111 L171,122"
          fill={`url(#${uid}-fur-dark)`}
          stroke="#191412"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Tattered leather loin wrap */}
        <path
          d="M104,155 C122,163 148,164 169,157 C171,168 164,178 153,181 C146,174 139,177 132,184 C122,179 112,176 102,174 Z"
          fill="#4a2e1a"
          stroke="#191412"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Fierce predatory lupine head, swept wolf ears & snarling jaw facing LEFT */}
        {/* Back & front pointed tufted wolf ears */}
        <path
          d="M99,70 L95,43 L112,62 Z"
          fill={`url(#${uid}-fur-dark)`}
          stroke="#191412"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M111,68 L119,40 L128,67 Z"
          fill={`url(#${uid}-fur)`}
          stroke="#191412"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M115,63 L120,48 L124,64 Z" fill="#8f6c62" />

        {/* Wolf cranium, cheek ruff & elongated upper snout */}
        <path
          d="M126,65 C135,76 135,91 124,101 C114,108 100,107 90,101 C78,99 66,95 57,91 C54,87 56,82 62,78 C72,73 84,68 95,64 C106,59 118,59 126,65 Z"
          fill={`url(#${uid}-fur)`}
          stroke="#191412"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Open snarling mouth, crimson tongue/gums & sharp fangs */}
        <path
          d="M60,91 C71,94 84,96 95,94 C93,103 82,107 69,105 C62,103 59,98 60,91 Z"
          fill="#7f1d1d"
          stroke="#191412"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Lower jaw fur rim */}
        <path
          d="M64,104 C76,108 89,107 99,101 L107,104 C96,112 78,113 64,107 Z"
          fill={`url(#${uid}-fur-dark)`}
          stroke="#191412"
          strokeWidth="1.8"
        />
        {/* Razor upper & lower canine fangs */}
        <path
          d="M64,92 L67,100 L71,93 M75,94 L77,99 L80,94 M69,104 L72,98 L75,104 M82,103 L84,98 L87,102"
          fill="#fefce8"
          stroke="#191412"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        {/* Wet black wolf nose */}
        <path
          d="M55,83 C58,79 64,80 65,84 C63,88 57,88 55,83 Z"
          fill="#141111"
        />
        {/* Glowing predatory amber-yellow eye under fierce brow ridge */}
        <path
          d="M84,74 C90,71 97,73 101,78 C95,80 88,80 84,74 Z"
          fill="#1a120b"
        />
        <path
          d="M86,75 C90,73 95,74 97,77 C93,79 88,78 86,75 Z"
          fill="#facc15"
        />
        <path d="M91,74.8 L91.8,77.6" stroke="#1a120b" strokeWidth="1.5" strokeLinecap="round" />

        {/* Near/right muscular clawed forelimb sweeping forward */}
        <path
          d="M132,107 C119,122 104,134 86,140 L90,155 C111,152 132,141 146,124 C150,117 143,106 132,107 Z"
          fill={`url(#${uid}-fur)`}
          stroke="#191412"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Shaggy elbow fur tuft */}
        <path d="M126,139 L136,148 L120,147" fill={`url(#${uid}-fur-dark)`} stroke="#191412" strokeWidth="1.7" strokeLinejoin="round" />
        {/* Sharp ivory talons */}
        <path
          d="M87,141 L66,138 L82,147 L63,152 L83,154 L71,163 L91,155 Z"
          fill="#f5f0e1"
          stroke="#191412"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/**
 * 3. Przeklęty Draugr (cursed_draugr) — Small, Draugr Faction, facing LEFT
 * Gaunt, sinewy ancient Nordic undead warrior: sunken corpse skull face, matted frosty beard,
 * glowing ice-cyan eyes, weathered horned Viking iron helm, ragged fur mantle, rusted banded cuirass,
 * tattered battle kilt & notched Nordic bearded axe.
 */
export function CursedDraugrArt({ className }: EnemyArtProps) {
  const uid = `draugr-${useId()}`;
  return (
    <svg viewBox="0 0 230 260" className={`overflow-visible ${className ?? ''}`} role="img" aria-label="Przeklęty Draugr">
      <defs>
        <linearGradient id={`${uid}-corpse`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7a939e" />
          <stop offset="55%" stopColor="#4f6570" />
          <stop offset="100%" stopColor="#2c3a42" />
        </linearGradient>
        <linearGradient id={`${uid}-iron`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#9aa5b1" />
          <stop offset="50%" stopColor="#52606d" />
          <stop offset="100%" stopColor="#28313b" />
        </linearGradient>
        <linearGradient id={`${uid}-horn`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f5f0e1" />
          <stop offset="65%" stopColor="#a89e8c" />
          <stop offset="100%" stopColor="#595044" />
        </linearGradient>
        <filter id={`${uid}-ice-glow`} x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#22d3ee" floodOpacity="0.95" />
        </filter>
      </defs>

      <g className="animate-idle-breathe">
        {/* Wielded notched Nordic bearded battleaxe (left/far hand) */}
        <path
          d="M72,158 L41,85 L49,82 L80,155 Z"
          fill="#4a3525"
          stroke="#14181c"
          strokeWidth="2"
        />
        {/* Chipped bearded Nordic iron axe head */}
        <path
          d="M44,92 C31,87 19,93 13,106 C17,114 23,121 20,130 C30,134 43,128 53,115 L48,108 L54,104 Z"
          fill={`url(#${uid}-iron)`}
          stroke="#14181c"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Polished notched cutting edge */}
        <path
          d="M15,107 C19,115 24,121 21,129"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Gaunt corpse far arm gripping axe */}
        <path
          d="M98,106 C84,116 71,126 57,131 L63,142 C78,136 92,127 104,117 Z"
          fill={`url(#${uid}-corpse)`}
          stroke="#14181c"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M55,129 C51,131 51,137 56,140 C60,141 65,138 64,133 C63,129 58,128 55,129 Z"
          fill={`url(#${uid}-corpse)`}
          stroke="#14181c"
          strokeWidth="1.8"
        />

        {/* Sinewy undead legs with ragged Nordic shin wraps */}
        <path
          d="M97,170 C90,189 85,208 81,232 C74,237 66,241 64,246 L94,247 C97,232 103,205 111,173 Z"
          fill={`url(#${uid}-corpse)`}
          stroke="#14181c"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M123,170 C131,189 138,208 144,232 C139,237 134,241 134,246 L163,245 C160,231 151,203 139,170 Z"
          fill="#3b4d57"
          stroke="#14181c"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Torn leather shin bindings */}
        <path
          d="M82,216 L97,221 M80,226 L96,230 M139,215 L154,212 M141,225 L157,222"
          stroke="#4f3723"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Rusted iron lamellar cuirass & tattered Nordic battle kilt */}
        <path
          d="M95,97 C110,92 128,93 141,100 C143,120 140,142 142,163 C126,169 108,169 91,163 C92,140 92,118 95,97 Z"
          fill={`url(#${uid}-iron)`}
          stroke="#14181c"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Rusted plate seams & iron rivets */}
        <path
          d="M94,122 C110,127 126,127 141,122 M93,140 C110,145 126,145 141,140"
          fill="none"
          stroke="#262f38"
          strokeWidth="2"
        />
        {/* Tattered fur-and-leather battle kilt */}
        <path
          d="M90,156 C108,163 128,163 144,156 L151,186 L137,178 L127,190 L115,179 L102,191 L85,181 Z"
          fill="#3d2d20"
          stroke="#14181c"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Ragged frost-dusted wolf fur shoulder mantle */}
        <path
          d="M84,96 C95,86 116,84 134,88 C144,91 151,98 153,108 L143,115 L134,107 L122,116 L109,108 L97,116 L86,107 Z"
          fill="#4a4038"
          stroke="#14181c"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Angular sunken undead Draugr skull-face & matted icy beard */}
        <path
          d="M97,67 C97,55 107,48 119,49 C130,50 136,59 135,71 C134,81 128,87 120,90 C112,92 103,89 99,81 C97,77 97,72 97,67 Z"
          fill={`url(#${uid}-corpse)`}
          stroke="#14181c"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Hollow cheekbone shadows & grimacing decayed teeth */}
        <path d="M100,74 C104,76 107,79 107,83 M122,76 C125,75 128,77 129,81" fill="none" stroke="#222e36" strokeWidth="1.6" />
        <path
          d="M104,80 C109,82 117,82 122,80 C121,84 117,86 113,86 C108,86 105,84 104,80 Z"
          fill="#161f24"
        />
        <path d="M107,81 L107,85 M111,81.5 L111,85.5 M115,81.5 L115,85.5 M119,81 L119,85" stroke="#cbd5e1" strokeWidth="1.2" />
        {/* Matted ancient grey-frost beard wisps */}
        <path
          d="M101,85 C102,94 105,101 109,104 C112,99 114,96 116,104 C120,100 124,94 126,86"
          fill="#64748b"
          stroke="#1e293b"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Glowing ethereal ice-cyan Draugr eyes */}
        <g filter={`url(#${uid}-ice-glow)`}>
          <path d="M102,69 C105,67.5 108,68 109,70.5 C106.5,72 103.5,71.5 102,69 Z" fill="#67e8f9" />
          <path d="M115,69.5 C118,68 121,68.5 122,71 C119.5,72.5 116.5,72 115,69.5 Z" fill="#67e8f9" />
        </g>

        {/* Weathered horned Nordic iron helmet */}
        {/* Sweeping curved bull horns */}
        <path
          d="M99,57 C86,52 78,40 81,26 C86,35 91,42 104,47 Z"
          fill={`url(#${uid}-horn)`}
          stroke="#14181c"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M133,57 C146,52 155,40 151,25 C146,35 140,42 128,47 Z"
          fill={`url(#${uid}-horn)`}
          stroke="#14181c"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Helmet iron dome & rusted brow band */}
        <path
          d="M94,65 C95,46 106,38 119,38 C132,38 140,48 140,65 C131,61 122,60 114,61 C106,61 99,63 94,65 Z"
          fill={`url(#${uid}-iron)`}
          stroke="#14181c"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path d="M107,60 L113,60 L111,72 L108,72 Z" fill={`url(#${uid}-iron)`} stroke="#14181c" strokeWidth="1.5" />

        {/* Near/right sinewy arm & iron bracer */}
        <path
          d="M136,109 C145,123 145,141 135,156 L124,151 C131,139 131,126 125,114 Z"
          fill={`url(#${uid}-corpse)`}
          stroke="#14181c"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M131,133 L143,137 L137,153 L125,149 Z"
          fill={`url(#${uid}-iron)`}
          stroke="#14181c"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
