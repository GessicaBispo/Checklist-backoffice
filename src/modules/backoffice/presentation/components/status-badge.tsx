import type { TaskStatus } from "@/modules/backoffice/domain/backoffice.types";
import { cn } from "@/shared/lib/utils";

const statusMap: Record<TaskStatus, { label: string; className: string }> = {
  completed: {
    label: "Concluída",
    className: "border border-emerald-200 bg-emerald-100 text-emerald-700",
  },
  "in-progress": {
    label: "Em andamento",
    className: "border border-blue-200 bg-blue-100 text-blue-700",
  },
  blocked: {
    label: "Bloqueada",
    className: "border border-red-200 bg-red-100 text-red-700",
  },
  pending: {
    label: "Pendente",
    className: "border border-amber-200 bg-amber-100 text-amber-700",
  },
};

export function StatusBadge({
  status,
  size = "md",
}: {
  status: TaskStatus;
  size?: "sm" | "md";
}) {
  const item = statusMap[status];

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
