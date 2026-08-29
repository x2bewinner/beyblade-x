import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { BeyListCard, BladeThumb } from "@/components/PartCard";
import { TypeBadge } from "@/components/ui/badge";
import { BEYS, FEATURED_IDS } from "@/data/beys";
import { filterBeys } from "@/data/search";
import { TYPE_LABEL } from "@/data/labels";
import type { BeyType } from "@/data/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({ component: Home });

const EXAMPLES = ["BX-23", "UX-03", "鳳凰飛翼", "魔導神杖", "鯛鯊狂鱗", "空力天馬"];

function Home() {
  const [q, setQ] = useState("");
  const [series, setSeries] = useState("all");
  const [type, setType] = useState<BeyType | "all">("all");
  const results = useMemo(() => filterBeys({ q, series, type }), [q, series, type]);
  const featured = FEATURED_IDS.map((id) => BEYS.find((b) => b.id === id)!).filter(Boolean);
  const searching = q.trim().length > 0;

  return (
    <AppShell>
      <section className="relative overflow-hidden rounded-3xl bg-surface">
        <img
          src="/hero.jpg"
          alt=""
          className="absolute inset-0 size-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-bg/20" />
        <div className="relative px-5 pb-8 pt-10 sm:px-10 sm:pt-14">
          <p className="font-display text-xs tracking-[0.28em] text-accent">BEYBLADE X · 2026 META</p>
          <h1 className="mt-3 max-w-xl text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
            輸入型號，即刻睇點改最勁
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
            包哉 BX／UX／CX 主要上蓋。換邊粒固鎖、邊粒軸心，全部有圖方便記認。
          </p>

          <label className="relative mt-6 block">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="試下打 BX-23、鳳凰、Wizard Rod…"
              className="h-14 w-full rounded-2xl bg-bg/80 pl-12 pr-12 text-base text-fg shadow-border outline-none ring-accent/0 placeholder:text-subtle focus:ring-2 focus:ring-accent"
              autoComplete="off"
              autoCorrect="off"
            />
            {q ? (
              <button
                type="button"
                onClick={() => setQ("")}
                className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-muted hover:text-fg"
                aria-label="清除"
              >
                <X className="size-4" />
              </button>
            ) : null}
          </label>

          <div className="mt-3 flex flex-wrap gap-2">
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setQ(ex)}
                className="rounded-full bg-bg/60 px-3 py-1.5 text-xs text-muted shadow-border hover:text-fg"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      </section>

      {searching ? (
        <section className="mt-8">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-sm font-medium text-muted">搞到 {results.length} 款</h2>
          </div>
          {results.length === 0 ? (
            <EmptyQuery q={q} />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {results.map((bey) => (
                <BeyListCard key={bey.id} bey={bey} />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          <section className="mt-10">
            <h2 className="text-sm font-medium tracking-wide text-muted">賽場 T0／T1 必改</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {featured.map((bey) => (
                <Link
                  key={bey.id}
                  to="/bey/$id"
                  params={{ id: bey.id }}
                  className="group overflow-hidden rounded-2xl bg-card shadow-border transition-[box-shadow] hover:shadow-border-hover"
                >
                  <div className="aspect-square overflow-hidden bg-surface">
                    <BladeThumb bey={bey} className="size-full transition-transform duration-300 group-hover:scale-[1.03]" />
                  </div>
                  <div className="p-3">
                    <div className="flex items-center gap-1.5">
                      <span className="font-display text-[11px] text-accent">{bey.code}</span>
                      <TypeBadge type={bey.type} />
                    </div>
                    <p className="mt-1 truncate text-sm font-medium">{bey.nameZh}</p>
                    <p className="mt-0.5 font-display text-[11px] text-subtle">
                      {bey.recs[0].ratchet ?? "一體"} {bey.recs[0].bit}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm font-medium tracking-wide text-muted">全部型號</h2>
              <p className="text-xs text-subtle">{BEYS.length} 款上蓋</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {(["all", "BX", "UX", "CX"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSeries(s)}
                  className={cn(
                    "min-h-10 rounded-full px-3.5 text-sm",
                    series === s ? "bg-fg text-bg" : "bg-surface text-muted",
                  )}
                >
                  {s === "all" ? "全部系列" : s}
                </button>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["all", "attack", "stamina", "defense", "balance"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className={cn(
                    "min-h-10 rounded-full px-3.5 text-sm",
                    type === t ? "bg-card text-fg shadow-border" : "text-muted",
                  )}
                >
                  {t === "all" ? "全部類型" : TYPE_LABEL[t]}
                </button>
              ))}
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {results.map((bey) => (
                <BeyListCard key={bey.id} bey={bey} />
              ))}
            </div>
            {results.length === 0 ? (
              <p className="py-12 text-center text-sm text-muted">呢個篩選暫時冇型號。</p>
            ) : null}
          </section>
        </>
      )}
    </AppShell>
  );
}

function EmptyQuery({ q }: { q: string }) {
  return (
    <div className="rounded-2xl bg-card px-5 py-10 text-center shadow-border">
      <p className="font-medium">搞唔到「{q}」</p>
      <p className="mt-2 text-sm text-muted">試下用產品編號（BX-23、UX-03）或者中英文名。</p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {FEATURED_IDS.slice(0, 4).map((id) => {
          const bey = BEYS.find((b) => b.id === id);
          if (!bey) return null;
          return (
            <Link
              key={id}
              to="/bey/$id"
              params={{ id }}
              className="rounded-full bg-surface px-3 py-1.5 text-xs text-muted hover:text-fg"
            >
              {bey.nameZh}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
