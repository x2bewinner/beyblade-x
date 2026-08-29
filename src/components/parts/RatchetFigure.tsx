import { RATCHET_MAP } from "@/data/ratchets";
import { cn } from "@/lib/utils";

const TIER_RING: Record<string, string> = {
  X: "#4ec3f7",
  S: "#7dccb8",
  A: "#c9cdd4",
  B: "#8b95a3",
  C: "#5c6570",
};

export function RatchetFigure({
  ratchetId,
  className,
  size = 120,
}: {
  ratchetId: string;
  className?: string;
  size?: number;
}) {
  const r = RATCHET_MAP[ratchetId];
  const bumps = typeof r?.bumps === "number" ? r.bumps : r?.bumps === "M" ? 8 : r?.bumps === "W" ? 6 : 4;
  const height = r?.height ?? 60;
  const ring = TIER_RING[r?.tier ?? "A"];
  const cx = 60;
  const cy = 62;
  const outer = 36;
  const inner = 14;

  const teeth = Array.from({ length: Math.max(bumps, 1) }).map((_, i) => {
    const a = (Math.PI * 2 * i) / Math.max(bumps, 1) - Math.PI / 2;
    const x = cx + Math.cos(a) * (outer + 7);
    const y = cy + Math.sin(a) * (outer + 7);
    return { x, y, a };
  });

  return (
    <svg
      viewBox="0 0 120 108"
      width={size}
      height={size * 0.9}
      className={cn("overflow-visible", className)}
      aria-hidden
    >
      <ellipse cx="60" cy="100" rx="30" ry="4" fill="#000" opacity="0.35" />
      <circle cx={cx} cy={cy} r={outer} fill="#2a3038" stroke={ring} strokeWidth="3" />
      <circle cx={cx} cy={cy} r={outer - 8} fill="#1a1e24" stroke="#3d4550" strokeWidth="1" />
      {bumps === 0 ? (
        <circle cx={cx} cy={cy} r={outer - 2} fill="none" stroke="#5c6570" strokeDasharray="3 4" />
      ) : (
        teeth.map((t, i) => (
          <rect
            key={i}
            x={t.x - 5}
            y={t.y - 5}
            width="10"
            height="10"
            rx="2"
            fill={ring}
            transform={`rotate(${(t.a * 180) / Math.PI + 45} ${t.x} ${t.y})`}
          />
        ))
      )}
      <circle cx={cx} cy={cy} r={inner} fill="#0c0e12" stroke="#4ec3f7" strokeWidth="1.4" />
      <circle cx={cx} cy={cy} r="5" fill="#4ec3f7" opacity="0.85" />
      <text
        x="60"
        y="16"
        textAnchor="middle"
        fill="#eef2f6"
        fontFamily="Sora, ui-sans-serif, system-ui"
        fontWeight="700"
        fontSize="15"
        letterSpacing="0.04em"
      >
        {ratchetId}
      </text>
      <text
        x="108"
        y="70"
        textAnchor="end"
        fill="#8b95a3"
        fontFamily="Sora, ui-sans-serif, system-ui"
        fontSize="9"
      >
        {height}
      </text>
    </svg>
  );
}
