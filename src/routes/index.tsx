import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { GlassCard, PageShell } from "@/components/page-shell";
import { KpiCard } from "@/components/design-system/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useProject } from "@/lib/project-store";
import { ResetProjectDialog } from "@/components/reset-project-dialog";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { FormActionDialog } from "@/components/action-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Clock,
  Sparkles,
  TrendingUp,
  Wallet,
  RefreshCw,
  SlidersHorizontal,
  Calendar,
  Layers,
  Building2,
  GripVertical,
  RotateCcw,
  Eye,
  EyeOff,
  DollarSign,
  PackageX,
  Truck,
  CheckSquare,
  AlertCircle,
  Activity,
  CalendarDays,
  Plus,
  ArrowRight,
  MapPin,
  Check,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard Executivo · Obralux SaaS" },
      {
        name: "description",
        content:
          "Dashboard executivo de obras com Curva S, Fluxo de Caixa, Drag & Drop e atualização em tempo real.",
      },
      { property: "og:title", content: "Dashboard Executivo · Obralux SaaS" },
      {
        property: "og:description",
        content: "Painel executivo completo para gestão de obras de alto padrão.",
      },
    ],
  }),
  component: ExecutiveDashboard,
});

// Mock Data Sets
const curvaSData = [
  { m: "Jan", previsto: 8, realizado: 7 },
  { m: "Fev", previsto: 16, realizado: 15 },
  { m: "Mar", previsto: 26, realizado: 24 },
  { m: "Abr", previsto: 38, realizado: 35 },
  { m: "Mai", previsto: 50, realizado: 48 },
  { m: "Jun", previsto: 62, realizado: 58 },
  { m: "Jul", previsto: 74, realizado: 68 },
];

const fluxoCaixaData = [
  { m: "Jan", entrada: 120, saida: 90 },
  { m: "Fev", entrada: 140, saida: 130 },
  { m: "Mar", entrada: 160, saida: 150 },
  { m: "Abr", entrada: 180, saida: 170 },
  { m: "Mai", entrada: 200, saida: 175 },
  { m: "Jun", entrada: 220, saida: 195 },
  { m: "Jul", entrada: 240, saida: 210 },
];

const evolucaoSemanalData = [
  { sem: "S1", avanco: 4.2 },
  { sem: "S2", avanco: 8.5 },
  { sem: "S3", avanco: 14.1 },
  { sem: "S4", avanco: 22.0 },
  { sem: "S5", avanco: 31.4 },
  { sem: "S6", avanco: 42.0 },
  { sem: "S7", avanco: 51.8 },
  { sem: "S8", avanco: 61.0 },
  { sem: "S9", avanco: 68.0 },
];

const gastosEtapaData = [
  { name: "Revestimentos", value: 26, fill: "var(--chart-1)" },
  { name: "Marcenaria", value: 22, fill: "var(--chart-2)" },
  { name: "Pintura Fina", value: 14, fill: "var(--chart-3)" },
  { name: "Louças & Metais", value: 12, fill: "var(--chart-4)" },
  { name: "Iluminação LED", value: 10, fill: "var(--chart-5)" },
  { name: "Mão de Obra", value: 16, fill: "oklch(0.65 0.14 165)" },
];

const gastosAmbienteData = [
  { ambiente: "Sala Estar", valor: 84 },
  { ambiente: "Cozinha", valor: 132 },
  { ambiente: "Suíte Master", valor: 96 },
  { ambiente: "Banhos", valor: 60 },
  { ambiente: "Gourmet", valor: 78 },
  { ambiente: "Lavabo", valor: 22 },
];

