import type { RiskLevel } from "@/modules/backoffice/domain/backoffice.types";
import { cn } from "@/shared/lib/utils";

const riskMap: Record<RiskLevel, { label: string; className: string }> = {
  low: {
    label: "Baixo risco",
    className: "border border-emerald-200 bg-emerald-100 text-emerald-700",
  },
  medium: {
    label: "Médio risco",
    className: "border border-amber-200 bg-amber-100 text-amber-700",
  },
  high: {
    label: "Alto risco",
    className: "border border-red-200 bg-red-100 text-red-700",
  },
};

export function RiskBadge({
  level,
  size = "md",
}: {
  level: RiskLevel;
  size?: "sm" | "md";
}) {
  const item = riskMap[level];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-medium",
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm",
        item.className,
      )}
    >
      {item.label}
    </span>
  );
}
