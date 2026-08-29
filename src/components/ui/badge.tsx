import { cn } from "@/lib/utils";
import type { BeyType } from "@/data/types";

const typeClass: Record<BeyType, string> = {
  attack: "bg-attack/15 text-attack ring-attack/30",
  defense: "bg-defense/15 text-defense ring-defense/30",
  stamina: "bg-stamina/15 text-stamina ring-stamina/30",
  balance: "bg-balance/15 text-balance ring-balance/30",
};

export function TypeBadge({ type, className }: { type: BeyType; className?: string }) {
  const label = { attack: "攻擊", defense: "防禦", stamina: "持久", balance: "均衡" }[type];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide ring-1 ring-inset",
        typeClass[type],
        className,
      )}
    >
      {label}
    </span>
  );
}

export function Pill({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium text-muted ring-1 ring-border",
        className,
      )}
    >
      {children}
    </span>
  );
}
