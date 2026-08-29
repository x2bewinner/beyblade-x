import type { BladeTheme } from "@/data/types";
import { cn } from "@/lib/utils";

function hsl(h: number, s: number, l: number, a = 1) {
  return `hsla(${h} ${s}% ${l}% / ${a})`;
}

function bladePath(n: number, style: BladeTheme["style"], cx: number, cy: number, r: number) {
  const pts: string[] = [];
  const steps = n * 8;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2 - Math.PI / 2;
    const wave =
      style === "round"
        ? 0.92 + 0.08 * Math.sin(t * n)
        : style === "jagged"
          ? 0.78 + 0.22 * Math.abs(Math.sin(t * n * 0.5))
          : style === "star"
            ? 0.72 + 0.28 * Math.pow(Math.abs(Math.cos(t * (n / 2))), 0.6)
            : style === "wing"
              ? 0.76 + 0.24 * Math.abs(Math.sin(t * (n / 2)))
              : style === "shield"
                ? 0.88 + 0.12 * Math.cos(t * n)
                : style === "heavy"
                  ? 0.84 + 0.16 * Math.abs(Math.cos(t * n))
                  : 0.7 + 0.3 * Math.pow(Math.abs(Math.cos(t * (n / 2))), 1.4);
    const x = cx + Math.cos(t) * r * wave;
    const y = cy + Math.sin(t) * r * wave;
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ") + " Z";
}

export function BladeFigure({
  theme,
  label,
  className,
  size = 160,
}: {
  theme: BladeTheme;
  label?: string;
  className?: string;
  size?: number;
}) {
  const { hue, sat, light, blades, style } = theme;
  const metal = hsl(hue, Math.max(sat - 20, 10), Math.min(light + 8, 70));
  const core = hsl(hue, sat, Math.max(light - 18, 18));
  const rim = hsl(hue, sat, Math.min(light + 18, 78));
  const uid = `b-${hue}-${blades}-${style}`;

  return (
    <svg viewBox="0 0 160 160" width={size} height={size} className={cn(className)} aria-hidden>
      <defs>
        <radialGradient id={`${uid}-g`} cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor={hsl(hue, sat, Math.min(light + 22, 80))} />
          <stop offset="55%" stopColor={metal} />
          <stop offset="100%" stopColor={core} />
        </radialGradient>
        <filter id={`${uid}-s`}>
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#000" floodOpacity="0.5" />
        </filter>
      </defs>
      <circle cx="80" cy="82" r="62" fill="#000" opacity="0.28" />
      <path d={bladePath(blades, style, 80, 76, 62)} fill={`url(#${uid}-g)`} stroke={rim} strokeWidth="2.2" filter={`url(#${uid}-s)`} />
      <circle cx="80" cy="76" r="22" fill={core} stroke={rim} strokeWidth="2" />
      <circle cx="80" cy="76" r="10" fill="#0c0e12" stroke="#4ec3f7" strokeWidth="1.4" />
      <circle cx="80" cy="76" r="3.5" fill="#4ec3f7" />
      {label ? (
        <text
          x="80"
          y="154"
          textAnchor="middle"
          fill="#8b95a3"
          fontFamily="Sora, ui-sans-serif, system-ui"
          fontSize="11"
        >
          {label}
        </text>
      ) : null}
    </svg>
  );
}
