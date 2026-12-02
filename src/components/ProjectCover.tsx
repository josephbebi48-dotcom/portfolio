import { useId } from 'react';
import type { ProjectCover as CoverType } from '@/data/projects';
import { cn } from '@/lib/utils';

interface ProjectCoverProps {
  cover: CoverType;
  accent: [string, string];
  className?: string;
}

const stroke = 'rgba(180, 196, 255, 0.18)';
const soft = 'rgba(180, 196, 255, 0.1)';

export function ProjectCover({ cover, accent, className }: ProjectCoverProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gradId = `g-${uid}`;
  const glowId = `glow-${uid}`;
  const [a, b] = accent;

  return (
    <div
      className={cn('relative isolate h-full w-full overflow-hidden', className)}
      style={{
        background: `radial-gradient(120% 100% at 85% 0%, ${a}22, transparent 55%), radial-gradient(120% 100% at 0% 100%, ${b}1f, transparent 55%), #070a15`,
      }}
    >
      <svg
        viewBox="0 0 640 420"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="Aperçu généré du projet"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={a} />
            <stop offset="1" stopColor={b} />
          </linearGradient>
          <radialGradient id={glowId} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={a} stopOpacity="0.55" />
            <stop offset="1" stopColor={a} stopOpacity="0" />
          </radialGradient>
          <pattern id={`grid-${uid}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" fill="none" stroke={soft} strokeWidth="1" />
          </pattern>
        </defs>

        <rect width="640" height="420" fill={`url(#grid-${uid})`} opacity="0.5" />
        <circle cx="520" cy="80" r="180" fill={`url(#${glowId})`} />
        {renderCover(cover, gradId, a, b)}
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#05060d_0%,transparent_45%)] opacity-80" />
    </div>
  );
}

function renderCover(cover: CoverType, grad: string, a: string, b: string) {
  switch (cover) {
    case 'browser':
      return (
        <g>
          <rect x="58" y="54" width="524" height="320" rx="18" fill="#0a0e1d" stroke={stroke} />
          <line x1="58" y1="96" x2="582" y2="96" stroke={stroke} />
          <circle cx="84" cy="75" r="5" fill={`${a}`} opacity="0.9" />
          <circle cx="102" cy="75" r="5" fill={`${b}`} opacity="0.8" />
          <circle cx="120" cy="75" r="5" fill="#ffffff" opacity="0.18" />
          <rect x="150" y="66" width="150" height="18" rx="9" fill="#ffffff" opacity="0.05" />
          <rect x="92" y="128" width="190" height="15" rx="7" fill={`url(#${grad})`} opacity="0.85" />
          <rect x="92" y="154" width="150" height="15" rx="7" fill="#ffffff" opacity="0.1" />
          <rect x="92" y="196" width="150" height="8" rx="4" fill="#ffffff" opacity="0.08" />
          <rect x="92" y="212" width="120" height="8" rx="4" fill="#ffffff" opacity="0.06" />
          <rect x="92" y="244" width="96" height="30" rx="15" fill={`url(#${grad})`} opacity="0.9" />
          <rect x="200" y="244" width="76" height="30" rx="15" fill="none" stroke={stroke} />
          <rect x="330" y="128" width="214" height="186" rx="14" fill="#0d1428" stroke={stroke} />
          <circle cx="437" cy="208" r="46" fill="none" stroke={`url(#${grad})`} strokeWidth="1.5" opacity="0.8" />
          <circle cx="437" cy="208" r="28" fill={`url(#${grad})`} opacity="0.16" />
          <path d="M330 268 L378 238 L418 258 L470 214 L512 230 L544 196" fill="none" stroke={`url(#${grad})`} strokeWidth="2.5" opacity="0.9" />
          <circle cx="470" cy="214" r="4" fill={b} />
          <circle cx="544" cy="196" r="4" fill={a} />
          <rect x="92" y="304" width="452" height="42" rx="12" fill="#ffffff" opacity="0.03" stroke={stroke} />
        </g>
      );
    case 'dashboard':
      return (
        <g>
          <rect x="54" y="46" width="532" height="326" rx="20" fill="#0a0e1d" stroke={stroke} />
          <rect x="54" y="46" width="96" height="326" rx="20" fill="#0c1122" stroke={stroke} />
          <circle cx="102" cy="82" r="13" fill={`url(#${grad})`} opacity="0.9" />
          {[130, 164, 198, 232].map((y, i) => (
            <rect key={y} x="82" y={y} width="44" height="8" rx="4" fill="#ffffff" opacity={i === 0 ? 0.24 : 0.08} />
          ))}
          <rect x="170" y="72" width="150" height="14" rx="7" fill="#ffffff" opacity="0.16" />
          <rect x="170" y="98" width="90" height="8" rx="4" fill="#ffffff" opacity="0.07" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={170 + i * 136} y="130" width="120" height="72" rx="12" fill="#0d1428" stroke={stroke} />
              <rect x={184 + i * 136} y="146" width="40" height="7" rx="3.5" fill="#ffffff" opacity="0.1" />
              <rect x={184 + i * 136} y="162" width="62" height="18" rx="5" fill={`url(#${grad})`} opacity={0.85 - i * 0.15} />
              <rect x={184 + i * 136} y="188" width="86" height="5" rx="2.5" fill="#ffffff" opacity="0.07" />
            </g>
          ))}
          <rect x="170" y="220" width="260" height="132" rx="12" fill="#0d1428" stroke={stroke} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x={192 + i * 36}
              y={330 - (24 + ((i * 37) % 70))}
              width="16"
              height={24 + ((i * 37) % 70)}
              rx="5"
              fill={`url(#${grad})`}
              opacity={0.35 + i * 0.09}
            />
          ))}
          <rect x="446" y="220" width="112" height="132" rx="12" fill="#0d1428" stroke={stroke} />
          <circle cx="502" cy="286" r="34" fill="none" stroke={stroke} strokeWidth="8" />
          <circle cx="502" cy="286" r="34" fill="none" stroke={`url(#${grad})`} strokeWidth="8" strokeDasharray="150 214" strokeLinecap="round" transform="rotate(-90 502 286)" />
        </g>
      );
    case 'data':
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i} opacity={0.9 - i * 0.18}>
              <ellipse cx="320" cy={180 + i * 52} rx="112" ry="34" fill="#0c1224" stroke={stroke} />
              <path d={`M208 ${180 + i * 52} v18 a112 34 0 0 0 224 0 v-18`} fill="#0a0e1d" stroke={stroke} opacity="0.7" />
              <ellipse cx="320" cy={180 + i * 52} rx="70" ry="20" fill={`url(#${grad})`} opacity="0.16" />
            </g>
          ))}
          {[
            { x: 128, y: 120, r: 9 },
            { x: 148, y: 268, r: 6 },
            { x: 508, y: 128, r: 8 },
            { x: 500, y: 300, r: 6 },
            { x: 96, y: 196, r: 5 },
            { x: 548, y: 208, r: 5 },
          ].map((n, i) => (
            <g key={i}>
              <circle cx={n.x} cy={n.y} r={n.r + 8} fill={`url(#${grad})`} opacity="0.12" />
              <circle cx={n.x} cy={n.y} r={n.r} fill={`url(#${grad})`} />
            </g>
          ))}
          <path d="M137 120 L280 168 M154 268 L268 284 M500 128 L360 168 M494 300 L372 284 M101 196 L208 216 M543 208 L432 224" stroke={stroke} strokeDasharray="4 6" />
          <rect x="262" y="332" width="116" height="26" rx="13" fill="#0d1428" stroke={stroke} />
          <rect x="278" y="341" width="58" height="8" rx="4" fill={`url(#${grad})`} opacity="0.7" />
        </g>
      );
    case 'mobile':
      return (
        <g>
          <rect x="248" y="34" width="156" height="352" rx="30" fill="#0a0e1d" stroke={stroke} strokeWidth="1.5" />
          <rect x="260" y="46" width="132" height="328" rx="22" fill="#0c1122" />
          <rect x="300" y="56" width="52" height="7" rx="3.5" fill="#ffffff" opacity="0.12" />
          <rect x="276" y="80" width="72" height="12" rx="6" fill={`url(#${grad})`} opacity="0.9" />
          <rect x="276" y="100" width="48" height="6" rx="3" fill="#ffffff" opacity="0.1" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x="276" y={128 + i * 44} width="100" height="34" rx="9" fill="#0f1730" stroke={stroke} />
              <circle cx="294" cy={145 + i * 44} r="7" fill={`url(#${grad})`} opacity={0.9 - i * 0.15} />
              <rect x="308" y={139 + i * 44} width="46" height="6" rx="3" fill="#ffffff" opacity="0.14" />
              <rect x="308" y={151 + i * 44} width="30" height="5" rx="2.5" fill="#ffffff" opacity="0.07" />
            </g>
          ))}
          <rect x="276" y="310" width="100" height="26" rx="13" fill={`url(#${grad})`} opacity="0.9" />
          <rect x="276" y="350" width="100" height="4" rx="2" fill="#ffffff" opacity="0.06" />

          <rect x="70" y="120" width="132" height="88" rx="14" fill="#0d1428" stroke={stroke} transform="rotate(-6 136 164)" />
          <rect x="86" y="140" width="52" height="8" rx="4" fill={`url(#${grad})`} opacity="0.8" />
          <rect x="86" y="158" width="80" height="6" rx="3" fill="#ffffff" opacity="0.08" />
          <rect x="86" y="176" width="60" height="16" rx="8" fill="#ffffff" opacity="0.05" />

          <rect x="446" y="204" width="132" height="96" rx="14" fill="#0d1428" stroke={stroke} transform="rotate(5 512 252)" />
          <circle cx="478" cy="238" r="14" fill={`url(#${grad})`} opacity="0.7" />
          <rect x="500" y="230" width="56" height="7" rx="3.5" fill="#ffffff" opacity="0.12" />
          <rect x="500" y="246" width="36" height="6" rx="3" fill="#ffffff" opacity="0.07" />
          <rect x="464" y="268" width="92" height="6" rx="3" fill="#ffffff" opacity="0.06" />
        </g>
      );
    case 'schema':
      return (
        <g>
          <g>
            <rect x="70" y="80" width="158" height="104" rx="12" fill="#0c1224" stroke={stroke} />
            <rect x="70" y="80" width="158" height="28" rx="12" fill={`url(#${grad})`} opacity="0.28" />
            <rect x="84" y="90" width="52" height="7" rx="3.5" fill="#ffffff" opacity="0.35" />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <circle cx="88" cy={128 + i * 18} r="3" fill={a} opacity="0.8" />
                <rect x="100" y={124 + i * 18} width={70 - i * 12} height="6" rx="3" fill="#ffffff" opacity="0.1" />
              </g>
            ))}
          </g>
          <g>
            <rect x="410" y="80" width="158" height="104" rx="12" fill="#0c1224" stroke={stroke} />
            <rect x="410" y="80" width="158" height="28" rx="12" fill={`url(#${grad})`} opacity="0.28" />
            <rect x="424" y="90" width="60" height="7" rx="3.5" fill="#ffffff" opacity="0.35" />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <circle cx="428" cy={128 + i * 18} r="3" fill={b} opacity="0.8" />
                <rect x="440" y={124 + i * 18} width={78 - i * 14} height="6" rx="3" fill="#ffffff" opacity="0.1" />
              </g>
            ))}
          </g>
          <g>
            <rect x="240" y="232" width="158" height="112" rx="12" fill="#0c1224" stroke={stroke} />
            <rect x="240" y="232" width="158" height="28" rx="12" fill={`url(#${grad})`} opacity="0.28" />
            <rect x="254" y="242" width="48" height="7" rx="3.5" fill="#ffffff" opacity="0.35" />
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <circle cx="258" cy={280 + i * 15} r="3" fill={i % 2 ? b : a} opacity="0.8" />
                <rect x="270" y={276 + i * 15} width={90 - i * 10} height="6" rx="3" fill="#ffffff" opacity="0.1" />
              </g>
            ))}
          </g>
          <path d="M228 132 H410" stroke={`url(#${grad})`} strokeWidth="1.6" strokeDasharray="5 6" />
          <path d="M149 184 V270 H240" stroke={stroke} strokeWidth="1.6" strokeDasharray="5 6" fill="none" />
          <path d="M489 184 V270 H398" stroke={stroke} strokeWidth="1.6" strokeDasharray="5 6" fill="none" />
          <circle cx="319" cy="132" r="5" fill={a} />
          <circle cx="149" cy="230" r="4" fill={b} />
          <circle cx="489" cy="230" r="4" fill={a} />
          <rect x="270" y="352" width="98" height="22" rx="11" fill="#0d1428" stroke={stroke} />
          <circle cx="288" cy="363" r="4" fill={b} />
          <rect x="300" y="359" width="52" height="7" rx="3.5" fill="#ffffff" opacity="0.12" />
        </g>
      );
    case 'ui':
      return (
        <g>
          <rect x="96" y="96" width="200" height="132" rx="20" fill="#0d1428" stroke={stroke} transform="rotate(-8 196 162)" />
          <rect x="118" y="124" width="64" height="12" rx="6" fill={`url(#${grad})`} opacity="0.8" transform="rotate(-8 196 162)" />
          <rect x="118" y="150" width="120" height="7" rx="3.5" fill="#ffffff" opacity="0.1" transform="rotate(-8 196 162)" />
          <rect x="118" y="166" width="90" height="7" rx="3.5" fill="#ffffff" opacity="0.07" transform="rotate(-8 196 162)" />

          <rect x="330" y="70" width="216" height="150" rx="24" fill="#0d1428" stroke={stroke} transform="rotate(6 438 145)" />
          <circle cx="378" cy="116" r="20" fill={`url(#${grad})`} opacity="0.75" transform="rotate(6 438 145)" />
          <rect x="410" y="104" width="96" height="10" rx="5" fill="#ffffff" opacity="0.16" transform="rotate(6 438 145)" />
          <rect x="410" y="124" width="64" height="7" rx="3.5" fill="#ffffff" opacity="0.08" transform="rotate(6 438 145)" />
          <rect x="358" y="160" width="150" height="36" rx="18" fill={`url(#${grad})`} opacity="0.85" transform="rotate(6 438 145)" />

          <rect x="210" y="256" width="230" height="110" rx="22" fill="#0d1428" stroke={stroke} transform="rotate(-3 325 311)" />
          <rect x="234" y="282" width="90" height="9" rx="4.5" fill="#ffffff" opacity="0.16" transform="rotate(-3 325 311)" />
          <rect x="234" y="300" width="140" height="6" rx="3" fill="#ffffff" opacity="0.07" transform="rotate(-3 325 311)" />
          <circle cx="250" cy="334" r="10" fill={`url(#${grad})`} opacity="0.8" transform="rotate(-3 325 311)" />
          <circle cx="278" cy="334" r="10" fill={`url(#${grad})`} opacity="0.4" transform="rotate(-3 325 311)" />
          <circle cx="306" cy="334" r="10" fill="#ffffff" opacity="0.06" transform="rotate(-3 325 311)" />

          <circle cx="562" cy="286" r="34" fill={`url(#${grad})`} opacity="0.16" />
          <path d="M552 278 l24 10 -10 4 -4 10 -10 -24z" fill="#ffffff" opacity="0.8" />
          <g fill={a}>
            <circle cx="120" cy="292" r="4" opacity="0.8" />
            <circle cx="540" cy="60" r="3" opacity="0.7" />
            <circle cx="510" cy="330" r="3" opacity="0.6" />
          </g>
        </g>
      );
    default:
      return null;
  }
}
