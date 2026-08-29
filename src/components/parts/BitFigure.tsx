import type { BitPart, TipShape } from "@/data/types";
import { BIT_MAP } from "@/data/bits";
import { cn } from "@/lib/utils";

const TYPE_FILL: Record<string, { body: string; accent: string; gear: string }> = {
  attack: { body: "#c45a48", accent: "#e8a090", gear: "#c9cdd4" },
  defense: { body: "#4a6fa8", accent: "#8eacd4", gear: "#c9cdd4" },
  stamina: { body: "#2f8f78", accent: "#7dccb8", gear: "#c9cdd4" },
  balance: { body: "#b8874a", accent: "#e0c08a", gear: "#c9cdd4" },
};

function Tip({ shape, c }: { shape: TipShape; c: { body: string; accent: string } }) {
  switch (shape) {
    case "flat":
    case "wide-flat":
      return <rect x="42" y="78" width={shape === "wide-flat" ? 36 : 28} height="10" rx="1.5" fill={c.body} transform={shape === "wide-flat" ? "translate(-4 0)" : undefined} />;
    case "low-flat":
    case "under-flat":
      return <rect x="44" y="82" width="32" height="8" rx="1" fill={c.body} />;
    case "needle":
    case "high-needle":
    case "under-needle":
    case "gear-needle":
    case "metal-needle":
      return <polygon points="60,96 54,78 66,78" fill={shape.includes("metal") ? "#b8c0cc" : c.body} />;
    case "ball":
    case "orb":
      return <circle cx="60" cy="86" r={shape === "orb" ? 12 : 9} fill={c.body} />;
    case "free-ball":
      return (
        <g>
          <rect x="48" y="74" width="24" height="16" rx="8" fill="none" stroke={c.accent} strokeWidth="2" />
          <circle cx="60" cy="82" r="6" fill={c.body} />
        </g>
      );
    case "taper":
    case "high-taper":
      return <polygon points="60,96 48,76 72,76" fill={c.body} />;
    case "hexa":
      return <polygon points="60,96 50,86 50,76 70,76 70,86" fill={c.body} />;
    case "elevate":
      return (
        <g>
          <rect x="50" y="70" width="20" height="10" rx="2" fill={c.accent} />
          <rect x="54" y="80" width="12" height="8" rx="1" fill={c.body} />
          <rect x="56" y="88" width="8" height="6" rx="1" fill={c.body} />
        </g>
      );
    case "level":
      return <rect x="38" y="82" width="44" height="6" rx="3" fill={c.body} />;
    case "point":
    case "spike":
      return <polygon points="60,94 55,76 65,76" fill={c.body} />;
    case "wedge":
      return <polygon points="46,78 74,78 70,92 50,84" fill={c.body} />;
    case "bound":
      return (
        <g>
          <rect x="52" y="70" width="16" height="12" rx="2" fill={c.accent} />
          <polygon points="60,96 56,82 64,82" fill={c.body} />
        </g>
      );
    case "cyclone":
      return <polygon points="44,78 76,80 72,90 48,86" fill={c.body} />;
    case "kick":
    case "jolt":
      return (
        <g>
          <rect x="44" y="78" width="32" height="7" rx="2" fill={c.body} />
          <polygon points="44,85 52,94 48,85" fill={c.accent} />
        </g>
      );
    case "quake":
      return <polygon points="42,78 52,86 58,78 66,88 78,78 74,92 46,92" fill={c.body} />;
    case "unite":
      return (
        <g>
          <ellipse cx="60" cy="82" rx="14" ry="6" fill="#2a2a2e" />
          <polygon points="60,94 56,80 64,80" fill={c.body} />
        </g>
      );
    case "glide":
      return (
        <g>
          <ellipse cx="60" cy="80" rx="22" ry="5" fill={c.accent} />
          <rect x="48" y="82" width="24" height="8" rx="2" fill={c.body} />
        </g>
      );
    case "rubber":
      return <rect x="44" y="78" width="32" height="12" rx="4" fill="#1f1f22" />;
    case "disc":
      return (
        <g>
          <ellipse cx="60" cy="80" rx="18" ry="5" fill={c.accent} />
          <polygon points="60,94 56,80 64,80" fill={c.body} />
        </g>
      );
    default:
      return <rect x="48" y="78" width="24" height="10" rx="2" fill={c.body} />;
  }
}

function Gear({ y, teeth, color }: { y: number; teeth: number; color: string }) {
  const n = Math.max(8, Math.min(16, teeth));
  return (
    <g>
      <rect x="38" y={y} width="44" height="7" rx="1.5" fill={color} />
      {Array.from({ length: n }).map((_, i) => (
        <rect
          key={i}
          x={38 + (44 / n) * i + 0.6}
          y={y - 3}
          width={44 / n - 1.2}
          height="3.5"
          rx="0.4"
          fill={color}
        />
      ))}
    </g>
  );
}

export function BitFigure({
  bitId,
  className,
  size = 120,
}: {
  bitId: string;
  className?: string;
  size?: number;
}) {
  const bit: BitPart | undefined = BIT_MAP[bitId];
  const type = bit?.type ?? "balance";
  const c = TYPE_FILL[type];
  const short = bitId.length <= 3;
  const isLow = bit?.tip.includes("low") || bit?.tip.includes("under") || bitId.startsWith("L") && bitId !== "L";
  const bodyH = isLow ? 22 : 32;
  const bodyY = isLow ? 50 : 40;

  return (
    <svg
      viewBox="0 0 120 108"
      width={size}
      height={size * 0.9}
      className={cn("overflow-visible", className)}
      aria-hidden
    >
      <defs>
        <linearGradient id={`bit-shine-${bitId}`} x1="0" x2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="100" rx="28" ry="4" fill="#000" opacity="0.35" />
      <Gear y={bodyY - 6} teeth={bit?.gear.includes("16") ? 16 : bit?.gear.includes("10") ? 10 : 12} color={c.gear} />
      <rect x="44" y={bodyY} width="32" height={bodyH} rx="4" fill={c.body} />
      <rect x="44" y={bodyY} width="10" height={bodyH} rx="4" fill={`url(#bit-shine-${bitId})`} />
      <rect x="50" y={bodyY + 4} width="20" height="6" rx="1" fill={c.accent} opacity="0.7" />
      <Tip shape={bit?.tip ?? "flat"} c={c} />
      <text
        x="60"
        y="18"
        textAnchor="middle"
        fill="#eef2f6"
        fontFamily="Sora, ui-sans-serif, system-ui"
        fontWeight="700"
        fontSize={short ? 16 : 13}
        letterSpacing="0.04em"
      >
        {bitId}
      </text>
    </svg>
  );
}
