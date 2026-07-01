import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  icon: Icon,
  iconClassName,
  note,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  iconClassName?: string;
  note?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border bg-card p-4 text-card-foreground">
      <div className="flex items-start justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span
          className={cn(
            "flex size-10 items-center justify-center rounded-lg text-white",
            iconClassName,
          )}
        >
          <Icon className="size-5" />
        </span>
      </div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
      {note ? (
        <div className="mt-1 text-xs text-muted-foreground">{note}</div>
      ) : null}
    </div>
  );
}
