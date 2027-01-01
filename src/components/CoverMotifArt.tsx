import type { CoverMotif } from '../types';

interface CoverMotifArtProps {
  motif: CoverMotif;
  color: string;
  className?: string;
}

export function CoverMotifArt({ motif, color, className = 'w-full h-full' }: CoverMotifArtProps) {
  const common = {
    viewBox: '0 0 120 120',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
    'aria-hidden': true as const,
  };

  switch (motif) {
    case 'botanical':
      return (
        <svg {...common}>
          <path d="M60 104V24" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M60 88C42 84 32 72 30 56C46 58 56 68 60 88Z" stroke={color} strokeWidth="1.1" />
          <path d="M60 76C78 72 88 60 90 44C74 46 64 56 60 76Z" stroke={color} strokeWidth="1.1" />
          <path d="M60 54C46 50 40 38 40 28C52 30 58 40 60 54Z" stroke={color} strokeWidth="1.1" />
          <path d="M60 44C72 40 78 30 78 22C68 24 62 32 60 44Z" stroke={color} strokeWidth="1.1" />
          <circle cx="60" cy="18" r="3" stroke={color} strokeWidth="1.1" />
        </svg>
      );
    case 'arch':
      return (
        <svg {...common}>
          <path d="M24 102V54C24 34.1177 40.1177 18 60 18C79.8823 18 96 34.1177 96 54V102" stroke={color} strokeWidth="1.2" />
          <path d="M36 102V56C36 42.7452 46.7452 32 60 32C73.2548 32 84 42.7452 84 56V102" stroke={color} strokeWidth="1" opacity="0.8" />
          <path d="M48 102V60C48 53.3726 53.3726 48 60 48C66.6274 48 72 53.3726 72 60V102" stroke={color} strokeWidth="1" opacity="0.6" />
          <line x1="16" y1="102" x2="104" y2="102" stroke={color} strokeWidth="1.2" />
          <circle cx="60" cy="70" r="3.5" fill={color} opacity="0.7" />
        </svg>
      );
    case 'compass':
      return (
        <svg {...common}>
          <circle cx="60" cy="60" r="38" stroke={color} strokeWidth="1.1" />
          <circle cx="60" cy="60" r="28" stroke={color} strokeWidth="0.8" strokeDasharray="2 3" opacity="0.7" />
          <path d="M60 16L66 54L104 60L66 66L60 104L54 66L16 60L54 54L60 16Z" stroke={color} strokeWidth="1.1" strokeLinejoin="round" />
          <circle cx="60" cy="60" r="4" fill={color} />
        </svg>
      );
    case 'astrolabe':
      return (
        <svg {...common}>
          <circle cx="60" cy="60" r="40" stroke={color} strokeWidth="1.2" />
          <ellipse cx="60" cy="60" rx="40" ry="18" stroke={color} strokeWidth="1" transform="rotate(-24 60 60)" />
          <ellipse cx="60" cy="60" rx="40" ry="18" stroke={color} strokeWidth="1" transform="rotate(32 60 60)" opacity="0.75" />
          <circle cx="60" cy="60" r="6" stroke={color} strokeWidth="1.2" />
          <line x1="60" y1="12" x2="60" y2="108" stroke={color} strokeWidth="0.8" opacity="0.6" />
          <circle cx="84" cy="36" r="2.5" fill={color} />
          <circle cx="34" cy="74" r="2" fill={color} opacity="0.8" />
        </svg>
      );
    case 'waves':
      return (
        <svg {...common}>
          <circle cx="60" cy="40" r="14" stroke={color} strokeWidth="1.1" />
          {[56, 68, 80, 92].map((y, idx) => (
            <path
              key={y}
              d={`M18 ${y} C32 ${y - 9}, 46 ${y + 9}, 60 ${y} C74 ${y - 9}, 88 ${y + 9}, 102 ${y}`}
              stroke={color}
              strokeWidth="1.15"
              opacity={1 - idx * 0.16}
            />
          ))}
        </svg>
      );
    case 'labyrinth':
      return (
        <svg {...common}>
          <rect x="20" y="20" width="80" height="80" stroke={color} strokeWidth="1.1" />
          <path d="M32 32H88V88H32V44H76V76H44V56H64V64" stroke={color} strokeWidth="1.1" strokeLinecap="square" />
          <circle cx="56" cy="64" r="3" fill={color} />
        </svg>
      );
    case 'crescent':
      return (
        <svg {...common}>
          <path
            d="M72 24C52.67 24 37 39.67 37 59C37 78.33 52.67 94 72 94C60.5 99.5 46.2 98.4 35.6 89.8C19.8 76.9 17.5 53.7 30.4 37.9C39.6 26.6 55 21.8 72 24Z"
            stroke={color}
            strokeWidth="1.2"
          />
          <circle cx="78" cy="42" r="2.2" fill={color} />
          <path d="M84 56L86 60L90 62L86 64L84 68L82 64L78 62L82 60L84 56Z" fill={color} opacity="0.85" />
          <circle cx="64" cy="52" r="1.5" fill={color} opacity="0.7" />
        </svg>
      );
    case 'colonnade':
      return (
        <svg {...common}>
          <line x1="18" y1="30" x2="102" y2="30" stroke={color} strokeWidth="1.3" />
          <line x1="22" y1="36" x2="98" y2="36" stroke={color} strokeWidth="0.8" opacity="0.7" />
          {[28, 44, 60, 76, 92].map((x) => (
            <g key={x}>
              <line x1={x} y1="36" x2={x} y2="92" stroke={color} strokeWidth="1.2" />
              <line x1={x - 3} y1="92" x2={x + 3} y2="92" stroke={color} strokeWidth="1" />
            </g>
          ))}
          <line x1="18" y1="96" x2="102" y2="96" stroke={color} strokeWidth="1.3" />
          <path d="M22 30L60 16L98 30" stroke={color} strokeWidth="1.1" />
        </svg>
      );
    case 'grid':
      return (
        <svg {...common}>
          <rect x="22" y="22" width="76" height="76" stroke={color} strokeWidth="1.1" />
          <line x1="47" y1="22" x2="47" y2="98" stroke={color} strokeWidth="0.9" opacity="0.75" />
          <line x1="73" y1="22" x2="73" y2="98" stroke={color} strokeWidth="0.9" opacity="0.75" />
          <line x1="22" y1="47" x2="98" y2="47" stroke={color} strokeWidth="0.9" opacity="0.75" />
          <line x1="22" y1="73" x2="98" y2="73" stroke={color} strokeWidth="0.9" opacity="0.75" />
          <rect x="47" y="47" width="26" height="26" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.1" />
          <line x1="22" y1="98" x2="98" y2="22" stroke={color} strokeWidth="0.9" opacity="0.55" />
        </svg>
      );
    case 'peaks':
      return (
        <svg {...common}>
          <circle cx="82" cy="34" r="9" stroke={color} strokeWidth="1.1" />
          <path d="M16 92L46 42L66 74L78 56L104 92H16Z" stroke={color} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M36 60L46 66L56 58" stroke={color} strokeWidth="0.9" opacity="0.75" />
          <line x1="16" y1="100" x2="104" y2="100" stroke={color} strokeWidth="0.9" opacity="0.6" />
        </svg>
      );
    case 'lantern':
      return (
        <svg {...common}>
          <line x1="60" y1="12" x2="60" y2="28" stroke={color} strokeWidth="1.1" />
          <path d="M46 28H74L80 38H40L46 28Z" stroke={color} strokeWidth="1.1" strokeLinejoin="round" />
          <rect x="44" y="38" width="32" height="44" rx="4" stroke={color} strokeWidth="1.2" />
          <line x1="54" y1="38" x2="54" y2="82" stroke={color} strokeWidth="0.9" opacity="0.6" />
          <line x1="66" y1="38" x2="66" y2="82" stroke={color} strokeWidth="0.9" opacity="0.6" />
          <path d="M60 50C56 56 56 64 60 68C64 64 64 56 60 50Z" fill={color} fillOpacity="0.45" stroke={color} strokeWidth="1" />
          <line x1="40" y1="88" x2="80" y2="88" stroke={color} strokeWidth="1.1" />
        </svg>
      );
    case 'quill':
      return (
        <svg {...common}>
          <path d="M88 22C66 26 44 46 34 78L28 96L46 90C76 80 94 56 98 30L88 22Z" stroke={color} strokeWidth="1.2" strokeLinejoin="round" />
          <line x1="28" y1="96" x2="88" y2="22" stroke={color} strokeWidth="0.9" />
          <line x1="24" y1="100" x2="96" y2="100" stroke={color} strokeWidth="1" opacity="0.6" />
        </svg>
      );
    case 'orbit':
      return (
        <svg {...common}>
          <circle cx="60" cy="60" r="10" stroke={color} strokeWidth="1.2" />
          <circle cx="60" cy="60" r="24" stroke={color} strokeWidth="0.9" opacity="0.7" />
          <circle cx="60" cy="60" r="38" stroke={color} strokeWidth="0.9" strokeDasharray="3 4" />
          <circle cx="84" cy="60" r="3" fill={color} />
          <circle cx="44" cy="26" r="2.5" fill={color} opacity="0.85" />
          <circle cx="94" cy="76" r="2" fill={color} opacity="0.75" />
        </svg>
      );
    case 'sunburst':
    default:
      return (
        <svg {...common}>
          <circle cx="60" cy="60" r="16" stroke={color} strokeWidth="1.2" />
          <circle cx="60" cy="60" r="6" fill={color} fillOpacity="0.45" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 60 + Math.cos(angle) * 24;
            const y1 = 60 + Math.sin(angle) * 24;
            const x2 = 60 + Math.cos(angle) * (i % 2 === 0 ? 44 : 36);
            const y2 = 60 + Math.sin(angle) * (i % 2 === 0 ? 44 : 36);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1.1" strokeLinecap="round" />;
          })}
        </svg>
      );
  }
}
