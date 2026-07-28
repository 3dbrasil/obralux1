import type { ReactNode } from "react";
import { Circle, Clock } from "lucide-react";

export type TimelineEvent = {
  title: string;
  time: string;
  subtitle?: string;
  priority?: "alta" | "média" | "baixa";
  badge?: string;
  children?: ReactNode;
};

export function Timeline({ items }: { items: TimelineEvent[] }) {
  return (
    <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-border/50">
      {items.map((item, index) => {
        const dotColor =
          item.priority === "alta"
            ? "bg-rose-500 ring-rose-500/20"
            : item.priority === "média"
              ? "bg-amber-500 ring-amber-500/20"
              : "bg-emerald-500 ring-emerald-500/20";

        return (
          <div key={index} className="relative group">
            <div
              className={`absolute -left-6 top-1 h-3.5 w-3.5 rounded-full ring-4 transition-transform group-hover:scale-125 ${dotColor}`}
            />
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-semibold text-foreground leading-tight">{item.title}</p>
                <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1 font-mono">
                    <Clock className="h-3 w-3 text-muted-foreground/70" />
                    {item.time}
                  </span>
                  {item.subtitle && (
                    <>
                      <span>•</span>
                      <span className="text-foreground/80 truncate">{item.subtitle}</span>
                    </>
                  )}
                </div>
                {item.children}
              </div>
              {item.badge && (
                <span className="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted/40 border border-border/50 text-muted-foreground uppercase tracking-wider">
                  {item.badge}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