const etapasPercentual = [
  { nome: "Estrutura & Alvenaria", pct: 100, status: "Concluído", cor: "bg-emerald-500" },
  { nome: "Forro de Gesso", pct: 100, status: "Concluído", cor: "bg-emerald-500" },
  { nome: "Instalações Elétricas/Hidro", pct: 92, status: "Finalizando", cor: "bg-amber-500" },
  { nome: "Porcelanato & Revestimentos", pct: 78, status: "Em Andamento", cor: "bg-amber-500" },
  { nome: "Marcenaria Sob Medida", pct: 52, status: "Em Andamento", cor: "bg-amber-500" },
  { nome: "Louças & Metais Deca", pct: 40, status: "Planejado", cor: "bg-slate-500" },
  { nome: "Pintura Fina Aveludada", pct: 28, status: "Planejado", cor: "bg-slate-500" },
  { nome: "Iluminação & Automação", pct: 22, status: "Planejado", cor: "bg-slate-500" },
];

const vencimentosList = [
  {
    item: "Marcenaria Cozinha Gourmet (2ª parcela)",
    venc: "Em 2 dias",
    valor: "R$ 42.800",
    forn: "Marcenaria Nobre",
    st: "Pendente",
  },
  {
    item: "Lote Argamassa ACIII 60 sacos",
    venc: "Em 5 dias",
    valor: "R$ 2.180",
    forn: "Quartzolit",
    st: "Pendente",
  },
  {
    item: "Porcelanato Portobello 90x90",
    venc: "Pago hoje",
    valor: "R$ 18.420",
    forn: "Casa Show",
    st: "Pago",
  },
  {
    item: "Perfis LED Slim e Fitas 24V",
    venc: "Pago 01/07",
    valor: "R$ 5.680",
    forn: "Lumini",
    st: "Pago",
  },
];

const atrasadosList = [
  {
    id: "1",
    tarefa: "Pintura fina teto Suíte Master",
    atraso: "2 dias",
    resp: "Pintura Ideal",
    motivo: "Aguardando secagem da massa corrida",
    acao: "Remanejar equipe para sexta",
  },
  {
    id: "2",
    tarefa: "Instalação dos rodapés embutidos",
    atraso: "1 dia",
    resp: "Revest. SP",
    motivo: "Aguardando lote de rejunte epóxi",
    acao: "Fornecedor entregará hoje 14h",
  },
];

const fornecedoresList = [
  { nome: "Marcenaria Nobre", esp: "Marcenaria", nota: 4.9, ent: "No Prazo", st: "Ativo" },
  { nome: "Casa Show Materiais", esp: "Revestimentos", nota: 4.8, ent: "Entregue", st: "Ativo" },
  { nome: "Deca Deca Metais", esp: "Metais", nota: 4.9, ent: "Aguardando", st: "Ativo" },
  { nome: "Lumini Iluminação", esp: "LED / Iluminação", nota: 4.7, ent: "Entregue", st: "Ativo" },
];

const materiaisFaltaList = [
  {
    mat: "Rejunte Epóxi Impermeável (Preto)",
    qtd: "15 kg",
    crit: "Urgente",
    est: "Chegando hoje 14h",
  },
  { mat: "Fita LED 24V 2700K Warm", qtd: "30 metros", crit: "Alta", est: "Cotação enviada" },
  { mat: "Sifão Metal Dourado Deca", qtd: "4 unidades", crit: "Normal", est: "Pedido emitido" },
];

const agendaHojeList = [
  {
    hora: "09:00",
    t: "Vistoria técnica de nivelamento de piso",
    local: "Sala de Estar",
    resp: "Eng. Roberto",
  },
  {
    hora: "11:30",
    t: "Medição fina para bancadas de quartzo",
    local: "Cozinha Gourmet",
    resp: "Marcenaria Nobre",
  },
  {
    hora: "14:00",
    t: "Recebimento do lote de rejunte e massa",
    local: "Portaria Canteiro",
    resp: "Carlos (Mestre)",
  },
  {
    hora: "16:30",
    t: "Reunião de alinhamento com cliente",
    local: "Online / Meet",
    resp: "Arq. Paula",
  },
];

