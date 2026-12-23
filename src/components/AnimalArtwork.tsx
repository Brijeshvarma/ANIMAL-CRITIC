import React from 'react';
import { SilhouetteType, Species } from '../types/wildlife';

interface AnimalArtworkProps {
  species: Species;
  variant?: 'portrait' | 'habitat' | 'range';
  compact?: boolean;
  className?: string;
}

function renderAnimalSilhouette(type: SilhouetteType, primary: string, secondary: string, accent: string) {
  switch (type) {
    case 'polar-bear':
      return (
        <g>
          <path d="M55 128 C52 104, 65 82, 92 78 C118 74, 146 77, 168 85 L186 78 C196 76, 206 84, 205 94 C203 102, 192 106, 182 107 L176 122 L177 150 L161 150 L158 128 L138 128 L135 150 L119 150 L120 126 C108 127, 94 126, 86 125 L82 150 L66 150 L67 128 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <circle cx="179" cy="79" r="4.5" fill={primary} stroke="#09251F" strokeWidth="1.8" />
          <circle cx="197" cy="91" r="2.6" fill="#09251F" />
          <circle cx="187" cy="87" r="2" fill="#09251F" />
          <path d="M62 126 Q55 130 58 136" stroke={secondary} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'arctic-fox':
    case 'wolf':
      return (
        <g>
          <path d="M44 128 C28 120, 26 102, 44 100 C58 98, 72 108, 86 104 C105 92, 134 90, 152 94 L166 72 L174 84 L182 70 L186 86 L204 94 C208 99, 200 106, 188 107 L170 116 L170 150 L156 150 L155 123 L134 125 L132 150 L119 150 L121 124 L96 124 L92 150 L79 150 L82 124 C67 132, 52 134, 44 128 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <path d="M32 110 Q42 105 56 112" stroke={secondary} strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.6" />
          <circle cx="186" cy="94" r="2.2" fill="#09251F" />
          <circle cx="202" cy="97" r="2.5" fill="#09251F" />
          {type === 'wolf' && <path d="M126 96 Q142 108 158 100" stroke={accent} strokeWidth="4" fill="none" opacity="0.45" />}
        </g>
      );
    case 'beluga':
    case 'vaquita':
      return (
        <g>
          <path d="M36 112 C48 92, 74 82, 114 82 C152 82, 182 90, 198 106 C204 112, 200 121, 186 122 C164 124, 146 122, 134 124 L118 140 L112 124 C90 123, 66 120, 48 118 L30 132 L36 115 L24 102 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          {type === 'vaquita' && (
            <>
              <path d="M114 82 L106 58 L128 83 Z" fill={secondary} stroke="#09251F" strokeWidth="1.8" />
              <circle cx="178" cy="105" r="5" fill="#09251F" opacity="0.8" />
              <circle cx="178" cy="105" r="2" fill="#F5F0E6" />
            </>
          )}
          {type === 'beluga' && <circle cx="178" cy="103" r="2.2" fill="#09251F" />}
        </g>
      );
    case 'narwhal':
      return (
        <g>
          <path d="M36 114 C56 90, 96 84, 138 90 C160 93, 174 102, 176 112 C177 121, 160 125, 136 124 L120 138 L114 124 C88 124, 62 120, 44 118 L28 132 L34 115 L22 101 Z" fill={primary} stroke="#09251F" strokeWidth="2" />
          <path d="M174 108 L226 96 L175 113 Z" fill="#F5F0E6" stroke="#967451" strokeWidth="1.5" />
          <path d="M185 106 L187 110 M196 103 L198 107 M207 101 L209 104" stroke="#967451" strokeWidth="1.2" />
          <circle cx="158" cy="106" r="2.2" fill="#09251F" />
        </g>
      );
    case 'blue-whale':
    case 'humpback-whale':
      return (
        <g>
          <path d="M24 112 C42 94, 78 78, 128 76 C168 74, 202 88, 212 106 C216 114, 202 122, 174 122 C152 122, 128 120, 108 118 L86 142 L94 117 C70 116, 48 116, 30 116 L16 132 L23 114 L14 98 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <path d="M116 116 C140 118, 168 118, 198 114" stroke={accent} strokeWidth="2.2" fill="none" strokeDasharray="4 3" />
          {type === 'humpback-whale' && (
            <path d="M118 114 C104 134, 88 148, 78 146 C74 145, 92 122, 106 112 Z" fill={accent} stroke="#09251F" strokeWidth="1.8" />
          )}
          <circle cx="186" cy="102" r="2.2" fill="#F5F0E6" />
        </g>
      );
    case 'penguin':
    case 'puffin':
      return (
        <g>
          <path d="M104 54 C118 46, 134 52, 136 66 C138 78, 146 96, 145 124 C144 142, 136 150, 120 150 C104 150, 95 140, 96 118 C97 96, 98 70, 104 54 Z" fill={primary} stroke="#09251F" strokeWidth="2" />
          <path d="M109 78 C122 76, 132 88, 131 124 C130 140, 124 146, 114 146 C106 146, 103 132, 104 108 Z" fill={secondary} />
          <path d="M134 62 L152 67 L135 72 Z" fill={accent} stroke="#09251F" strokeWidth="1.5" />
          <path d="M104 150 L96 155 M130 150 L138 155" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="126" cy="61" r="2.2" fill="#F5F0E6" />
        </g>
      );
    case 'snow-leopard':
    case 'tiger':
    case 'jaguar':
    case 'cheetah':
    case 'lynx':
      return (
        <g>
          <path d="M46 132 C26 142, 22 126, 36 118 C52 108, 66 114, 78 106 C96 86, 136 82, 162 88 L174 74 L182 82 L192 75 L194 88 C202 93, 202 104, 190 107 L174 114 L172 150 L157 150 L156 122 L134 123 L131 150 L116 150 L118 122 L92 122 L88 150 L73 150 L77 120 C64 122, 54 128, 46 132 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          {type === 'tiger' ? (
            <path d="M98 92 L95 112 M114 88 L112 114 M130 88 L128 114 M146 90 L144 114 M160 94 L158 112" stroke="#09251F" strokeWidth="3.2" strokeLinecap="round" />
          ) : (
            <g fill={secondary} opacity="0.75">
              <circle cx="100" cy="100" r="3" />
              <circle cx="116" cy="96" r="3.4" />
              <circle cx="132" cy="104" r="3" />
              <circle cx="146" cy="95" r="3.2" />
              <circle cx="158" cy="105" r="2.8" />
              <circle cx="88" cy="108" r="2.6" />
            </g>
          )}
          <circle cx="186" cy="92" r="2.2" fill="#09251F" />
        </g>
      );
    case 'giant-panda':
      return (
        <g>
          <path d="M62 122 C58 96, 78 78, 114 78 C144 78, 166 88, 174 102 C184 96, 196 102, 194 116 C192 126, 176 132, 162 132 L160 150 L142 150 L141 130 L108 130 L105 150 L87 150 L88 130 C74 132, 64 130, 62 122 Z" fill="#F5F0E6" stroke="#09251F" strokeWidth="2.2" />
          <path d="M128 80 C142 80, 152 94, 150 128 L138 128 L138 150 L158 150 L160 124 C164 100, 152 80, 128 80 Z" fill="#09251F" />
          <path d="M72 126 L88 126 L87 150 L105 150 L106 124 C90 118, 76 118, 72 126 Z" fill="#09251F" />
          <circle cx="176" cy="94" r="5" fill="#09251F" />
          <circle cx="192" cy="96" r="5" fill="#09251F" />
          <ellipse cx="184" cy="108" rx="4.5" ry="3.5" fill="#09251F" />
          <circle cx="184" cy="107" r="1.4" fill="#F5F0E6" />
        </g>
      );
    case 'asian-elephant':
    case 'african-elephant':
      return (
        <g>
          <path d="M54 116 C52 84, 78 66, 118 66 C148 66, 170 76, 178 92 C192 94, 200 112, 198 138 C197 148, 205 150, 208 144 C205 155, 190 156, 186 144 C183 130, 182 118, 172 118 L166 152 L148 152 L147 124 L116 126 L112 152 L94 152 L95 124 L76 124 L74 152 L58 152 L60 120 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <ellipse cx="152" cy="90" rx={type === 'african-elephant' ? 16 : 11} ry={type === 'african-elephant' ? 20 : 14} fill={secondary} stroke="#09251F" strokeWidth="1.8" />
          <path d="M178 112 Q196 122 204 114" stroke="#F5F0E6" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="173" cy="94" r="2.2" fill="#09251F" />
        </g>
      );
    case 'lion':
      return (
        <g>
          <path d="M54 128 C34 134, 30 120, 46 116 C60 112, 70 114, 80 104 C98 86, 130 82, 152 86 L160 150 L144 150 L142 122 L116 124 L112 150 L96 150 L98 122 L78 122 L75 150 L60 150 L62 122 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <circle cx="166" cy="92" r="24" fill="#78350F" stroke="#09251F" strokeWidth="2" />
          <circle cx="173" cy="92" r="14" fill={primary} stroke="#09251F" strokeWidth="1.8" />
          <circle cx="178" cy="89" r="2.2" fill="#09251F" />
        </g>
      );
    case 'giraffe':
      return (
        <g>
          <path d="M68 122 C66 102, 86 92, 118 92 L144 40 L152 34 L158 42 L168 48 L156 54 L144 106 L142 154 L130 154 L129 118 L104 118 L102 154 L90 154 L91 118 L76 118 L74 154 L64 154 L66 122 Z" fill={primary} stroke="#09251F" strokeWidth="2" />
          <g fill={secondary}>
            <rect x="86" y="100" width="8" height="8" rx="2" />
            <rect x="102" y="98" width="9" height="9" rx="2" />
            <rect x="118" y="102" width="8" height="8" rx="2" />
            <rect x="132" y="74" width="6" height="7" rx="1.5" />
            <rect x="138" y="58" width="6" height="6" rx="1.5" />
          </g>
          <circle cx="155" cy="45" r="2" fill="#09251F" />
        </g>
      );
    case 'rhino':
      return (
        <g>
          <path d="M52 122 C50 92, 74 76, 116 76 C146 76, 170 84, 184 96 L196 82 L198 102 L208 98 L205 112 C196 118, 182 120, 168 122 L166 150 L148 150 L146 128 L116 128 L114 150 L96 150 L98 126 L76 126 L74 150 L56 150 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <path d="M188 97 L197 74 L200 100 Z" fill="#F5F0E6" stroke="#09251F" strokeWidth="1.5" />
          <circle cx="178" cy="100" r="2.2" fill="#F5F0E6" />
        </g>
      );
    case 'gorilla':
    case 'orangutan':
      return (
        <g>
          <path d="M74 146 L72 114 C72 86, 94 70, 118 70 C140 70, 158 84, 162 104 L174 146 L156 146 L148 118 L128 120 L126 146 L108 146 L108 118 L92 120 L88 146 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <circle cx="144" cy="74" r="17" fill={primary} stroke="#09251F" strokeWidth="2" />
          <circle cx="148" cy="76" r="10" fill={secondary} opacity="0.65" />
          <circle cx="145" cy="74" r="2" fill="#09251F" />
          <circle cx="152" cy="74" r="2" fill="#09251F" />
        </g>
      );
    case 'sloth':
      return (
        <g>
          <path d="M36 66 L204 54" stroke="#78350F" strokeWidth="8" strokeLinecap="round" />
          <path d="M84 64 C78 88, 86 116, 114 118 C138 120, 154 98, 148 62 L134 62 L134 86 L100 88 L98 63 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <circle cx="144" cy="88" r="13" fill="#F5F0E6" stroke="#09251F" strokeWidth="1.8" />
          <circle cx="140" cy="87" r="2.2" fill="#09251F" />
          <circle cx="149" cy="87" r="2.2" fill="#09251F" />
        </g>
      );
    case 'sea-otter':
    case 'platypus':
      return (
        <g>
          <path d="M36 118 C48 106, 74 102, 116 102 C148 102, 174 92, 186 96 C198 100, 198 114, 182 118 C158 124, 128 126, 90 124 L42 130 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <circle cx="170" cy="100" r="10" fill={secondary} />
          <circle cx="174" cy="98" r="2" fill="#09251F" />
          {type === 'platypus' && <path d="M188 102 L210 106 L188 112 Z" fill="#475569" stroke="#09251F" strokeWidth="1.5" />}
        </g>
      );
    case 'koala':
      return (
        <g>
          <path d="M150 42 L150 156" stroke="#78350F" strokeWidth="10" strokeLinecap="round" />
          <ellipse cx="124" cy="106" rx="22" ry="28" fill={primary} stroke="#09251F" strokeWidth="2" />
          <circle cx="114" cy="70" r="11" fill={secondary} stroke="#09251F" strokeWidth="1.8" />
          <circle cx="140" cy="72" r="11" fill={secondary} stroke="#09251F" strokeWidth="1.8" />
          <circle cx="127" cy="76" r="16" fill={primary} stroke="#09251F" strokeWidth="2" />
          <ellipse cx="127" cy="79" rx="4.5" ry="6.5" fill="#09251F" />
          <circle cx="120" cy="73" r="1.8" fill="#09251F" />
          <circle cx="134" cy="73" r="1.8" fill="#09251F" />
        </g>
      );
    case 'quokka':
    case 'red-panda':
    case 'tasmanian-devil':
      return (
        <g>
          <path d="M46 126 C32 124, 34 110, 56 112 C76 94, 118 86, 146 92 C164 82, 182 86, 184 100 C186 112, 168 122, 152 124 L152 150 L136 150 L134 126 L104 126 L100 150 L84 150 L86 126 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <circle cx="164" cy="85" r="7" fill={secondary} stroke="#09251F" strokeWidth="1.8" />
          <circle cx="176" cy="96" r="2.2" fill="#09251F" />
          {type === 'red-panda' && (
            <path d="M42 118 L54 115 M60 116 L70 113" stroke="#09251F" strokeWidth="3.5" strokeLinecap="round" />
          )}
        </g>
      );
    case 'kakapo':
    case 'kiwi':
    case 'snowy-owl':
      return (
        <g>
          <ellipse cx="118" cy="108" rx="30" ry="34" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <circle cx="126" cy="72" r="18" fill={primary} stroke="#09251F" strokeWidth="2" />
          <circle cx="132" cy="70" r="3" fill="#09251F" />
          <path d={type === 'kiwi' ? 'M142 74 L184 86 L142 80 Z' : 'M142 70 L156 76 L142 80 Z'} fill={accent} stroke="#09251F" strokeWidth="1.6" />
          <path d="M108 140 L102 152 M128 140 L134 152" stroke="#967451" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );
    case 'sea-turtle':
      return (
        <g>
          <path d="M68 104 C72 76, 108 66, 146 76 C164 81, 174 94, 170 110 C158 124, 114 130, 74 118 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <path d="M168 92 C182 88, 194 94, 192 104 C190 112, 176 112, 168 108 Z" fill={accent} stroke="#09251F" strokeWidth="2" />
          <path d="M138 116 C126 144, 108 152, 102 146 C98 140, 112 124, 124 114 Z" fill={secondary} stroke="#09251F" strokeWidth="1.8" />
          <path d="M84 116 C72 136, 58 138, 56 132 C55 126, 68 118, 76 112 Z" fill={secondary} stroke="#09251F" strokeWidth="1.8" />
          <circle cx="182" cy="98" r="2.2" fill="#09251F" />
        </g>
      );
    case 'condor':
    case 'albatross':
    case 'macaw':
      return (
        <g>
          <path d="M24 88 C62 66, 98 84, 120 98 C142 84, 178 66, 216 88 C186 106, 154 112, 130 108 L120 132 L110 108 C86 112, 54 106, 24 88 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <circle cx="120" cy="88" r="10" fill={secondary} stroke="#09251F" strokeWidth="1.8" />
          <path d="M126 86 L139 90 L126 93 Z" fill={accent} stroke="#09251F" strokeWidth="1.5" />
        </g>
      );
    case 'hammerhead':
    case 'thresher-shark':
      return (
        <g>
          <path d="M30 108 L18 88 L46 102 C74 88, 124 86, 174 96 L192 90 L194 114 L176 110 C138 122, 92 122, 48 114 L22 130 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <path d="M114 89 L106 58 L130 90 Z" fill={secondary} stroke="#09251F" strokeWidth="1.8" />
          {type === 'thresher-shark' && <path d="M34 106 Q12 68 8 42 Q26 78 46 102 Z" fill={primary} stroke="#09251F" strokeWidth="1.8" />}
        </g>
      );
    case 'manta':
      return (
        <g>
          <path d="M120 68 C154 88, 198 102, 216 108 C184 122, 152 126, 124 126 L120 156 L116 126 C88 126, 56 122, 24 108 C42 102, 86 88, 120 68 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <path d="M108 74 L102 60 M132 74 L138 60" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );
    case 'monarch':
      return (
        <g>
          <path d="M118 104 C82 54, 34 56, 38 92 C42 114, 78 114, 114 112 C86 120, 62 142, 78 152 C96 160, 112 132, 118 116 C124 132, 140 160, 158 152 C174 142, 150 120, 122 112 C158 114, 194 114, 198 92 C202 56, 154 54, 118 104 Z" fill={primary} stroke="#09251F" strokeWidth="2.4" />
          <ellipse cx="118" cy="108" rx="4" ry="24" fill="#09251F" />
        </g>
      );
    case 'oryx':
    case 'saola':
      return (
        <g>
          <path d="M58 120 C56 96, 82 86, 124 88 L154 74 L168 80 L166 96 L148 106 L148 152 L134 152 L133 122 L100 122 L97 152 L83 152 L85 122 L70 122 L68 152 L56 152 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <path d="M156 74 Q124 38 96 42 M162 76 Q134 42 106 46" stroke={secondary} strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <circle cx="159" cy="82" r="2" fill="#09251F" />
        </g>
      );
    default:
      // pangolin, axolotl, amphi-frog, manatee, walrus
      return (
        <g>
          <path d="M54 118 C52 92, 82 78, 124 80 C156 82, 184 94, 186 112 C188 126, 162 134, 124 132 C86 130, 56 134, 54 118 Z" fill={primary} stroke="#09251F" strokeWidth="2.2" />
          <circle cx="168" cy="102" r="2.5" fill="#09251F" />
          <path d="M88 128 L84 148 M142 128 L146 148" stroke={secondary} strokeWidth="5" strokeLinecap="round" />
        </g>
      );
  }
}

