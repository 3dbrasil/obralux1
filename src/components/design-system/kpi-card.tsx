import React, { type ReactNode, type ComponentType, isValidElement } from "react";
import { GlassCard } from "@/components/page-shell";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

type KpiProps = {
  label?: string;
  title?: string;
  value: string;
  delta?: string;
  change?: string;
  isPositive?: boolean;
  trend?: "up" | "down" | "neutral";
  sub?: string;
  description?: string;
  badge?: string;
  bar?: number;
  icon?: ComponentType<{ className?: string }> | ReactNode;
  tone?: "gold" | "emerald" | "amber" | "rose" | "muted";
};

export function KpiCard({
  label,
  title,
  value,
  delta,
  change,
  isPositive = true,
  trend,
  sub,
  description,
  badge,
  bar,
  icon,
  tone = "gold",
}: KpiProps) {
  const displayLabel = label || title || "";
  const displayDelta = delta || change;
  const displaySub = sub || description || badge;
  const positive = trend ? trend === "up" : isPositive;

  const getToneStyle = () => {
    switch (tone) {
      case "emerald":
        return {
          bg: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
          barBg: "bg-emerald-500",
        };
      case "amber":
      case "gold":
        return {
          bg: "bg-amber-500/10 text-amber-500 border-amber-500/20",
          barBg: "bg-amber-500",
        };
      case "rose":
        return {
          bg: "bg-rose-500/10 text-rose-500 border-rose-500/20",
          barBg: "bg-rose-500",
        };
      default:
        return {
          bg: "bg-muted text-foreground border-border/50",
          barBg: "bg-primary",
        };
    }
  };

  const style = getToneStyle();

  const renderIcon = () => {
    if (!icon) return null;
    if (isValidElement(icon)) {
      return icon;
    }
    if (
      typeof icon === "function" ||
      (typeof icon === "object" && icon !== null && "render" in icon)
    ) {
      const IconComponent = icon as ComponentType<{ className?: string }>;
      return <IconComponent className="h-5 w-5" />;
    }
    return null;
  };

  return (
    <GlassCard className="relative overflow-hidden group">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          {displayLabel && (
            <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
              {displayLabel}
            </p>
          )}
          <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-tight pt-1">
            {value}
          </p>

          <div className="flex items-center gap-2 pt-1 text-xs text-muted-foreground">
            {displayDelta && (
              <span
                className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-semibold border ${
                  positive
                    ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                    : "bg-rose-500/10 text-rose-500 border-rose-500/20"
                }`}
              >
                {positive ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                {displayDelta}
              </span>
            )}
            {displaySub && <span className="truncate text-muted-foreground/80">{displaySub}</span>}
          </div>
        </div>

        {icon && (
          <div
            className={`h-10 w-10 rounded-xl grid place-items-center shrink-0 border transition-all duration-300 group-hover:scale-105 ${style.bg}`}
          >
            {renderIcon()}
          </div>
        )}
      </div>

      {typeof bar === "number" && (
        <div className="mt-4 space-y-1">
          <div className="h-1.5 w-full rounded-full bg-muted/50 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${style.barBg}`}
              style={{ width: `${Math.min(100, Math.max(0, bar))}%` }}
            />
          </div>
        </div>
      )}
    </GlassCard>
  );
}
