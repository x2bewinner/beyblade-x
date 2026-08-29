import { MiniPart, SwapPartCard, BladeThumb } from "@/components/PartCard";
import { TypeBadge, Pill } from "@/components/ui/badge";
import { TYPE_LABEL } from "@/data/labels";
import type { Bey, Combo } from "@/data/types";
import { BIT_MAP } from "@/data/bits";
import { RATCHET_MAP } from "@/data/ratchets";
import { cn } from "@/lib/utils";

function ComboRow({ combo, dim }: { combo: Combo; dim?: boolean }) {
  return (
    <div className={cn("flex items-end justify-center gap-4", dim && "opacity-70")}>
      <MiniPart kind="ratchet" id={combo.ratchet} />
      <span className="mb-8 text-subtle">+</span>
      <MiniPart kind="bit" id={combo.bit} />
    </div>
  );
}

export function ComboPanel({ bey, combo, stock }: { bey: Bey; combo: Combo; stock: Combo }) {
  const ratchetChanged = (stock.ratchet ?? "") !== (combo.ratchet ?? "");
  const bitChanged = stock.bit !== combo.bit;
  const bit = BIT_MAP[combo.bit];
  const ratchet = combo.ratchet ? RATCHET_MAP[combo.ratchet] : undefined;

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="text-lg font-medium">{combo.label}</h2>
        <TypeBadge type={combo.role} />
        {combo.source ? <Pill>{combo.source}</Pill> : null}
      </div>
      <p className="text-pretty text-sm leading-relaxed text-muted">{combo.why}</p>

      <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
        <div className="rounded-2xl bg-card p-4 shadow-border">
          <p className="mb-2 text-center text-xs tracking-widest text-subtle">原裝</p>
          <ComboRow combo={stock} dim />
        </div>
        <div className="hidden justify-center sm:flex">
          <span className="grid size-10 place-items-center rounded-full bg-accent/15 text-accent">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
        <div className="rounded-2xl bg-card p-4 shadow-border ring-1 ring-accent/30">
          <p className="mb-2 text-center text-xs tracking-widest text-accent">改裝後</p>
          <ComboRow combo={combo} />
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-medium">要換嘅零件</h3>
        {bey.integratedRatchet ? (
          <p className="mb-3 text-xs text-muted">呢顆固鎖一體化，只能換軸心。</p>
        ) : null}
        <div className="grid gap-3 sm:grid-cols-2">
          {ratchetChanged ? (
            <SwapPartCard kind="ratchet" from={stock.ratchet} to={combo.ratchet} />
          ) : (
            <div className="rounded-2xl bg-card p-4 text-sm text-muted shadow-border">
              固鎖 {combo.ratchet ?? "一體"} 唔使換
              {ratchet ? ` · ${ratchet.nameZh}` : ""}
            </div>
          )}
          {bitChanged ? (
            <SwapPartCard kind="bit" from={stock.bit} to={combo.bit} />
          ) : (
            <div className="rounded-2xl bg-card p-4 text-sm text-muted shadow-border">
              軸心 {combo.bit} 唔使換
              {bit ? ` · ${bit.nameZh}` : ""}
            </div>
          )}
        </div>
        {!ratchetChanged && !bitChanged ? (
          <p className="mt-3 text-sm text-stamina">原裝已經係推薦配，可以直接上場。</p>
        ) : null}
      </div>

      <div className="flex items-center gap-3 rounded-2xl bg-surface p-3">
        <div className="size-14 overflow-hidden rounded-xl">
          <BladeThumb bey={bey} size={56} />
        </div>
        <div className="min-w-0 text-sm">
          <p className="text-muted">上蓋留住唔使換</p>
          <p className="font-medium">
            {bey.nameZh} · {TYPE_LABEL[bey.type]}
          </p>
        </div>
      </div>
    </section>
  );
}
