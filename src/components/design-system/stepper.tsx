import { CheckCircle2, Clock, Circle } from "lucide-react";

export type StepItem = {
  n: string;
  v: number;
  description?: string;
  status?: "done" | "active" | "idle";
};

export function Stepper({ steps }: { steps: StepItem[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
      {steps.map((step, index) => {
        const done = step.v === 100 || step.status === "done";
        const idle = step.v === 0 || step.status === "idle";
        const active = !done && !idle;

        return (
          <div
            key={step.n}
            className={`relative rounded-xl p-4 border transition-all duration-300 ${
              done
                ? "bg-amber-500/5 border-amber-500/30 text-foreground shadow-xs"
                : active
                  ? "bg-background/80 border-amber-500/50 ring-1 ring-amber-500/20 text-foreground"
                  : "bg-muted/10 border-border/40 text-muted-foreground opacity-60"
            }`}
          >
            <div className="flex items-center justify-between text-[10px] tracking-wider uppercase font-mono text-muted-foreground mb-1.5">
              <span>ETAPA {String(index + 1).padStart(2, "0")}</span>
              {done ? (
                <span className="text-amber-500 flex items-center gap-1 font-semibold">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Concluído
                </span>
              ) : active ? (
                <span className="text-amber-500 flex items-center gap-1 font-semibold animate-pulse">
                  <Clock className="h-3.5 w-3.5" />
                  Em andamento
                </span>
              ) : (
                <Circle className="h-3 w-3 text-muted-foreground/40" />
              )}
            </div>

            <p className="text-xs font-semibold text-foreground leading-tight truncate">{step.n}</p>

            <div className="mt-3 flex items-baseline justify-between">
              <span className="font-display text-2xl font-bold tabular-nums leading-none">
                {step.v}
                <span className="text-xs text-muted-foreground font-sans ml-0.5">%</span>
              </span>
            </div>

            <div className="mt-2.5 h-1.5 w-full rounded-full bg-muted/50 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  done || active ? "bg-amber-500" : "bg-muted-foreground/30"
                }`}
                style={{ width: `${step.v}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
