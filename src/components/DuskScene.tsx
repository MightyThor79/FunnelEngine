import { useId } from "react";

export type SceneVariant = "facade" | "lobby" | "paper";

// Local SVG city-dusk stills. Abstract, material, and decorative.
export function DuskScene({ variant }: { variant: SceneVariant }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  if (variant === "facade") return <Facade uid={uid} />;
  if (variant === "lobby") return <Lobby uid={uid} />;
  return <Paper uid={uid} />;
}

function Facade({ uid }: { uid: string }) {
  const sky = `${uid}-sky`;
  const glow = `${uid}-glow`;
  // Sparse lit windows on a dusk facade grid.
  const lit = [
    [3, 4], [7, 2], [11, 6], [5, 9], [14, 3], [9, 11], [2, 13], [16, 8],
    [12, 14], [6, 16], [17, 15], [4, 20], [10, 19], [15, 21],
  ];
  return (
    <svg viewBox="0 0 800 1100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0" stopColor="#0a0d13" />
          <stop offset="0.45" stopColor="#151c2a" />
          <stop offset="0.75" stopColor="#2c2b3a" />
          <stop offset="1" stopColor="#5c4630" />
        </linearGradient>
        <radialGradient id={glow} cx="0.7" cy="1.05" r="0.9">
          <stop offset="0" stopColor="#b08c48" stopOpacity="0.4" />
          <stop offset="0.5" stopColor="#b08c48" stopOpacity="0.08" />
          <stop offset="1" stopColor="#b08c48" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="1100" fill={`url(#${sky})`} />
      <rect width="800" height="1100" fill={`url(#${glow})`} />
      {Array.from({ length: 20 }, (_, i) => (
        <rect key={`v${i}`} x={i * 42} y="0" width="1.5" height="1100" fill="#05070a" opacity="0.55" />
      ))}
      {Array.from({ length: 24 }, (_, i) => (
        <rect key={`h${i}`} x="0" y={i * 48} width="800" height="1" fill="#05070a" opacity="0.4" />
      ))}
      {lit.map(([cx, cy], i) => (
        <rect
          key={`w${i}`}
          x={cx * 42 + 6}
          y={cy * 48 + 8}
          width="30"
          height="32"
          fill={i % 3 === 0 ? "#d9bd85" : "#a88f5e"}
          opacity={0.16 + (i % 4) * 0.07}
        />
      ))}
      <rect width="800" height="1100" fill="#0e1116" opacity="0.18" />
    </svg>
  );
}

function Lobby({ uid }: { uid: string }) {
  const base = `${uid}-base`;
  const warm = `${uid}-warm`;
  const floor = `${uid}-floor`;
  return (
    <svg viewBox="0 0 900 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={base} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b0f16" />
          <stop offset="0.6" stopColor="#18202e" />
          <stop offset="1" stopColor="#111520" />
        </linearGradient>
        <radialGradient id={warm} cx="0.32" cy="0.55" r="0.75">
          <stop offset="0" stopColor="#d9bd85" stopOpacity="0.34" />
          <stop offset="0.45" stopColor="#b08c48" stopOpacity="0.12" />
          <stop offset="1" stopColor="#b08c48" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={floor} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9bd85" stopOpacity="0.12" />
          <stop offset="1" stopColor="#d9bd85" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="900" height="700" fill={`url(#${base})`} />
      <rect width="900" height="700" fill={`url(#${warm})`} />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={`m${i}`} x={i * 140 + 20} y="60" width="2" height="480" fill="#05070a" opacity="0.6" />
      ))}
      <rect x="0" y="58" width="900" height="2" fill="#05070a" opacity="0.55" />
      <rect x="0" y="540" width="900" height="3" fill="#05070a" opacity="0.7" />
      <rect x="120" y="300" width="90" height="240" fill="#d9bd85" opacity="0.14" />
      <rect x="250" y="330" width="70" height="210" fill="#d9bd85" opacity="0.09" />
      <rect x="0" y="543" width="900" height="157" fill={`url(#${floor})`} />
      <rect width="900" height="700" fill="#0e1116" opacity="0.16" />
    </svg>
  );
}

function Paper({ uid }: { uid: string }) {
  const base = `${uid}-base`;
  const lamp = `${uid}-lamp`;
  const sheet = `${uid}-sheet`;
  return (
    <svg viewBox="0 0 900 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={base} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c0f14" />
          <stop offset="1" stopColor="#171410" />
        </linearGradient>
        <radialGradient id={lamp} cx="0.75" cy="0.15" r="0.85">
          <stop offset="0" stopColor="#d9bd85" stopOpacity="0.3" />
          <stop offset="0.5" stopColor="#b08c48" stopOpacity="0.1" />
          <stop offset="1" stopColor="#b08c48" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={sheet} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe8da" />
          <stop offset="1" stopColor="#d8cfbc" />
        </linearGradient>
      </defs>
      <rect width="900" height="700" fill={`url(#${base})`} />
      <rect width="900" height="700" fill={`url(#${lamp})`} />
      <g transform="rotate(-4 450 400)">
        <rect x="255" y="185" width="390" height="470" fill="#05070a" opacity="0.5" />
        <rect x="250" y="180" width="390" height="470" fill={`url(#${sheet})`} />
        <rect x="250" y="180" width="390" height="6" fill="#b08c48" />
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={`l${i}`} x="290" y={260 + i * 34} width={i % 3 === 2 ? 200 : 300} height="4" fill="#9a917e" opacity="0.55" />
        ))}
        <rect x="290" y="580" width="120" height="14" fill="#b08c48" opacity="0.75" />
      </g>
      <rect width="900" height="700" fill="#0e1116" opacity="0.14" />
    </svg>
  );
}
