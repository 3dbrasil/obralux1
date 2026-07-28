import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GlassCard, PageShell } from "@/components/page-shell";
import { FormActionDialog } from "@/components/action-dialog";
import { KpiCard } from "@/components/design-system/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sun,
  Users,
  AlertTriangle,
  Plus,
  Calendar,
  CheckCircle2,
  FileText,
  Clock,
  Camera,
  MapPin,
} from "lucide-react";

export const Route = createFileRoute("/diario")({
  head: () => ({
    meta: [
      { title: "Diário de Obra · Obralux SaaS" },
      {
        name: "description",
        content: "Relatório diário de obra com clima, efetivo, atividades e ocorrências.",
      },
      { property: "og:title", content: "Diário de Obra · Obralux SaaS" },
      { property: "og:description", content: "Diário de obra digital." },
    ],
  }),
  component: Diario,
});

type DiarioLog = {
  data: string;
  clima: string;
  efetivo: number;
  autor: string;
  status: "Normal" | "Alerta" | "Crítico";
  atividades: string[];
  ocorrencias?: string;
  fotosCount?: number;
};

const diarioLogs: DiarioLog[] = [
  {
    data: "28/07/2026 (Hoje)",
    clima: "Ensolarado · 26°C",
    efetivo: 14,
    autor: "Eng. Roberto Mendes",
    status: "Normal",
    atividades: [
      "Assentamento de porcelanato 90x90 na sala de estar (22m² concluídos)",
      "Aplicação de massa corrida acrílica nos quartos do pavimento superior",
      "Recebimento do lote de perfis LED e fitas 24V da Lumini",
    ],
    ocorrencias: "Nenhuma anormalidade ou atraso registrado durante o expediente.",
    fotosCount: 6,
  },
  {
    data: "27/07/2026",
    clima: "Parcialmente Nublado · 23°C",
    efetivo: 16,
    autor: "Mestre de Obra Carlos",
    status: "Alerta",
    atividades: [
      "Início da montagem de bancadas de quartzo na cozinha gourmet",
      "Passagem de tubulação de iluminação do hall de entrada",
    ],
    ocorrencias:
      "Atraso de 40min na entrega do caminhão de rejunte epóxi due a trânsito na marginal.",
    fotosCount: 4,
  },
  {
    data: "26/07/2026",
    clima: "Ensolarado · 28°C",
    efetivo: 18,
    autor: "Eng. Roberto Mendes",
    status: "Normal",
    atividades: [
      "Conclusão do forro de gesso acartonado da suíte master",
      "Lixamento e limpeza técnica das superfícies preparadas",
    ],
    fotosCount: 8,
  },
];

function Diario() {
  return (
    <PageShell
      title="Diário de Obra Digital (RDO)"
      subtitle="Relatório diário oficial de canteiro: clima, efetivo técnico, ocorrências, fotos e serviços realizados."
      actions={
        <FormActionDialog
          trigger={
            <Button
              size="sm"
              className="rounded-xl h-9 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm gap-1.5 cursor-pointer"
            >
              <Plus className="h-4 w-4" /> Novo Registro Diário
            </Button>
          }
          title="Novo Registro do Diário de Obra"
          description="Anotação oficial do dia para acompanhamento técnico."
          submitLabel="Salvar Diário"
          successTitle="Diário Salvo"
          successDescription="O relatório do dia foi publicado na linha do tempo."
          fields={[
            { id: "data", label: "Data do Registro", type: "date" },
            { id: "clima", label: "Condição Climática", placeholder: "Ex: Ensolarado · 25°C" },
            {
              id: "efetivo",
              label: "Número de Colaboradores",
              type: "number",
              placeholder: "Ex: 14",
            },
            {
              id: "atividades",
              label: "Atividades Realizadas no Dia",
              placeholder: "Descreva as frentes de trabalho...",
              textarea: true,
            },
            {
              id: "ocorrencias",
              label: "Ocorrências ou Impedimentos",
              placeholder: "Atrasos, paralisações, acidentes, imprevistos...",
              textarea: true,
            },
          ]}
        />
      }
    >
      {/* Field Overview KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KpiCard
          label="Clima Atual no Canteiro"
          value="26°C · Sol"
          isPositive={true}
          sub="Condições perfeitas para cura de rejunte"
          icon={Sun}
          tone="amber"
        />
        <KpiCard
          label="Efetivo Presente Hoje"
          value="14 colaboradores"
          isPositive={true}
          sub="3 equipes em frentes ativas"
          icon={Users}
          tone="gold"
        />
        <KpiCard
          label="Ocorrências Registradas"
          value="1 alerta leve"
          isPositive={true}
          sub="Logística de entregas sanada"
          icon={AlertTriangle}
          tone="emerald"
        />
      </div>

      {/* RDO Feed Timeline */}
      <div className="space-y-4">
        <div className="border-b border-border/40 pb-2 flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-foreground">
            Histórico do Diário de Campo
          </h3>
          <Badge
            variant="outline"
            className="font-mono text-xs border-amber-500/30 text-amber-500 bg-amber-500/10"
          >
            Últimos Registros
          </Badge>
        </div>

        {diarioLogs.map((log, idx) => {
          const isAlerta = log.status === "Alerta";

          return (
            <GlassCard
              key={idx}
              className="p-5 space-y-4 border-border/60 hover:border-amber-500/40"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/30 pb-3">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-amber-500/10 border border-amber-500/30 grid place-items-center shrink-0">
                    <Calendar className="h-4 w-4 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-foreground">{log.data}</h4>
                    <p className="text-xs text-muted-foreground">{log.autor}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-muted-foreground bg-muted/30 px-2 py-0.5 rounded-md border border-border/40">
                    {log.clima}
                  </span>
                  <span className="text-xs font-mono font-bold text-foreground bg-muted/30 px-2 py-0.5 rounded-md border border-border/40">
                    {log.efetivo} trab.
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                      isAlerta
                        ? "bg-amber-500/15 text-amber-500 border border-amber-500/30"
                        : "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
                    }`}
                  >
                    {log.status}
                  </span>
                </div>
              </div>

              {/* Atividades */}
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-foreground uppercase tracking-wider font-mono">
                  Atividades Executadas
                </p>
                <ul className="space-y-1">
                  {log.atividades.map((act, i) => (
                    <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ocorrências */}
              {log.ocorrencias && (
                <div className="p-3 rounded-xl bg-muted/20 border border-border/40 space-y-1 text-xs">
                  <p className="font-bold text-foreground flex items-center gap-1.5">
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                    Ocorrência de Campo
                  </p>
                  <p className="text-muted-foreground leading-relaxed text-[11px]">
                    {log.ocorrencias}
                  </p>
                </div>
              )}

              {/* Photos Badge */}
              {log.fotosCount && (
                <div className="flex items-center justify-between pt-2 border-t border-border/30 text-xs">
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    <Camera className="h-3.5 w-3.5 text-amber-500" />
                    <strong>{log.fotosCount} fotografias</strong> anexadas
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 text-xs font-semibold text-amber-500 hover:text-amber-400 cursor-pointer"
                  >
                    Ver Galeria do Dia
                  </Button>
                </div>
              )}
            </GlassCard>
          );
        })}
      </div>
    </PageShell>
  );
}