export const AnimalArtwork: React.FC<AnimalArtworkProps> = ({
  species,
  variant = 'portrait',
  compact = false,
  className = '',
}) => {
  const [primary, secondary, accent] = species.palette;
  const isOcean = species.ecosystemTags.includes('ocean');
  const isPolar = species.ecosystemTags.includes('polar');

  if (compact) {
    return (
      <svg
        viewBox="0 0 240 180"
        className={`w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)] ${className}`}
        role="img"
        aria-label={species.commonName}
      >
        {renderAnimalSilhouette(species.silhouette, primary, secondary, accent)}
      </svg>
    );
  }

  const bgGradientId = `bg-${species.id}-${variant}`;

  return (
    <svg
      viewBox="0 0 320 220"
      className={`w-full h-full block ${className}`}
      role="img"
      aria-label={`${species.commonName} (${species.scientificName}) natural history illustration`}
    >
      <defs>
        <linearGradient id={bgGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={isPolar ? '#1B4958' : isOcean ? '#0D3B49' : '#163D32'} />
          <stop offset="55%" stopColor="#09251F" />
          <stop offset="100%" stopColor={variant === 'range' ? '#1E3A34' : '#133128'} />
        </linearGradient>
      </defs>

      <rect width="320" height="220" fill={`url(#${bgGradientId})`} />

      {/* Subtle museum topographical / latitude lines */}
      <g opacity="0.16" stroke="#F5F0E6" fill="none">
        <path d="M0 54 Q80 42 160 56 T320 48" strokeWidth="0.8" />
        <path d="M0 112 Q90 98 180 114 T320 106" strokeWidth="0.8" />
        <path d="M0 166 Q110 152 210 168 T320 160" strokeWidth="0.8" />
        <circle cx="248" cy="58" r="28" strokeWidth="0.8" strokeDasharray="3 4" />
      </g>

      {/* Variant-specific environmental framing */}
      {variant === 'habitat' && (
        <g opacity="0.42">
          <path d="M0 176 Q65 138 135 168 T275 148 L320 165 L320 220 L0 220 Z" fill={secondary} />
          <path d="M0 192 Q95 164 190 186 T320 176 L320 220 L0 220 Z" fill="#09251F" />
        </g>
      )}

      {variant === 'range' && (
        <g opacity="0.32" stroke="#F5F0E6" fill="none">
          <circle cx="160" cy="110" r="78" strokeWidth="1" />
          <ellipse cx="160" cy="110" rx="44" ry="78" strokeWidth="0.9" />
          <line x1="82" y1="110" x2="238" y2="110" strokeWidth="0.9" />
          <circle cx="160" cy="110" r="18" fill={accent} fillOpacity="0.28" stroke={accent} />
        </g>
      )}

      {/* Centered animal artwork plate */}
      <g transform="translate(40, 18)">
        {renderAnimalSilhouette(species.silhouette, primary, secondary, accent)}
      </g>

      {/* Archival plate hairline border & plate tag */}
      <rect x="10" y="10" width="300" height="200" fill="none" stroke="#F5F0E6" strokeOpacity="0.22" strokeWidth="1" />
      <text
        x="22"
        y="28"
        fill="#F5F0E6"
        fillOpacity="0.65"
        fontSize="8.5"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="1.6"
      >
        {variant === 'portrait' ? 'PLATE I · SPECIMEN' : variant === 'habitat' ? 'PLATE II · BIOME' : 'PLATE III · RANGE'}
      </text>
      <text
        x="298"
        y="28"
        textAnchor="end"
        fill="#F5F0E6"
        fillOpacity="0.7"
        fontSize="8.5"
        fontFamily="JetBrains Mono, monospace"
      >
        IUCN: {species.status}
      </text>
    </svg>
  );
};
