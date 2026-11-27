import type { ProductKind } from '@/data/products';

/* Illustrated packshot for a product: tonal bottle/jar/tube shapes with a printed label,
   so the demo shop looks finished without product photography. */
export default function ProductArt({
  kind,
  tone,
  label,
  className,
}: {
  kind: ProductKind;
  tone: string;
  label: string;
  className?: string;
}) {
  const id = `pa-${kind}-${tone.replace('#', '')}`;
  const dark = '#2a2622';
  const body = (() => {
    switch (kind) {
      case 'dropper':
        return (
          <>
            <ellipse cx="100" cy="58" rx="15" ry="20" fill={dark} />
            <rect x="84" y="74" width="32" height="30" rx="5" fill="#b59a6a" />
            <rect x="68" y="102" width="64" height="118" rx="16" fill={`url(#${id})`} />
            <Label x={74} y={140} w={52} h={50} text={label} />
          </>
        );
      case 'jar':
        return (
          <>
            <rect x="40" y="104" width="120" height="30" rx="10" fill="#b59a6a" />
            <rect x="46" y="128" width="108" height="92" rx="18" fill={`url(#${id})`} />
            <Label x={58} y={150} w={84} h={46} text={label} />
          </>
        );
      case 'tube':
        return (
          <>
            <path d="M66 40 H134 L126 186 Q100 194 74 186 Z" fill={`url(#${id})`} />
            <rect x="66" y="36" width="68" height="10" rx="2" fill={tone} opacity="0.9" />
            <rect x="80" y="184" width="40" height="36" rx="6" fill={dark} />
            <Label x={76} y={86} w={48} h={60} text={label} />
          </>
        );
      case 'polish':
        return (
          <>
            <rect x="88" y="40" width="24" height="76" rx="5" fill={dark} />
            <rect x="70" y="112" width="60" height="108" rx="14" fill={`url(#${id})`} />
            <Label x={78} y={150} w={44} h={34} text={label} />
          </>
        );
      case 'spray':
        return (
          <>
            <rect x="84" y="48" width="34" height="30" rx="6" fill={dark} />
            <rect x="116" y="56" width="16" height="8" rx="3" fill={dark} />
            <rect x="90" y="76" width="20" height="18" fill="#b59a6a" />
            <rect x="66" y="92" width="68" height="128" rx="18" fill={`url(#${id})`} />
            <Label x={74} y={128} w={52} h={56} text={label} />
          </>
        );
      default:
        return (
          <>
            <rect x="82" y="36" width="36" height="16" rx="4" fill={dark} />
            <rect x="90" y="50" width="20" height="18" fill="#b59a6a" />
            <rect x="60" y="66" width="80" height="154" rx="20" fill={`url(#${id})`} />
            <Label x={68} y={112} w={64} h={64} text={label} />
          </>
        );
    }
  })();

  return (
    <svg viewBox="0 0 200 240" className={className} role="img" aria-label={label}>
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor={tone} />
          <stop offset="0.28" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="0.42" stopColor={tone} />
          <stop offset="1" stopColor={tone} stopOpacity="0.82" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="224" rx="62" ry="7" fill="#000" opacity="0.12" />
      {body}
    </svg>
  );
}

function Label({ x, y, w, h, text }: { x: number; y: number; w: number; h: number; text: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" fill="#fffdf8" opacity="0.92" />
      <line x1={x + 8} x2={x + w - 8} y1={y + h / 2 + 6} y2={y + h / 2 + 6} stroke="#2a2622" strokeOpacity="0.25" strokeWidth="1" />
      <text x={x + w / 2} y={y + h / 2} textAnchor="middle" fontSize="9" fontFamily="serif" fill="#2a2622" letterSpacing="0.5">
        {text}
      </text>
    </g>
  );
}