const atividadesRecentesList = [
  {
    hora: "Há 12 min",
    desc: "Porcelanato sala de estar concluído (22m²)",
    user: "Revest. SP",
    icon: CheckCircle2,
    color: "text-emerald-500",
  },
  {
    hora: "Há 45 min",
    desc: "Nota fiscal marcenaria recebida R$ 42.800",
    user: "Finanças",
    icon: Wallet,
    color: "text-amber-500",
  },
  {
    hora: "Há 2h",
    desc: "Forro de gesso suíte master inspecionado",
    user: "Eng. Roberto",
    icon: Sparkles,
    color: "text-indigo-400",
  },
  {
    hora: "Há 3h",
    desc: "Diário de obra de hoje aberto com 14 trab.",
    user: "Carlos Mestre",
    icon: Calendar,
    color: "text-slate-400",
  },
];

// Available Widget Identifiers & Titles
type WidgetId =
  | "kpis"
  | "curva_s"
  | "fluxo_caixa"
  | "percentual_obra"
  | "evolucao_semanal"
  | "gastos_etapa"
  | "gastos_ambiente"
  | "proximos_vencimentos"
  | "servicos_atrasados"
  | "materiais_falta"
  | "fornecedores"
  | "agenda_hoje"
  | "atividades_recentes";

type WidgetConfig = {
  id: WidgetId;
  title: string;
  category: "Resumo" | "Financeiro" | "Engenharia" | "Campo";
  visible: boolean;
};

const DEFAULT_WIDGETS: WidgetConfig[] = [
  { id: "kpis", title: "Métricas e KPIs Globais", category: "Resumo", visible: true },
  { id: "curva_s", title: "Curva S (Evolução Física)", category: "Engenharia", visible: true },
  {
    id: "fluxo_caixa",
    title: "Fluxo de Caixa (Entradas x Saídas)",
    category: "Financeiro",
    visible: true,
  },
  {
    id: "percentual_obra",
    title: "Percentual por Disciplina",
    category: "Engenharia",
    visible: true,
  },
  {
    id: "evolucao_semanal",
    title: "Evolução Física Semanal (S1 a S9)",
    category: "Engenharia",
    visible: true,
  },
  {
    id: "gastos_etapa",
    title: "Composição de Gastos por Etapa",
    category: "Financeiro",
    visible: true,
  },
  {
    id: "gastos_ambiente",
    title: "Gastos por Ambiente (Cômodo)",
    category: "Financeiro",
    visible: true,
  },
  {
    id: "proximos_vencimentos",
    title: "Próximos Vencimentos Financeiros",
    category: "Financeiro",
    visible: true,
  },
  {
    id: "servicos_atrasados",
    title: "Serviços Atrasados & Alertas",
    category: "Engenharia",
    visible: true,
  },
  {
    id: "materiais_falta",
    title: "Materiais em Falta / Suprimentos",
    category: "Campo",
    visible: true,
  },
  { id: "fornecedores", title: "Status dos Fornecedores", category: "Campo", visible: true },
  { id: "agenda_hoje", title: "Agenda Executiva de Hoje", category: "Campo", visible: true },
  {
    id: "atividades_recentes",
    title: "Atividades em Tempo Real",
    category: "Resumo",
    visible: true,
  },
];

const tooltipStyle = {
  background: "color-mix(in oklab, var(--popover) 95%, transparent)",
  border: "1px solid var(--border)",
  borderRadius: 12,
  backdropFilter: "blur(16px)",
  fontFamily: "var(--font-sans)",
  fontSize: 12,
  boxShadow: "0 10px 25px -10px rgba(0,0,0,0.3)",
};

