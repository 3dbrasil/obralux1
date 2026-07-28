import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GlassCard, PageShell } from "@/components/page-shell";
import { FormActionDialog } from "@/components/action-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, CalendarClock, Filter, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { KpiCard } from "@/components/design-system/kpi-card";

export const Route = createFileRoute("/cronograma")({
  head: () => ({
    meta: [
      { title: "Cronograma · Obralux SaaS" },
      {
        name: "description",
        content: "Cronograma físico da obra em formato Gantt com dependências e responsáveis.",
      },
      { property: "og:title", content: "Cronograma · Obralux SaaS" },
      { property: "og:description", content: "Gantt profissional para gestão de obras." },
    ],
  }),
  component: Cronograma,
});

type TaskItem = {
  n: string;
  s: number;
  d: number;
  r: string;
  st: "concluído" | "em andamento" | "planejado";
  c: string;
};

const tasks: TaskItem[] = [
  {
    n: "Gesso & forros decorativos",
    s: 0,
    d: 3,
    r: "Gesso&Cia",
    st: "concluído",
    c: "var(--chart-2)",
  },
  {
    n: "Contrapiso & regularização",
    s: 2,
    d: 3,
    r: "Equipe A",
    st: "concluído",
    c: "var(--chart-2)",
  },
  {
    n: "Porcelanato — áreas sociais",
    s: 5,
    d: 4,
    r: "Revest. SP",
    st: "em andamento",
    c: "var(--gold)",
  },
  {
    n: "Porcelanato — suítes & banhos",
    s: 7,
    d: 4,
    r: "Revest. SP",
    st: "em andamento",
    c: "var(--gold)",
  },
  {
    n: "Revestimento de parede",
    s: 9,
    d: 3,
    r: "Revest. SP",
    st: "em andamento",
    c: "var(--gold)",
  },
  {
    n: "Marcenaria — cozinha gourmet",
    s: 11,
    d: 4,
    r: "Marcenaria Nobre",
    st: "planejado",
    c: "var(--chart-3)",
  },
  {
    n: "Marcenaria — dormitórios",
    s: 13,
    d: 4,
    r: "Marcenaria Nobre",
    st: "planejado",
    c: "var(--chart-3)",
  },
  {
    n: "Louças & metais premium",
    s: 15,
    d: 3,
    r: "Deca Deca",
    st: "planejado",
    c: "var(--chart-3)",
  },
  {
    n: "Iluminação & automação LED",
    s: 16,
    d: 3,
    r: "Lumini",
    st: "planejado",
    c: "var(--chart-3)",
  },
  {
    n: "Pintura fina & acabamento",
    s: 18,
    d: 4,
    r: "Pintura Ideal",
    st: "planejado",
    c: "var(--chart-3)",
  },
  {
    n: "Vidros, boxes & espelhos",
    s: 21,
    d: 2,
    r: "Vidros Prime",
    st: "planejado",
    c: "var(--chart-3)",
  },
  {
    n: "Limpeza pós-obra & entrega",
    s: 23,
    d: 2,
    r: "Clean+",
    st: "planejado",
    c: "var(--chart-4)",
  },
];

const WEEKS = 26;

