import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { BladeThumb, PartVisual } from "@/components/PartCard";
import { TypeBadge, Pill } from "@/components/ui/badge";
import { BITS } from "@/data/bits";
import { RATCHETS, ratchetSources } from "@/data/ratchets";
import { BEYS } from "@/data/beys";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";

type Kind = "blades" | "ratchets" | "bits";

function RatchetSources({ ratchetId }: { ratchetId: string }) {
  const srcs = ratchetSources(ratchetId);
  if (!srcs.length) return null;
  return (
    <div className="mt-2">
      <p className="text-[11px] tracking-wide text-subtle">原裝出自</p>
      <div className="mt-1.5 flex flex-wrap gap-1">
        {srcs.map((s) =>
          s.beyId ? (
            <Link
              key={`${s.code}-${s.beyId}`}
              to="/bey/$id"
              params={{ id: s.beyId }}
              className="rounded-full bg-surface px-2 py-1 font-display text-[11px] text-accent hover:text-fg"
            >
              {s.code} {s.nameZh}
            </Link>
          ) : (
            <span
              key={s.code + s.nameZh}
              className="rounded-full bg-surface px-2 py-1 font-display text-[11px] text-muted"
            >
              {s.code} {s.nameZh}
            </span>
          ),
        )}
      </div>
    </div>
  );
}

export const Route = createFileRoute("/parts")({
  validateSearch: (s: Record<string, unknown>) => ({
    kind: (["blades", "ratchets", "bits"].includes(s.kind as string) ? s.kind : "bits") as Kind,
    q: typeof s.q === "string" ? s.q : "",
  }),
  component: PartsPage,
});

function PartsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const kind = search.kind;
  const [q, setQ] = useState(search.q);

  const setKind = (k: Kind) => navigate({ search: { kind: k, q } });

  const nq = q.trim().toLowerCase();
  const bits = useMemo(
    () => BITS.filter((b) => !nq || `${b.id} ${b.nameZh} ${b.nameEn}`.toLowerCase().includes(nq)),
    [nq],
  );
  const ratchets = useMemo(
    () =>
      RATCHETS.filter((r) => {
        if (!nq) return true;
        const src = ratchetSources(r.id)
          .map((s) => `${s.code} ${s.nameZh}`)
          .join(" ");
        return `${r.id} ${r.nameZh} ${src}`.toLowerCase().includes(nq);
      }),
    [nq],
  );
  const blades = useMemo(
    () =>
      BEYS.filter(
        (b) =>
          !nq ||
          `${b.code} ${b.nameZh} ${b.nameEn}`.toLowerCase().includes(nq),
      ),
    [nq],
  );

  return (
    <AppShell>
      <h1 className="text-2xl font-medium tracking-tight">零件圖鑑</h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
        固鎖睇突齒、高度，同原裝出自邊隻陀螺。軸心睇底形。認到圖，改裝先唔會拎錯件。
      </p>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="搜零件編號或名稱，例如 9-60、Rush、六角"
        className="mt-5 h-12 w-full rounded-2xl bg-card px-4 text-sm shadow-border outline-none focus:ring-2 focus:ring-accent"
      />

      <div className="mt-4 flex gap-2">
        {(
          [
            ["bits", "軸心"],
            ["ratchets", "固鎖"],
            ["blades", "上蓋"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            className={cn(
              "min-h-11 rounded-full px-4 text-sm",
              kind === k ? "bg-fg text-bg" : "bg-surface text-muted",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {kind === "bits" ? (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {bits.map((b) => (
            <article key={b.id} className="rounded-2xl bg-card p-3 shadow-border">
              <div className="aspect-square overflow-hidden rounded-xl bg-surface">
                <PartVisual kind="bit" id={b.id} size={180} className="size-full" />
              </div>
              <div className="mt-1 flex items-center gap-1.5">
                <TypeBadge type={b.type} />
                <Pill>{b.height}</Pill>
              </div>
              <h2 className="mt-2 text-sm font-medium">
                {b.code} {b.nameZh}
              </h2>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">{b.look}</p>
              <p className="mt-2 text-xs leading-relaxed text-subtle">{b.use}</p>
            </article>
          ))}
        </div>
      ) : null}

      {kind === "ratchets" ? (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {ratchets.map((r) => (
            <article key={r.id} className="rounded-2xl bg-card p-3 shadow-border">
              <div className="aspect-square overflow-hidden rounded-xl bg-surface">
                <PartVisual kind="ratchet" id={r.id} size={180} className="size-full" />
              </div>
              <div className="mt-1 flex items-center gap-1.5">
                <Pill>{r.tier} 級</Pill>
                <Pill>{r.height / 10} mm</Pill>
              </div>
              <h2 className="mt-2 text-sm font-medium">
                {r.code} {r.nameZh}
              </h2>
              <RatchetSources ratchetId={r.id} />
              <p className="mt-2 text-xs leading-relaxed text-muted">{r.use}</p>
            </article>
          ))}
        </div>
      ) : null}

      {kind === "blades" ? (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {blades.map((b) => (
            <Link
              key={b.id}
              to="/bey/$id"
              params={{ id: b.id }}
              className="overflow-hidden rounded-2xl bg-card shadow-border"
            >
              <div className="aspect-square bg-surface">
                <BladeThumb bey={b} />
              </div>
              <div className="p-3">
                <TypeBadge type={b.type} />
                <p className="mt-1 text-sm font-medium">{b.nameZh}</p>
                <p className="font-display text-[11px] text-subtle">{b.code}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : null}

      {(kind === "bits" && bits.length === 0) ||
      (kind === "ratchets" && ratchets.length === 0) ||
      (kind === "blades" && blades.length === 0) ? (
        <p className="py-12 text-center text-sm text-muted">冇對應零件。</p>
      ) : null}
    </AppShell>
  );
}