function ExecutiveDashboard() {
  const activeProject = useProject();
  const [widgets, setWidgets] = useState<WidgetConfig[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("obralux_dashboard_layout");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return DEFAULT_WIDGETS;
        }
      }
    }
    return DEFAULT_WIDGETS;
  });

  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<string>("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [customizeOpen, setCustomizeOpen] = useState(false);

  // Auto-refresh simulation clock
  useEffect(() => {
    setLastUpdate(
      new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
    );

    if (!autoRefresh) return;
    const interval = setInterval(() => {
      setLastUpdate(
        new Date().toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
    }, 10000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const saveLayout = (newWidgets: WidgetConfig[]) => {
    setWidgets(newWidgets);
    if (typeof window !== "undefined") {
      localStorage.setItem("obralux_dashboard_layout", JSON.stringify(newWidgets));
    }
  };

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setLastUpdate(
        new Date().toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
      toast.success("Dashboard Atualizado!", {
        description: "Métricas e dados de canteiro sincronizados com sucesso.",
      });
    }, 600);
  };

  const resetLayout = () => {
    saveLayout(DEFAULT_WIDGETS);
    toast.info("Layout Restaurado", { description: "Ordem padrão dos widgets redefinida." });
  };

  const toggleWidgetVisibility = (id: WidgetId) => {
    const updated = widgets.map((w) => (w.id === id ? { ...w, visible: !w.visible } : w));
    saveLayout(updated);
  };

  // HTML5 Drag and Drop handlers
  const handleDragStart = (index: number) => {
    setDraggedIdx(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIdx === null || draggedIdx === index) return;

    const updated = [...widgets];
    const [draggedItem] = updated.splice(draggedIdx, 1);
    updated.splice(index, 0, draggedItem);
    setDraggedIdx(index);
    setWidgets(updated);
  };

  const handleDragEnd = () => {
    setDraggedIdx(null);
    saveLayout(widgets);
    toast.success("Layout Reordenado", { description: "Sua preferência foi salva." });
  };

  const moveWidget = (fromIndex: number, direction: "up" | "down") => {
    const toIndex = direction === "up" ? fromIndex - 1 : fromIndex + 1;
    if (toIndex < 0 || toIndex >= widgets.length) return;

    const updated = [...widgets];
    const [item] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, item);
    saveLayout(updated);
  };

  // Render Widget Helper
  const renderWidgetContent = (id: WidgetId) => {
    switch (id) {
      case "kpis":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
            <KpiCard
              label="Evolução Física"
              value="68%"
              delta="+4% S9"
              isPositive={true}
              sub="Acabamentos Finos"
              bar={68}
              icon={TrendingUp}
              tone="gold"
            />
            <KpiCard
              label="Orçamento Executado"
              value="R$ 1,42M"
              delta="67.6%"
              isPositive={true}
              sub="Teto: R$ 2,10M"
              bar={67.6}
              icon={Wallet}
              tone="emerald"
            />
            <KpiCard
              label="Custo por m² Útil"
              value="R$ 4.850"
              delta="-1.2%"
              isPositive={true}
              sub="292 m² de área construída"
              icon={DollarSign}
              tone="gold"
            />
            <KpiCard
              label="Serviços Concluídos"
              value="184/271"
              isPositive={true}
              sub="68% validados"
              bar={68}
              icon={CheckCircle2}
              tone="emerald"
            />
            <KpiCard
              label="Serviços Atrasados"
              value="2 itens"
              delta="Ação em andamento"
              isPositive={false}
              sub="Ajustes de pintura e rodapé"
              icon={AlertTriangle}
              tone="rose"
            />
            <KpiCard
              label="Prazo para Entrega"
              value="38 dias"
              isPositive={true}
              sub="Meta: 05 de Setembro"
              icon={Clock}
              tone="amber"
            />
          </div>
        );

      case "curva_s":
        return (
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Engenharia de Planejamento
                </p>
                <h3 className="font-display text-xl font-bold text-foreground">
                  Curva S (Previsto x Realizado)
                </h3>
              </div>
              <Badge
                variant="outline"
                className="border-amber-500/30 text-amber-500 bg-amber-500/10 font-mono text-[11px]"
              >
                <ArrowUpRight className="h-3 w-3 mr-1" /> No Prazo
              </Badge>
            </div>
            <div className="h-72 w-full pt-1">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={curvaSData}>
                  <defs>
                    <linearGradient id="gGoldExec" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--gold)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="var(--gold)" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--border)"
                    vertical={false}
                    opacity={0.5}
                  />
                  <XAxis
                    dataKey="m"
                    stroke="var(--muted-foreground)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="var(--muted-foreground)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    width={30}
                  />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area
                    type="monotone"
                    name="Previsto (%)"
                    dataKey="previsto"
                    stroke="var(--muted-foreground)"
                    strokeDasharray="4 4"
                    fill="transparent"
                    strokeWidth={1.5}
                  />
                  <Area
                    type="monotone"
                    name="Realizado (%)"
                    dataKey="realizado"
                    stroke="var(--gold)"
                    fill="url(#gGoldExec)"
                    strokeWidth={2.5}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        );

      case "fluxo_caixa":
        return (
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Gestão Financeira
                </p>
                <h3 className="font-display text-xl font-bold text-foreground">
                  Fluxo de Caixa (Entradas x Saídas)
                </h3>
              </div>
              <Badge
                variant="outline"
                className="border-emerald-500/30 text-emerald-500 bg-emerald-500/10 font-mono text-[11px]"
              >
                Saldo Positivo
              </Badge>
            </div>
            <div className="h-72 w-full pt-1">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={fluxoCaixaData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--border)"
                    vertical={false}
                    opacity={0.5}
                  />
                  <XAxis
                    dataKey="m"
                    stroke="var(--muted-foreground)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="var(--muted-foreground)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    width={35}
                  />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend
                    iconType="circle"
                    wrapperStyle={{ fontSize: 11, color: "var(--muted-foreground)" }}
                  />
                  <Line
                    type="monotone"
                    name="Entradas (R$ k)"
                    dataKey="entrada"
                    stroke="var(--gold)"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: "var(--gold)" }}
                  />
                  <Line
                    type="monotone"
                    name="Saídas (R$ k)"
                    dataKey="saida"
                    stroke="var(--chart-4)"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    dot={{ r: 3, fill: "var(--chart-4)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        );

      case "percentual_obra":
        return (
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Evolução por Disciplina
                </p>
                <h3 className="font-display text-xl font-bold text-foreground">
                  Percentual de Avanço da Obra
                </h3>
              </div>
              <span className="font-mono text-xs font-bold text-amber-500">Geral: 68%</span>
            </div>
            <div className="space-y-3 pt-1">
              {etapasPercentual.map((etapa) => (
                <div key={etapa.nome} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground truncate max-w-[200px] sm:max-w-none">
                      {etapa.nome}
                    </span>
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      <span className="text-muted-foreground">{etapa.status}</span>
                      <strong className="text-foreground">{etapa.pct}%</strong>
                    </div>
                  </div>
                  <Progress value={etapa.pct} className="h-1.5" />
                </div>
              ))}
            </div>
          </GlassCard>
        );

      case "evolucao_semanal":
        return (
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Ritmo de Produção
                </p>
                <h3 className="font-display text-xl font-bold text-foreground">
                  Evolução Semanal (S1 a S9)
                </h3>
              </div>
              <Badge variant="secondary" className="font-mono text-[11px]">
                Média +7.5%/sem
              </Badge>
            </div>
            <div className="h-64 w-full pt-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={evolucaoSemanalData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--border)"
                    vertical={false}
                    opacity={0.5}
                  />
                  <XAxis
                    dataKey="sem"
                    stroke="var(--muted-foreground)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="var(--muted-foreground)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    width={30}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v: number) => [`${v}%`, "Avanço Acumulado"]}
                  />
                  <Bar dataKey="avanco" fill="var(--gold)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        );

      case "gastos_etapa":
        return (
          <GlassCard className="space-y-4">
            <div className="border-b border-border/40 pb-3">
              <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                Investimento
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Gastos por Etapa (%)
              </h3>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={gastosEtapaData}
                    dataKey="value"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    stroke="var(--card)"
                    strokeWidth={2}
                  >
                    {gastosEtapaData.map((d, i) => (
                      <Cell key={i} fill={d.fill} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v: number, n: string) => [`${v}%`, n]}
                  />
                  <Legend
                    iconType="circle"
                    wrapperStyle={{ fontSize: 11, color: "var(--muted-foreground)" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        );

      case "gastos_ambiente":
        return (
          <GlassCard className="space-y-4">
            <div className="border-b border-border/40 pb-3">
              <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                Alocação por Cômodo
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Gastos por Ambiente (R$ mil)
              </h3>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={gastosAmbienteData} layout="vertical">
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--border)"
                    horizontal={false}
                    opacity={0.5}
                  />
                  <XAxis
                    type="number"
                    stroke="var(--muted-foreground)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="ambiente"
                    stroke="var(--muted-foreground)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    width={80}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v: number) => [`R$ ${v}k`, "Custo"]}
                  />
                  <Bar dataKey="valor" fill="var(--chart-2)" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        );

      case "proximos_vencimentos":
        return (
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Contas a Pagar
                </p>
                <h3 className="font-display text-xl font-bold text-foreground">
                  Próximos Vencimentos
                </h3>
              </div>
              <Badge
                variant="outline"
                className="border-amber-500/30 text-amber-500 bg-amber-500/10 text-[10px]"
              >
                Total: R$ 44.980
              </Badge>
            </div>
            <div className="space-y-2.5">
              {vencimentosList.map((v, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-xl bg-muted/20 border border-border/40 hover:bg-muted/30 transition-all"
                >
                  <div className="space-y-0.5 min-w-0 pr-2">
                    <p className="text-xs font-semibold text-foreground truncate">{v.item}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {v.forn} • <strong className="text-amber-500">{v.venc}</strong>
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-bold font-mono text-foreground">{v.valor}</p>
                    <span
                      className={`text-[9px] font-bold uppercase px-1.5 py-0.2 rounded ${v.st === "Pago" ? "bg-emerald-500/15 text-emerald-500" : "bg-amber-500/15 text-amber-500"}`}
                    >
                      {v.st}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        );

      case "servicos_atrasados":
        return (
          <GlassCard className="space-y-4 border-rose-500/30 bg-rose-500/5">
            <div className="flex items-center justify-between border-b border-rose-500/20 pb-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-rose-500 shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] font-bold text-rose-500">
                    Atenção Técnica
                  </p>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    Serviços Atrasados
                  </h3>
                </div>
              </div>
              <Badge variant="destructive" className="text-[10px]">
                {atrasadosList.length} críticos
              </Badge>
            </div>

            <div className="space-y-3">
              {atrasadosList.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl border border-rose-500/30 bg-card/80 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold text-foreground">{item.tarefa}</p>
                    <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-500 border border-rose-500/30">
                      -{item.atraso}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Resp: <strong className="text-foreground">{item.resp}</strong> • Motivo:{" "}
                    {item.motivo}
                  </p>
                  <div className="pt-2 border-t border-border/30 flex items-center justify-between text-[10px]">
                    <span className="text-amber-500 font-semibold">Ação: {item.acao}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => toast.success("Notificação enviada ao empreiteiro!")}
                      className="h-6 text-[10px] px-2 rounded-lg cursor-pointer hover:bg-rose-500/10 hover:text-rose-500"
                    >
                      Notificar Empreiteiro
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        );

      case "materiais_falta":
        return (
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div className="flex items-center gap-2">
                <PackageX className="h-5 w-5 text-amber-500 shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                    Suprimentos
                  </p>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    Materiais em Falta
                  </h3>
                </div>
              </div>
              <Badge
                variant="outline"
                className="text-[10px] border-amber-500/30 text-amber-500 bg-amber-500/10"
              >
                Estoque Crítico
              </Badge>
            </div>

            <div className="space-y-2.5">
              {materiaisFaltaList.map((m, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-xl bg-muted/20 border border-border/40"
                >
                  <div className="space-y-0.5 min-w-0 pr-2">
                    <p className="text-xs font-semibold text-foreground truncate">{m.mat}</p>
                    <p className="text-[10px] text-muted-foreground">
                      Necessário: <strong className="text-foreground">{m.qtd}</strong> • Status:{" "}
                      {m.est}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 text-[9px] font-bold uppercase px-2 py-0.5 rounded ${m.crit === "Urgente" ? "bg-rose-500/15 text-rose-500 border border-rose-500/30" : "bg-amber-500/15 text-amber-500 border border-amber-500/30"}`}
                  >
                    {m.crit}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        );

      case "fornecedores":
        return (
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Parceiros
                </p>
                <h3 className="font-display text-xl font-bold text-foreground">
                  Status dos Fornecedores
                </h3>
              </div>
              <Truck className="h-4 w-4 text-muted-foreground" />
            </div>

            <div className="space-y-2.5">
              {fornecedoresList.map((f, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-xl bg-muted/20 border border-border/40"
                >
                  <div className="space-y-0.5 min-w-0 pr-2">
                    <p className="text-xs font-semibold text-foreground truncate">{f.nome}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {f.esp} • Nota: <strong className="text-amber-500">{f.nota}★</strong>
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="text-[10px] border-emerald-500/30 text-emerald-500 bg-emerald-500/10"
                  >
                    {f.ent}
                  </Badge>
                </div>
              ))}
            </div>
          </GlassCard>
        );

      case "agenda_hoje":
        return (
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Compromissos
                </p>
                <h3 className="font-display text-xl font-bold text-foreground">Agenda de Hoje</h3>
              </div>
              <CalendarDays className="h-4 w-4 text-amber-500" />
            </div>

            <div className="space-y-2.5">
              {agendaHojeList.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-xl bg-muted/20 border border-border/40"
                >
                  <span className="shrink-0 font-mono text-xs font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-1 rounded-lg">
                    {item.hora}
                  </span>
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-xs font-semibold text-foreground leading-snug">{item.t}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {item.local} • {item.resp}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        );

      case "atividades_recentes":
        return (
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Tempo Real
                </p>
                <h3 className="font-display text-xl font-bold text-foreground">
                  Atividades Recentes
                </h3>
              </div>
              <span className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live
              </span>
            </div>

            <div className="space-y-3">
              {atividadesRecentesList.map((act, i) => (
                <div key={i} className="flex items-start gap-3 text-xs">
                  <act.icon className={`h-4 w-4 shrink-0 mt-0.5 ${act.color}`} />
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-foreground font-medium leading-snug">{act.desc}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {act.user} • {act.hora}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        );

      default:
        return null;
    }
  };

  const visibleWidgets = widgets.filter((w) => w.visible);

  return (
    <PageShell
      title={activeProject.name}
      eyebrow={`${activeProject.code} · ${activeProject.status === "em_andamento" ? "Em Andamento" : "Planejamento"}`}
      subtitle={`Cliente: ${activeProject.client} | Eng: ${activeProject.engineer} | Período: ${activeProject.startDate} até ${activeProject.endDate}`}
      actions={
        <>
          <div className="flex items-center gap-2 flex-wrap">
            <ResetProjectDialog />

            {/* Live Auto-refresh Indicator */}
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                autoRefresh
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-500 font-semibold"
                  : "bg-muted/20 border-border/50 text-muted-foreground"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${autoRefresh ? "bg-emerald-500 animate-pulse" : "bg-muted-foreground"}`}
              />
              {autoRefresh ? `Ao Vivo (${lastUpdate})` : "Sincronização Pausada"}
            </button>

            <Button
              variant="outline"
              size="sm"
              onClick={handleManualRefresh}
              className="rounded-xl h-9 text-xs gap-1.5 border-border/60 hover:bg-muted/40 cursor-pointer"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-muted-foreground ${isRefreshing ? "animate-spin" : ""}`}
              />
              Atualizar Dados
            </Button>

            <Button
              size="sm"
              onClick={() => setCustomizeOpen(true)}
              className="rounded-xl h-9 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm gap-1.5 cursor-pointer"
            >
              <SlidersHorizontal className="h-4 w-4" /> Personalizar Dashboard
            </Button>
          </div>
        </>
      }
    >
      {/* Insight IA Executivo */}
      <div className="glass-panel rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row items-start gap-4 border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-card to-card">
        <div className="h-10 w-10 shrink-0 rounded-xl grid place-items-center bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20">
          <Sparkles className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center justify-between">
            <p className="text-[10px] uppercase tracking-[0.22em] font-bold text-amber-500">
              Análise Executiva & Recomendações IA
            </p>
            <span className="text-[10px] text-muted-foreground font-mono">
              Atualizado {lastUpdate}
            </span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-foreground/90 font-medium">
            Obra <span className="font-bold text-amber-500">"{activeProject.name}"</span> com{" "}
            <span className="text-amber-500 font-semibold">
              {activeProject.progress}% de avanço físico
            </span>
            .{" "}
            {activeProject.isCustom ? (
              <>
                Projeto personalizado ativo. Acompanhe os registros de diário, suprimentos e avanço
                nas telas correspondentes.
              </>
            ) : (
              <>
                Saldo orçamentário seguro de R$ 680k (32.4%). Atenção recomendada para o
                fornecimento de Rejunte Epóxi.
              </>
            )}
          </p>
        </div>
      </div>

      {/* Customizable Drag and Drop Grid */}
      <div className="space-y-6">
        {visibleWidgets.map((widgetConfig, index) => (
          <div
            key={widgetConfig.id}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragEnd={handleDragEnd}
            className={`group relative rounded-2xl transition-all duration-300 cv-auto ${
              draggedIdx === index ? "opacity-40 scale-[0.99] ring-2 ring-amber-500" : ""
            }`}
          >
            {/* Grip & Reorder Header Bar */}
            <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-3 right-4 z-20 flex items-center gap-1 bg-card/90 border border-border/70 backdrop-blur-xl px-2 py-0.5 rounded-full shadow-lg text-[10px] text-muted-foreground">
              <span className="cursor-grab active:cursor-grabbing flex items-center gap-1 font-semibold text-foreground">
                <GripVertical className="h-3 w-3 text-amber-500" />
                Arraste para Reordenar
              </span>
              <span className="text-border">|</span>
              <button
                onClick={() => moveWidget(index, "up")}
                disabled={index === 0}
                className="hover:text-foreground disabled:opacity-30 cursor-pointer px-1"
              >
                ▲
              </button>
              <button
                onClick={() => moveWidget(index, "down")}
                disabled={index === visibleWidgets.length - 1}
                className="hover:text-foreground disabled:opacity-30 cursor-pointer px-1"
              >
                ▼
              </button>
            </div>

            {/* Widget Inner Render */}
            {renderWidgetContent(widgetConfig.id)}
          </div>
        ))}
      </div>

      {/* Customize Modal */}
      <Dialog open={customizeOpen} onOpenChange={setCustomizeOpen}>
        <DialogContent className="border-border/80 bg-background/95 backdrop-blur-2xl sm:max-w-xl rounded-2xl shadow-2xl p-6">
          <DialogHeader className="space-y-1 border-b border-border/40 pb-3">
            <div className="flex items-center justify-between">
              <DialogTitle className="font-display text-xl font-bold">
                Personalizar Dashboard
              </DialogTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={resetLayout}
                className="h-7 text-xs text-muted-foreground hover:text-foreground cursor-pointer gap-1"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Redefinir Padrão
              </Button>
            </div>
            <DialogDescription className="text-xs text-muted-foreground">
              Ative ou desative os módulos do dashboard executivo conforme a necessidade do seu
              projeto.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1 pt-2">
            {widgets.map((w, idx) => (
              <div
                key={w.id}
                className="flex items-center justify-between p-3 rounded-xl border border-border/40 bg-muted/20 hover:bg-muted/30 transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-muted-foreground/60 font-mono w-4">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-foreground">{w.title}</p>
                    <span className="text-[10px] text-amber-500 font-medium uppercase tracking-wider">
                      {w.category}
                    </span>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant={w.visible ? "default" : "outline"}
                  onClick={() => toggleWidgetVisibility(w.id)}
                  className={`h-8 text-xs font-semibold rounded-lg cursor-pointer ${
                    w.visible ? "bg-amber-500 hover:bg-amber-600 text-slate-950" : ""
                  }`}
                >
                  {w.visible ? (
                    <>
                      <Eye className="h-3.5 w-3.5 mr-1" /> Visível
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5 mr-1" /> Oculto
                    </>
                  )}
                </Button>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}
