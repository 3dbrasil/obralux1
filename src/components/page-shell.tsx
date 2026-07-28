import type { ReactNode } from "react";
import { Sparkles, Layers, ChevronRight } from "lucide-react";

export function PageShell({
  title,
  subtitle,
  eyebrow,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="px-4 py-6 md:px-8 md:py-10 space-y-8 max-w-[1600px] mx-auto stagger-children">
      {/* Breadcrumb & Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border/40 pb-6">
        <div className="min-w-0 space-y-2">
          {/* Breadcrumb / Eyebrow */}
          <div className="flex items-center gap-2 text-[11px] font-medium tracking-wider uppercase text-muted-foreground/80">
            <span className="flex items-center gap-1.5 text-foreground/80">
              <Layers className="h-3.5 w-3.5 text-amber-500" />
              Obralux
            </span>
            <ChevronRight className="h-3 w-3 text-muted-foreground/50" />
            <span className="truncate text-amber-500 font-semibold">
              {eyebrow ?? "Alphaville · Acabamentos"}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-none">
            {title}
          </h1>

          {subtitle && (
            <p className="text-sm md:text-[15px] leading-relaxed text-muted-foreground max-w-3xl">
              {subtitle}
            </p>
          )}
        </div>

        {actions && <div className="flex items-center gap-2.5 flex-wrap shrink-0">{actions}</div>}
      </header>

      {/* Main Content Area */}
      <div className="space-y-6 stagger-children">{children}</div>
    </div>
  );
}

export function GlassCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`glass-panel glass-card-hover rounded-2xl p-5 md:p-6 transition-all duration-300 relative overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}