function Cronograma() {
  const [filter, setFilter] = useState<"todos" | "concluído" | "em andamento" | "planejado">(
    "todos",
  );

  const filteredTasks = tasks.filter((t) => (filter === "todos" ? true : t.st === filter));

  const countConcluido = tasks.filter((t) => t.st === "concluído").length;
  const countEmAndamento = tasks.filter((t) => t.st === "em andamento").length;
  const countPlanejado = tasks.filter((t) => t.st === "planejado").length;

  return (
    <PageShell
      title="Cronograma de Acabamentos"
      subtitle="Visualização Gantt semanal do planejamento físico da obra com atribuição de responsáveis e controle de progresso."
      actions={
        <>
          <Badge
            variant="outline"
            className="border-border/60 bg-muted/20 text-xs px-3 py-1 font-mono"
          >
            Semana 09 / {WEEKS}
          </Badge>
          <FormActionDialog
            trigger={
              <Button
                size="sm"
                className="rounded-xl h-9 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm gap-1.5 cursor-pointer"
              >
                <Plus className="h-4 w-4" /> Nova Tarefa
              </Button>
            }
            title="Nova Tarefa do Cronograma"
            description="Adicione uma etapa de acabamento à esteira de execução física."
            submitLabel="Adicionar Tarefa"
            successTitle="Tarefa registrada"
            successDescription="A etapa foi incluída no cronograma semanal."
            fields={[
              { id: "tarefa", label: "Nome da Tarefa", placeholder: "Ex: Instalação de rodapés" },
              { id: "responsavel", label: "Responsável", placeholder: "Ex: Marcenaria Nobre" },
              { id: "inicio", label: "Início Previsto", type: "date" },
              { id: "fim", label: "Fim Previsto", type: "date" },
              {
                id: "status",
                label: "Status",
                options: ["Planejado", "Em andamento", "Concluído"],
              },
              {
                id: "obs",
                label: "Observações Executivas",
                placeholder: "Condicionantes, liberações, requisitos...",
                textarea: true,
              },
            ]}
          />
        </>
      }
    >
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KpiCard
          label="Tarefas Concluídas"
          value={`${countConcluido}/${tasks.length}`}
          isPositive={true}
          delta="100% no prazo"
          sub="Gesso e contrapiso liberados"
          bar={(countConcluido / tasks.length) * 100}
          icon={CheckCircle2}
          tone="emerald"
        />
        <KpiCard
          label="Em Execução Ativa"
          value={`${countEmAndamento} frentes`}
          isPositive={true}
          sub="Assentamento de revestimentos"
          bar={50}
          icon={Clock}
          tone="amber"
        />
        <KpiCard
          label="A Iniciar em Breve"
          value={`${countPlanejado} etapas`}
          isPositive={true}
          sub="Marcenaria e louças/metais"
          icon={CalendarClock}
          tone="gold"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/40 pb-3">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-muted/20 border border-border/40 overflow-x-auto">
          <button
            onClick={() => setFilter("todos")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filter === "todos"
                ? "bg-card text-foreground shadow-xs border border-border/50"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Todas ({tasks.length})
          </button>
          <button
            onClick={() => setFilter("em andamento")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filter === "em andamento"
                ? "bg-amber-500/10 text-amber-500 border border-amber-500/30"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Em Andamento ({countEmAndamento})
          </button>
          <button
            onClick={() => setFilter("concluído")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filter === "concluído"
                ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/30"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Concluídas ({countConcluido})
          </button>
          <button
            onClick={() => setFilter("planejado")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filter === "planejado"
                ? "bg-card text-foreground border border-border/50"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Planejadas ({countPlanejado})
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
          <span className="h-2 w-2 rounded-full bg-emerald-500" /> Concluído
          <span className="h-2 w-2 rounded-full bg-amber-500 ml-2" /> Em Andamento
          <span className="h-2 w-2 rounded-full bg-slate-500 ml-2" /> Planejado
        </div>
      </div>

      {/* Gantt Chart Container */}
      <GlassCard className="overflow-x-auto p-4 md:p-6">
        <div className="min-w-[960px]">
          {/* Timeline Header */}
          <div
            className="grid text-xs font-bold text-muted-foreground pb-3 border-b border-border/50"
            style={{ gridTemplateColumns: `280px repeat(${WEEKS}, minmax(24px, 1fr)) 120px` }}
          >
            <div className="uppercase tracking-wider">Tarefa / Escopo</div>
            {Array.from({ length: WEEKS }).map((_, i) => {
              const isCurrentWeek = i === 8; // S9
              return (
                <div
                  key={i}
                  className={`text-center font-mono text-[10px] ${
                    isCurrentWeek
                      ? "text-amber-500 font-bold bg-amber-500/10 rounded-t py-0.5"
                      : "text-muted-foreground/70"
                  }`}
                >
                  S{i + 1}
                </div>
              );
            })}
            <div className="text-right uppercase tracking-wider pr-2">Responsável</div>
          </div>

          {/* Task Rows */}
          <div className="divide-y divide-border/30">
            {filteredTasks.map((t, idx) => {
              const isConcluido = t.st === "concluído";
              const isEmAndamento = t.st === "em andamento";

              return (
                <div
                  key={idx}
                  className="grid items-center py-3 hover:bg-muted/20 transition-colors rounded-lg group text-xs"
                  style={{ gridTemplateColumns: `280px repeat(${WEEKS}, minmax(24px, 1fr)) 120px` }}
                >
                  {/* Task Name & Badge */}
                  <div className="pr-3 space-y-0.5">
                    <p className="font-semibold text-foreground truncate group-hover:text-amber-500 transition-colors">
                      {t.n}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`inline-block text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded-full ${
                          isConcluido
                            ? "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
                            : isEmAndamento
                              ? "bg-amber-500/15 text-amber-500 border border-amber-500/30"
                              : "bg-muted/40 text-muted-foreground border border-border/40"
                        }`}
                      >
                        {t.st}
                      </span>
                    </div>
                  </div>

                  {/* Gantt Bar Columns */}
                  <div
                    className="col-span-26 relative h-6 rounded-lg bg-muted/20 overflow-hidden my-auto"
                    style={{ gridColumn: `2 / span ${WEEKS}` }}
                  >
                    {/* Grid vertical guidelines */}
                    <div className="absolute inset-0 grid grid-cols-26 pointer-events-none">
                      {Array.from({ length: WEEKS }).map((_, i) => (
                        <div
                          key={i}
                          className={`border-r border-border/20 ${i === 8 ? "bg-amber-500/5" : ""}`}
                        />
                      ))}
                    </div>

                    {/* Task Bar */}
                    <div
                      className={`absolute top-1 bottom-1 rounded-md shadow-xs flex items-center px-2 transition-all group-hover:brightness-110 ${
                        isConcluido
                          ? "bg-emerald-500 text-slate-950 font-bold"
                          : isEmAndamento
                            ? "bg-amber-500 text-slate-950 font-bold"
                            : "bg-slate-700/80 text-white"
                      }`}
                      style={{
                        left: `${(t.s / WEEKS) * 100}%`,
                        width: `${(t.d / WEEKS) * 100}%`,
                      }}
                    >
                      <span className="text-[10px] font-mono truncate">{t.d} sem</span>
                    </div>
                  </div>

                  {/* Responsável */}
                  <div className="text-right pl-2 pr-2">
                    <span className="text-[11px] font-medium text-muted-foreground bg-muted/30 px-2 py-0.5 rounded-md border border-border/40 truncate inline-block max-w-[110px]">
                      {t.r}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </GlassCard>
    </PageShell>
  );
}
