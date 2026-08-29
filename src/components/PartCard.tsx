import { Link } from "@tanstack/react-router";
import { BitFigure } from "@/components/parts/BitFigure";
import { RatchetFigure } from "@/components/parts/RatchetFigure";
import { BladeFigure } from "@/components/parts/BladeFigure";
import { TypeBadge, Pill } from "@/components/ui/badge";
import type { Bey } from "@/data/types";
import { BIT_MAP } from "@/data/bits";
import { RATCHET_MAP } from "@/data/ratchets";
import { cn } from "@/lib/utils";

export function BladeThumb({
  bey,
  size = 140,
  className,
}: {
  bey: Bey;
  size?: number;
  className?: string;
}) {
  if (bey.photo) {
    return (
      <img
        src={bey.photo}
        alt={bey.nameZh}
        width={size}
        height={size}
        className={cn("aspect-square w-full rounded-xl object-contain bg-surface", className)}
      />
    );
  }
  return (
    <div className={cn("grid place-items-center", className)}>
      <BladeFigure theme={bey.theme} size={size} />
    </div>
  );
}

export function PartVisual({
  kind,
  id,
  size = 120,
  className,
}: {
  kind: "blade" | "ratchet" | "bit";
  id: string;
  size?: number;
  className?: string;
}) {
  const src =
    kind === "bit"
      ? `/bits/${id}.jpg`
      : kind === "ratchet" && id !== "W-60"
        ? `/ratchets/${id}.jpg`
        : null;
  const meta = kind === "bit" ? BIT_MAP[id] : RATCHET_MAP[id];
  const alt = meta && "nameZh" in meta ? `${id} ${meta.nameZh}` : id;

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        className={cn("aspect-square object-contain", className)}
      />
    );
  }
  if (kind === "bit") return <BitFigure bitId={id} size={size} className={className} />;
  if (kind === "ratchet") return <RatchetFigure ratchetId={id} size={size} className={className} />;
  return null;
}

export function SwapPartCard({
  kind,
  from,
  to,
}: {
  kind: "ratchet" | "bit";
  from: string | null;
  to: string | null;
}) {
  const title = kind === "ratchet" ? "固鎖" : "軸心";
  const fromMeta =
    kind === "bit" ? BIT_MAP[from ?? ""] : from ? RATCHET_MAP[from] : undefined;
  const toMeta = kind === "bit" ? BIT_MAP[to ?? ""] : to ? RATCHET_MAP[to] : undefined;

  return (
    <div className="rounded-2xl bg-card p-4 shadow-border">
      <p className="mb-3 text-xs font-medium tracking-widest text-subtle uppercase">換{title}</p>
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="flex min-w-0 flex-1 flex-col items-center">
          {from ? (
            <PartVisual kind={kind} id={from} size={96} />
          ) : (
            <div className="grid size-24 place-items-center text-xs text-subtle">一體化</div>
          )}
          <p className="mt-1 font-display text-sm text-fg">{from ?? "—"}</p>
          <p className="text-[11px] text-muted">{fromMeta && "nameZh" in fromMeta ? fromMeta.nameZh : "原裝"}</p>
        </div>
        <div className="flex shrink-0 flex-col items-center gap-1 text-accent">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-[10px] tracking-wide text-muted">換成</span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col items-center">
          {to ? (
            <PartVisual kind={kind} id={to} size={96} />
          ) : (
            <div className="grid size-24 place-items-center text-xs text-subtle">—</div>
          )}
          <p className="mt-1 font-display text-sm text-accent">{to ?? "—"}</p>
          <p className="text-[11px] text-muted">{toMeta && "nameZh" in toMeta ? toMeta.nameZh : "改裝"}</p>
        </div>
      </div>
    </div>
  );
}

export function MiniPart({
  kind,
  id,
}: {
  kind: "ratchet" | "bit";
  id: string | null;
}) {
  if (!id) {
    return (
      <div className="flex flex-col items-center gap-1">
        <div className="grid size-16 place-items-center rounded-xl bg-surface text-[10px] text-subtle">一體</div>
        <span className="font-display text-xs text-muted">固鎖一體</span>
      </div>
    );
  }
  const meta = kind === "bit" ? BIT_MAP[id] : RATCHET_MAP[id];
  return (
    <Link
      to="/parts"
      search={{ kind: kind === "bit" ? "bits" : "ratchets", q: id }}
      className="flex flex-col items-center gap-1 rounded-xl p-1 transition-colors hover:bg-surface"
    >
      <PartVisual kind={kind} id={id} size={84} />
      <span className="font-display text-sm text-fg">{id}</span>
      <span className="text-[11px] text-muted">{meta && "nameZh" in meta ? meta.nameZh : kind === "bit" ? "軸心" : "固鎖"}</span>
    </Link>
  );
}

export function BeyListCard({ bey }: { bey: Bey }) {
  const best = bey.recs[0];
  return (
    <Link
      to="/bey/$id"
      params={{ id: bey.id }}
      className="group flex gap-3 rounded-2xl bg-card p-3 shadow-border transition-[box-shadow,transform] duration-(--motion-fast) ease-(--ease-out) hover:shadow-border-hover active:scale-[0.99]"
    >
      <div className="size-20 shrink-0 overflow-hidden rounded-xl bg-surface">
        <BladeThumb bey={bey} size={80} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="font-display text-xs tracking-wide text-accent">{bey.code}</span>
          <TypeBadge type={bey.type} />
          {bey.tier === "T0" || bey.tier === "T1" ? <Pill>{bey.tier}</Pill> : null}
        </div>
        <h3 className="mt-1 truncate text-base font-medium text-fg">{bey.nameZh}</h3>
        <p className="truncate text-xs text-muted">{bey.nameEn}</p>
        <p className="mt-1 font-display text-xs text-subtle">
          改 {best.ratchet ?? "一體"} {best.bit}
        </p>
      </div>
    </Link>
  );
}
