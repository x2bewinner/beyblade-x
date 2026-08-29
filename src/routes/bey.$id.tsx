import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Bookmark, BookmarkCheck } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { BladeThumb } from "@/components/PartCard";
import { ComboPanel } from "@/components/ComboPanel";
import { TypeBadge, Pill } from "@/components/ui/badge";
import { BEY_MAP, BEYS } from "@/data/beys";
import { SERIES_LABEL, TYPE_LABEL, TYPE_HINT } from "@/data/labels";
import { useFavorites } from "@/lib/favorites";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/bey/$id")({ component: BeyPage });

function BeyPage() {
  const { id } = Route.useParams();
  const bey = BEY_MAP[id];
  const saved = useFavorites((s) => s.ids.includes(id));
  const toggle = useFavorites((s) => s.toggle);
  const [recIndex, setRecIndex] = useState(0);

  if (!bey) {
    return (
      <AppShell>
        <p className="text-muted">搞唔到呢款陀螺。</p>
        <Link to="/" className="mt-4 inline-block text-sm text-accent">
          返去搜尋
        </Link>
      </AppShell>
    );
  }

  const combo = bey.recs[recIndex] ?? bey.recs[0];
  const related = BEYS.filter((b) => b.type === bey.type && b.id !== bey.id).slice(0, 4);

  return (
    <AppShell>
      <Link
        to="/"
        className="mb-5 inline-flex min-h-10 items-center gap-1.5 text-sm text-muted hover:text-fg"
      >
        <ArrowLeft className="size-4" />
        返去搜尋
      </Link>

      <header className="grid gap-5 sm:grid-cols-[200px_1fr] sm:items-start">
        <div className="overflow-hidden rounded-3xl bg-card shadow-border">
          <BladeThumb bey={bey} className="w-full" size={280} />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-sm tracking-wide text-accent">{bey.code}</span>
            <TypeBadge type={bey.type} />
            <Pill>{bey.series}</Pill>
            <Pill>{bey.tier}</Pill>
            {bey.spin === "left" ? <Pill>左迴旋</Pill> : null}
            {bey.cx ? <Pill>CX 可拆上蓋</Pill> : null}
            {bey.integratedRatchet ? <Pill>固鎖一體</Pill> : null}
          </div>
          <h1 className="mt-2 text-3xl font-medium tracking-tight">{bey.nameZh}</h1>
          <p className="mt-1 font-display text-sm text-muted">{bey.nameEn}</p>
          {bey.weightG ? (
            <p className="mt-2 font-display text-xs text-subtle">{bey.weightG} g · {TYPE_HINT[bey.type]}</p>
          ) : (
            <p className="mt-2 text-xs text-subtle">{TYPE_HINT[bey.type]}</p>
          )}
          <p className="mt-4 text-sm leading-relaxed text-muted">{bey.why}</p>
          <button
            type="button"
            onClick={() => toggle(bey.id)}
            className={cn(
              "mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm",
              saved ? "bg-accent text-accent-fg" : "bg-surface text-fg shadow-border",
            )}
          >
            {saved ? <BookmarkCheck className="size-4" /> : <Bookmark className="size-4" />}
            {saved ? "已收藏" : "收藏呢款"}
          </button>
        </div>
      </header>

      <div className="mt-8 flex gap-2 overflow-x-auto pb-1">
        {bey.recs.map((rec, i) => (
          <button
            key={`${rec.ratchet}-${rec.bit}-${i}`}
            type="button"
            onClick={() => setRecIndex(i)}
            className={cn(
              "min-h-11 shrink-0 rounded-full px-4 text-sm",
              i === recIndex ? "bg-fg text-bg" : "bg-surface text-muted",
            )}
          >
            {rec.label}
            <span className="ml-2 font-display text-xs opacity-70">
              {rec.ratchet ?? "一體"} {rec.bit}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6">
        <ComboPanel bey={bey} combo={combo} stock={bey.stock} />
      </div>

      {bey.tips.length > 0 ? (
        <section className="mt-8 rounded-2xl bg-card p-5 shadow-border">
          <h2 className="text-sm font-medium">實戰提示</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
            {bey.tips.map((t) => (
              <li key={t} className="flex gap-2">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                {t}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {bey.codes.length > 1 ? (
        <p className="mt-4 text-xs text-subtle">
          相關商品：{bey.codes.join(" · ")} · {SERIES_LABEL[bey.series]}
        </p>
      ) : null}

      {related.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-sm font-medium text-muted">同類型可以睇</h2>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {related.map((r) => (
              <Link
                key={r.id}
                to="/bey/$id"
                params={{ id: r.id }}
                className="overflow-hidden rounded-2xl bg-card shadow-border"
              >
                <div className="aspect-square bg-surface">
                  <BladeThumb bey={r} />
                </div>
                <div className="p-2.5">
                  <p className="truncate text-sm">{r.nameZh}</p>
                  <p className="font-display text-[11px] text-subtle">{TYPE_LABEL[r.type]}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </AppShell>
  );
}
