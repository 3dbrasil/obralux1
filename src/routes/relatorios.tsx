import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GlassCard, PageShell } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  FileText,
  Download,
  Printer,
  Share2,
  Filter,
  Search,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  TrendingUp,
  DollarSign,
  PieChart,
  BarChart3,
  Camera,
  Layers,
  Truck,
  Boxes,
  ShieldCheck,
  History,
  QrCode,
  Building2,
  FileSpreadsheet,
  ArrowRightLeft,
  Eye,
  Check,
  Copy,
  Sparkles,
  ExternalLink,
  Award,
  ChevronRight,
  FileCheck2,
  SlidersHorizontal,
} from "lucide-react";
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
} from "recharts";

export const Route = createFileRoute("/relatorios")({
  head: () => ({
    meta: [
      { title: "Central de Relatórios & Analytics · Obralux SaaS" },
      {
        name: "description",
        content:
          "Central consolidada de relatórios de engenharia, exportação profissional em PDF/Excel, Curva S, Curva ABC, inspeções fotográficas e auditoria de garantias.",
      },
    ],
  }),
  component: RelatoriosPage,
});

// DATA MOCKS FOR REPORTS
const CURVA_S_DATA = [
  {
    mes: "Jan/26",
    previstoFisico: 10,
    realizadoFisico: 12,
    previstoFin: 150000,
    realizadoFin: 148000,
  },
  {
    mes: "Fev/26",
    previstoFisico: 22,
    realizadoFisico: 24,
    previstoFin: 310000,
    realizadoFin: 305000,
  },
  {
    mes: "Mar/26",
    previstoFisico: 35,
    realizadoFisico: 36,
    previstoFin: 490000,
    realizadoFin: 482000,
  },
  {
    mes: "Abr/26",
    previstoFisico: 48,
    realizadoFisico: 49,
    previstoFin: 680000,
    realizadoFin: 675000,
  },
  {
    mes: "Mai/26",
    previstoFisico: 58,
    realizadoFisico: 59,
    previstoFin: 840000,
    realizadoFin: 832000,
  },
  {
    mes: "Jun/26",
    previstoFisico: 65,
    realizadoFisico: 64,
    previstoFin: 980000,
    realizadoFin: 978000,
  },
  {
    mes: "Jul/26",
    previstoFisico: 70,
    realizadoFisico: 68,
    previstoFin: 1090000,
    realizadoFin: 1082400,
  },
  {
    mes: "Ago/26",
    previstoFisico: 82,
    realizadoFisico: null,
    previstoFin: 1250000,
    realizadoFin: null,
  },
  {
    mes: "Set/26",
    previstoFisico: 92,
    realizadoFisico: null,
    previstoFin: 1390000,
    realizadoFin: null,
  },
  {
    mes: "Out/26",
    previstoFisico: 100,
    realizadoFisico: null,
    previstoFin: 1485000,
    realizadoFin: null,
  },
];

const CURVA_ABC_ITEMS = [
  {
    id: "abc-1",
    classe: "A",
    item: "Marcenaria High Design Todeschini",
    valor: 280000,
    pctTotal: 18.8,
    pctAcum: 18.8,
    fornecedor: "Todeschini",
  },
  {
    id: "abc-2",
    classe: "A",
    item: "Módulos de Automação & Keypads Lutron",
    valor: 220000,
    pctTotal: 14.8,
    pctAcum: 33.6,
    fornecedor: "Lutron Brasil",
  },
  {
    id: "abc-3",
    classe: "A",
    item: "Esquadrias Minimalistas Alumínio Anodizado",
    valor: 195000,
    pctTotal: 13.1,
    pctAcum: 46.7,
    fornecedor: "Structural Windows",
  },
  {
    id: "abc-4",
    classe: "A",
    item: "Porcelanatos Importados Portobello 120x120",
    valor: 160000,
    pctTotal: 10.7,
    pctAcum: 57.4,
    fornecedor: "Portobello Shop",
  },
  {
    id: "abc-5",
    classe: "A",
    item: "Bancadas Mármore & Quartzito Calacatta",
    valor: 145000,
    pctTotal: 9.7,
    pctAcum: 67.1,
    fornecedor: "Granitox Pedras",
  },
  {
    id: "abc-6",
    classe: "A",
    item: "Ar Condicionado VRF Daikin Inverter",
    valor: 110000,
    pctTotal: 7.4,
    pctAcum: 74.5,
    fornecedor: "Daikin Climate",
  },
  {
    id: "abc-7",
    classe: "B",
    item: "Gesso Acartonado & Sancas de Drywall",
    valor: 65000,
    pctTotal: 4.3,
    pctAcum: 78.8,
    fornecedor: "Gesso & Arte",
  },
  {
    id: "abc-8",
    classe: "B",
    item: "Cabos Elétricos & Quadros Schneider",
    valor: 48000,
    pctTotal: 3.2,
    pctAcum: 82.0,
    fornecedor: "EletroViana",
  },
  {
    id: "abc-9",
    classe: "B",
    item: "Louças & Metais Deca Black Matte",
    valor: 42000,
    pctTotal: 2.8,
    pctAcum: 84.8,
    fornecedor: "Deca Oficial",
  },
  {
    id: "abc-10",
    classe: "C",
    item: "Tintas Suvinil Toque de Seda e Massas",
    valor: 28000,
    pctTotal: 1.8,
    pctAcum: 86.6,
    fornecedor: "Casa das Tintas",
  },
  {
    id: "abc-11",
    classe: "C",
    item: "Iluminação Perfil LED Stella 2700K",
    valor: 22000,
    pctTotal: 1.4,
    pctAcum: 88.0,
    fornecedor: "Lumini Design",
  },
  {
    id: "abc-12",
    classe: "C",
    item: "Outros Insumos Diversos (Parafusos, Lixas, Selantes)",
    valor: 170000,
    pctTotal: 12.0,
    pctAcum: 100.0,
    fornecedor: "Diversos",
  },
];

const FOTOS_INSPECAO = [
  {
    id: "f1",
    titulo: "Instalação do Keypad Lutron Palladiom",
    ambiente: "Living Integrado",
    data: "26/07/2026",
    status: "Aprovado sem ressalvas",
    eng: "Eng. Ricardo Maia",
    url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    obs: "Verificação de alinhamento a laser e teste de resposta no barramento QS.",
  },
  {
    id: "f2",
    titulo: "Conferência de Calibragem do Piso Aquecido",
    ambiente: "Suíte Master",
    data: "25/07/2026",
    status: "Ressalva Técnica Solucionada",
    eng: "Eng. Ricardo Maia",
    url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
    obs: "Termografia digital indicou uniformidade nos cabos do banheiro master.",
  },
  {
    id: "f3",
    titulo: "Inspeção do Gesso e Sanca Iluminada",
    ambiente: "Home Cinema",
    data: "24/07/2026",
    status: "Aprovado 100%",
    eng: "Eng. Ricardo Maia",
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    obs: "Ausência de trincas na junta de dilatação. Liberação para pintura.",
  },
  {
    id: "f4",
    titulo: "Assentamento do Porcelanato Portobello 120x120",
    ambiente: "Cozinha Gourmet",
    data: "22/07/2026",
    status: "Aprovado 100%",
    eng: "Eng. Ricardo Maia",
    url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80",
    obs: "Juntas de 1mm verificadas com espaçadores niveladores de precisão.",
  },
];

const FORNECEDORES_RELATORIO = [
  {
    nome: "Todeschini High Design",
    escopo: "Marcenaria",
    entrega: "96%",
    qualidade: "5.0/5.0",
    sla: "No prazo",
    orcado: 280000,
    gasto: 180000,
  },
  {
    nome: "Lutron Brasil",
    escopo: "Automação",
    entrega: "98%",
    qualidade: "4.9/5.0",
    sla: "No prazo",
    orcado: 220000,
    gasto: 220000,
  },
  {
    nome: "Structural Windows",
    escopo: "Esquadrias",
    entrega: "92%",
    qualidade: "4.8/5.0",
    sla: "No prazo",
    orcado: 195000,
    gasto: 150000,
  },
  {
    nome: "Portobello Shop",
    escopo: "Revestimentos",
    entrega: "95%",
    qualidade: "4.9/5.0",
    sla: "No prazo",
    orcado: 160000,
    gasto: 152000,
  },
  {
    nome: "Marmoraria Granitox",
    escopo: "Pedras Nobres",
    entrega: "82%",
    qualidade: "4.5/5.0",
    sla: "Atraso 4d",
    orcado: 145000,
    gasto: 100000,
  },
  {
    nome: "EletroViana Ltd",
    escopo: "Instalação Elétrica",
    entrega: "100%",
    qualidade: "5.0/5.0",
    sla: "Adiantado",
    orcado: 48000,
    gasto: 38000,
  },
];

const GARANTIAS_LIST = [
  {
    id: "gar-1",
    item: "Impermeabilização Manta Asfáltica Viapol",
    tipo: "ART & Laudo Veda",
    emissao: "10/02/2026",
    validade: "10/02/2031 (5 Anos)",
    status: "Ativa",
    reponsavel: "Eng. Ricardo Maia CREA 506922/SP",
  },
  {
    id: "gar-2",
    item: "Módulos de Automação Lutron HomeWorks QSX",
    tipo: "Garantia de Fábrica",
    emissao: "15/05/2026",
    validade: "15/05/2031 (5 Anos)",
    status: "Ativa",
    reponsavel: "Lutron Corporation USA",
  },
  {
    id: "gar-3",
    item: "Vidros Duplos Térmico-Acústicos Esquadrias",
    tipo: "Certificado de Fabricante",
    emissao: "01/06/2026",
    validade: "01/06/2036 (10 Anos)",
    status: "Ativa",
    reponsavel: "Cebrace & Structural",
  },
  {
    id: "gar-4",
    item: "Projetos Complementares & Estrutural BIM",
    tipo: "ART de Execução",
    emissao: "05/01/2026",
    validade: "Vitalício / Obras",
    status: "Registrado CREA",
    reponsavel: "CREA/SP · Protocolo 2026/0912",
  },
];

const HISTORICO_LOGS = [
  {
    id: "log-1",
    data: "27/07/2026 14:30",
    acao: "Relatório Financeiro Quinzena gerado e assinado digitalmente",
    usuario: "Eng. Ricardo Maia",
    mod: "Financeiro",
  },
  {
    id: "log-2",
    data: "26/07/2026 18:10",
    acao: "Foto de inspeção da Suíte Master adicionada ao laudo fotográfico",
    usuario: "Tijolinho IA Audit",
    mod: "Galeria",
  },
  {
    id: "log-3",
    data: "25/07/2026 09:15",
    acao: "Aprovação de Medição #04 da EletroViana (R$ 12.400,00)",
    usuario: "Financeiro Obralux",
    mod: "Fornecedores",
  },
  {
    id: "log-4",
    data: "24/07/2026 11:00",
    acao: "Revisão da Curva S de Prazos do Marco S9",
    usuario: "Eng. Ricardo Maia",
    mod: "Cronograma",
  },
];

export function RelatoriosPage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [filterPeriod, setFilterPeriod] = useState("Fase 04 · Acabamentos");
  const [isExportingExcel, setIsExportingExcel] = useState(false);

  const handleExportExcel = () => {
    setIsExportingExcel(true);
    setTimeout(() => {
      setIsExportingExcel(false);
      // Simulate file download trigger
      const csvContent =
        "data:text/csv;charset=utf-8,Modulo,Item,Orcado,Executado,Status\n" +
        "Estrutura,Alvenaria e Concreto,380000,378000,Concluido\n" +
        "Marcenaria,Todeschini High Design,280000,180000,Em Andamento\n" +
        "Automacao,Lutron HomeWorks,220000,220000,Concluido\n" +
        "Pedras,Marmoraria Granitox,145000,100000,Atrasado 4d\n";
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute(
        "download",
        `Obralux_Relatorio_Consolidado_${new Date().toISOString().slice(0, 10)}.csv`,
      );
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success("Relatório Excel / CSV gerado e baixado com sucesso!", {
        description: "Contém 12 tabelas abertas com Curva ABC, Financeiro e Fornecedores.",
      });
    }, 1200);
  };

  const handlePrintPdf = () => {
    setShowPdfModal(true);
  };

  return (
    <PageShell
      title="Central de Relatórios & Analytics Executivo"
      description="Geração automatizada de laudos técnicos, exportação profissional em PDF/Excel, Curva S, Curva ABC, garantias e inspeções."
      badgeText="CREA/ART Verificado"
      action={
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowCompareModal(true)}
            className="rounded-xl border-border/60 hover:bg-muted/50 text-xs gap-1.5"
          >
            <ArrowRightLeft className="h-3.5 w-3.5 text-amber-500" />
            Comparativo (S1 x S9)
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleExportExcel}
            disabled={isExportingExcel}
            className="rounded-xl border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 text-xs gap-1.5 font-semibold"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            {isExportingExcel ? "Gerando Excel..." : "Exportar Excel (.xlsx)"}
          </Button>

          <Button
            size="sm"
            onClick={handlePrintPdf}
            className="rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-semibold text-xs gap-1.5 shadow-sm"
          >
            <Printer className="h-3.5 w-3.5" />
            Gerar PDF Executivo
          </Button>
        </div>
      }
    >
      {/* FILTER & QUICK PERIOD BAR */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-2xl border border-border/50 bg-card/40 backdrop-blur-md mb-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <span className="text-xs font-bold text-muted-foreground flex items-center gap-1 shrink-0 pr-1">
            <SlidersHorizontal className="h-3.5 w-3.5 text-amber-500" /> Filtro:
          </span>
          {["Geral da Obra", "Fase 04 · Acabamentos", "Últimos 30 Dias", "Marco S9"].map((p) => (
            <button
              key={p}
              onClick={() => setFilterPeriod(p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                filterPeriod === p
                  ? "bg-amber-500 text-black font-bold shadow-xs"
                  : "bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="relative min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar em relatórios..."
            className="pl-9 h-8 text-xs rounded-xl bg-background/60 border-border/50"
          />
        </div>
      </div>

      {/* KPI METRICS OVERVIEW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <GlassCard className="p-4 space-y-1 border-amber-500/20 bg-amber-500/5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold uppercase tracking-wider">Evolução Global</span>
            <TrendingUp className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-foreground">68.0%</div>
          <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1">
            <span>Físico Executado</span>
            <span className="text-amber-500 font-bold">Fin. 72.8%</span>
          </div>
        </GlassCard>

        <GlassCard className="p-4 space-y-1 border-emerald-500/20 bg-emerald-500/5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Orçamento Consolidado
            </span>
            <DollarSign className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-foreground">R$ 1.082.400</div>
          <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1">
            <span>Teto: R$ 1.485.000</span>
            <span className="text-emerald-500 font-bold">-0.2% Variac.</span>
          </div>
        </GlassCard>

        <GlassCard className="p-4 space-y-1 border-blue-500/20 bg-blue-500/5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Autenticidade ART
            </span>
            <ShieldCheck className="h-4 w-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-foreground">CREA/SP 506922</div>
          <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1">
            <span>Responsável Técnico</span>
            <span className="text-blue-500 font-bold">Eng. Ricardo</span>
          </div>
        </GlassCard>

        <GlassCard className="p-4 space-y-1 border-purple-500/20 bg-purple-500/5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Relatórios Emitidos
            </span>
            <FileCheck2 className="h-4 w-4 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-foreground">24 Documentos</div>
          <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1">
            <span>Atualizado Hoje</span>
            <span className="text-purple-500 font-bold">100% Auditado</span>
          </div>
        </GlassCard>
      </div>

      {/* MAIN TABS NAVIGATION */}
      <Tabs
        defaultValue="dashboard"
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-6"
      >
        <TabsList className="bg-card/60 p-1 rounded-2xl border border-border/50 flex flex-wrap h-auto gap-1">
          <TabsTrigger
            value="dashboard"
            className="rounded-xl text-xs gap-1.5 data-[state=active]:bg-amber-500 data-[state=active]:text-black data-[state=active]:font-bold"
          >
            <BarChart3 className="h-3.5 w-3.5" /> Dashboard
          </TabsTrigger>
          <TabsTrigger
            value="curvas"
            className="rounded-xl text-xs gap-1.5 data-[state=active]:bg-amber-500 data-[state=active]:text-black data-[state=active]:font-bold"
          >
            <TrendingUp className="h-3.5 w-3.5" /> Curva S
          </TabsTrigger>
          <TabsTrigger
            value="abc"
            className="rounded-xl text-xs gap-1.5 data-[state=active]:bg-amber-500 data-[state=active]:text-black data-[state=active]:font-bold"
          >
            <PieChart className="h-3.5 w-3.5" /> Curva ABC
          </TabsTrigger>
          <TabsTrigger
            value="fotos"
            className="rounded-xl text-xs gap-1.5 data-[state=active]:bg-amber-500 data-[state=active]:text-black data-[state=active]:font-bold"
          >
            <Camera className="h-3.5 w-3.5" /> Fotos & Inspeção
          </TabsTrigger>
          <TabsTrigger
            value="financeiro"
            className="rounded-xl text-xs gap-1.5 data-[state=active]:bg-amber-500 data-[state=active]:text-black data-[state=active]:font-bold"
          >
            <DollarSign className="h-3.5 w-3.5" /> Financeiro
          </TabsTrigger>
          <TabsTrigger
            value="fornecedores"
            className="rounded-xl text-xs gap-1.5 data-[state=active]:bg-amber-500 data-[state=active]:text-black data-[state=active]:font-bold"
          >
            <Truck className="h-3.5 w-3.5" /> Fornecedores
          </TabsTrigger>
          <TabsTrigger
            value="materiais"
            className="rounded-xl text-xs gap-1.5 data-[state=active]:bg-amber-500 data-[state=active]:text-black data-[state=active]:font-bold"
          >
            <Boxes className="h-3.5 w-3.5" /> Materiais
          </TabsTrigger>
          <TabsTrigger
            value="garantias"
            className="rounded-xl text-xs gap-1.5 data-[state=active]:bg-amber-500 data-[state=active]:text-black data-[state=active]:font-bold"
          >
            <ShieldCheck className="h-3.5 w-3.5" /> Garantias & ARTs
          </TabsTrigger>
          <TabsTrigger
            value="historico"
            className="rounded-xl text-xs gap-1.5 data-[state=active]:bg-amber-500 data-[state=active]:text-black data-[state=active]:font-bold"
          >
            <History className="h-3.5 w-3.5" /> Histórico
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: DASHBOARD EXECUTIVO */}
        <TabsContent value="dashboard" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <GlassCard className="lg:col-span-2 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-foreground">
                    Relatório Resumido Executivo
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Evolução Integrada de Engenharia e Finanças · Residencial Alphaville
                  </p>
                </div>
                <Badge className="bg-amber-500/20 text-amber-500 border-amber-500/30">
                  Visão Geral
                </Badge>
              </div>

              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={CURVA_S_DATA}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                    <XAxis dataKey="mes" stroke="#888888" fontSize={11} />
                    <YAxis yAxisId="left" stroke="#888888" fontSize={11} unit="%" />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      stroke="#888888"
                      fontSize={11}
                      unit="k"
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#18181b",
                        borderColor: "#3f3f46",
                        borderRadius: "12px",
                        fontSize: "12px",
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: "11px" }} />
                    <Bar
                      yAxisId="right"
                      dataKey="realizadoFin"
                      name="Gasto Realizado (R$)"
                      fill="#f59e0b"
                      radius={[4, 4, 0, 0]}
                      opacity={0.8}
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="previstoFisico"
                      name="Físico Previsto (%)"
                      stroke="#94a3b8"
                      strokeDasharray="4 4"
                      strokeWidth={2}
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="realizadoFisico"
                      name="Físico Realizado (%)"
                      stroke="#10b981"
                      strokeWidth={3}
                      dot={{ r: 4 }}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2 text-center text-xs">
                <div className="p-2.5 rounded-xl bg-background/50 border border-border/40">
                  <span className="text-muted-foreground text-[10px] block">Avanço Semanal</span>
                  <span className="font-bold text-emerald-500">+ 1.8% Físico</span>
                </div>
                <div className="p-2.5 rounded-xl bg-background/50 border border-border/40">
                  <span className="text-muted-foreground text-[10px] block">
                    Desvio do Cronograma
                  </span>
                  <span className="font-bold text-amber-500">- 2 Dias (Granitox)</span>
                </div>
                <div className="p-2.5 rounded-xl bg-background/50 border border-border/40">
                  <span className="text-muted-foreground text-[10px] block">Término Previsto</span>
                  <span className="font-bold text-foreground">30/09/2026</span>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-5 space-y-4">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <PieChart className="h-4 w-4 text-amber-500" />
                Distribuição por Categoria
              </h3>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <Pie
                      data={[
                        { name: "Estrutura/Base", value: 380000, fill: "#64748b" },
                        { name: "Revestimentos", value: 242000, fill: "#10b981" },
                        { name: "Módulos Específicos", value: 392300, fill: "#f59e0b" },
                        { name: "Marcenaria", value: 180000, fill: "#8b5cf6" },
                        { name: "Outros", value: 90100, fill: "#ec4899" },
                      ]}
                      dataKey="value"
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={4}
                    >
                      <Cell fill="#64748b" />
                      <Cell fill="#10b981" />
                      <Cell fill="#f59e0b" />
                      <Cell fill="#8b5cf6" />
                      <Cell fill="#ec4899" />
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#18181b",
                        borderRadius: "12px",
                        fontSize: "11px",
                      }}
                    />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Módulos Específicos
                  </span>
                  <span className="font-bold text-foreground">R$ 392.300 (36%)</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-500" /> Estrutura & Alvenaria
                  </span>
                  <span className="font-bold text-foreground">R$ 378.000 (35%)</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Revestimentos Finos
                  </span>
                  <span className="font-bold text-foreground">R$ 242.000 (22%)</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <span className="h-2.5 w-2.5 rounded-full bg-purple-500" /> Marcenaria
                    Todeschini
                  </span>
                  <span className="font-bold text-foreground">R$ 180.000 (17%)</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </TabsContent>

        {/* TAB 2: CURVA S */}
        <TabsContent value="curvas" className="space-y-6">
          <GlassCard className="p-5 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="text-sm font-bold text-foreground">
                  Relatório Detalhado da Curva S (Físico x Financeiro)
                </h3>
                <p className="text-xs text-muted-foreground">
                  Projeção do Marco S1 até a entrega do Marco S9 em Setembro/2026
                </p>
              </div>
              <Button
                onClick={handlePrintPdf}
                size="sm"
                variant="outline"
                className="text-xs rounded-xl gap-1"
              >
                <Printer className="h-3.5 w-3.5" /> Exportar Gráfico
              </Button>
            </div>

            <div className="h-[320px] w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={CURVA_S_DATA}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="mes" stroke="#888888" fontSize={11} />
                  <YAxis yAxisId="left" stroke="#888888" fontSize={11} unit="%" />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="#888888"
                    fontSize={11}
                    unit="k"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#18181b",
                      borderRadius: "12px",
                      fontSize: "11px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Bar
                    yAxisId="right"
                    dataKey="previstoFin"
                    name="Orçado Acumulado"
                    fill="#3f3f46"
                    radius={[4, 4, 0, 0]}
                    opacity={0.5}
                  />
                  <Bar
                    yAxisId="right"
                    dataKey="realizadoFin"
                    name="Realizado Acumulado"
                    fill="#f59e0b"
                    radius={[4, 4, 0, 0]}
                  />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="previstoFisico"
                    name="Físico Planejado S1 (%)"
                    stroke="#60a5fa"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="realizadoFisico"
                    name="Físico Executado (%)"
                    stroke="#10b981"
                    strokeWidth={3}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </TabsContent>

        {/* TAB 3: CURVA ABC */}
        <TabsContent value="abc" className="space-y-6">
          <GlassCard className="p-5 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="text-sm font-bold text-foreground">
                  Análise da Curva ABC de Insumos & Contratos
                </h3>
                <p className="text-xs text-muted-foreground">
                  Classificação Pareto (Classe A: 80% do valor representa os principais contratos)
                </p>
              </div>
              <Badge className="bg-amber-500/20 text-amber-500 border-amber-500/30">
                Análise de Pareto
              </Badge>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border/50 text-muted-foreground uppercase text-[10px] tracking-wider">
                    <th className="p-2.5">Classe</th>
                    <th className="p-2.5">Insumo / Contrato</th>
                    <th className="p-2.5">Fornecedor</th>
                    <th className="p-2.5 text-right">Valor Total (R$)</th>
                    <th className="p-2.5 text-right">% do Total</th>
                    <th className="p-2.5 text-right">% Acumulado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {CURVA_ABC_ITEMS.map((item) => (
                    <tr key={item.id} className="hover:bg-muted/30 transition-colors">
                      <td className="p-2.5">
                        <Badge
                          className={`text-[9px] px-2 py-0.5 ${
                            item.classe === "A"
                              ? "bg-rose-500/20 text-rose-500 border-rose-500/30 font-bold"
                              : item.classe === "B"
                                ? "bg-amber-500/20 text-amber-500 border-amber-500/30"
                                : "bg-muted text-muted-foreground"
                          }`}
                        >
                          Classe {item.classe}
                        </Badge>
                      </td>
                      <td className="p-2.5 font-semibold text-foreground">{item.item}</td>
                      <td className="p-2.5 text-muted-foreground">{item.fornecedor}</td>
                      <td className="p-2.5 text-right font-bold text-foreground">
                        R$ {item.valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </td>
                      <td className="p-2.5 text-right font-medium text-amber-500">
                        {item.pctTotal}%
                      </td>
                      <td className="p-2.5 text-right font-mono text-muted-foreground">
                        {item.pctAcum}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </TabsContent>

        {/* TAB 4: FOTOS & INSPEÇÃO TÉCNICA */}
        <TabsContent value="fotos" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FOTOS_INSPECAO.map((f) => (
              <GlassCard key={f.id} className="p-4 space-y-3 overflow-hidden group">
                <div className="relative h-48 w-full rounded-xl overflow-hidden bg-muted">
                  <img
                    src={f.url}
                    alt={f.titulo}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-black/70 backdrop-blur-md text-white text-[10px] border-white/20">
                      {f.ambiente}
                    </Badge>
                  </div>
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-emerald-500 text-black font-bold text-[10px]">
                      {f.status}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <h4 className="font-bold text-foreground">{f.titulo}</h4>
                    <span className="text-[10px] text-muted-foreground">{f.data}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{f.obs}</p>
                  <div className="flex items-center justify-between pt-2 text-[10px] text-muted-foreground border-t border-border/40">
                    <span>
                      Inspecionado por: <strong className="text-foreground">{f.eng}</strong>
                    </span>
                    <button
                      onClick={handlePrintPdf}
                      className="text-amber-500 hover:underline flex items-center gap-1 cursor-pointer font-semibold"
                    >
                      <Eye className="h-3 w-3" /> Ver no PDF
                    </button>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </TabsContent>

        {/* TAB 5: FINANCEIRO */}
        <TabsContent value="financeiro" className="space-y-6">
          <GlassCard className="p-5 space-y-4">
            <h3 className="text-sm font-bold text-foreground">
              Relatório Financeiro & Fluxo de Desembolsos
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-background/50 border border-border/40">
                <span className="text-[10px] text-muted-foreground block uppercase font-bold">
                  Total Pago (Acumulado)
                </span>
                <span className="text-lg font-black text-emerald-500">R$ 1.082.400,00</span>
              </div>
              <div className="p-3 rounded-xl bg-background/50 border border-border/40">
                <span className="text-[10px] text-muted-foreground block uppercase font-bold">
                  Contas a Vencer (7 dias)
                </span>
                <span className="text-lg font-black text-amber-500">R$ 84.100,00</span>
              </div>
              <div className="p-3 rounded-xl bg-background/50 border border-border/40">
                <span className="text-[10px] text-muted-foreground block uppercase font-bold">
                  Retenção Contratual (5%)
                </span>
                <span className="text-lg font-black text-blue-500">R$ 54.120,00</span>
              </div>
            </div>
          </GlassCard>
        </TabsContent>

        {/* TAB 6: FORNECEDORES */}
        <TabsContent value="fornecedores" className="space-y-6">
          <GlassCard className="p-5 space-y-4">
            <h3 className="text-sm font-bold text-foreground">
              Desempenho & Avaliação de Fornecedores
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border/50 text-muted-foreground uppercase text-[10px] tracking-wider">
                    <th className="p-2.5">Fornecedor</th>
                    <th className="p-2.5">Escopo</th>
                    <th className="p-2.5">Taxa de Entrega</th>
                    <th className="p-2.5">Qualidade</th>
                    <th className="p-2.5">SLA</th>
                    <th className="p-2.5 text-right">Contrato Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {FORNECEDORES_RELATORIO.map((f, i) => (
                    <tr key={i} className="hover:bg-muted/30">
                      <td className="p-2.5 font-bold text-foreground">{f.nome}</td>
                      <td className="p-2.5 text-muted-foreground">{f.escopo}</td>
                      <td className="p-2.5 font-semibold text-emerald-500">{f.entrega}</td>
                      <td className="p-2.5 text-amber-500 font-medium">{f.qualidade}</td>
                      <td className="p-2.5">
                        <Badge
                          variant="secondary"
                          className={`text-[9px] ${f.sla.includes("Atraso") ? "bg-rose-500/20 text-rose-500" : "bg-emerald-500/20 text-emerald-500"}`}
                        >
                          {f.sla}
                        </Badge>
                      </td>
                      <td className="p-2.5 text-right font-bold text-foreground">
                        R$ {f.orcado.toLocaleString("pt-BR")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </TabsContent>

        {/* TAB 7: MATERIAIS */}
        <TabsContent value="materiais" className="space-y-6">
          <GlassCard className="p-5 space-y-4">
            <h3 className="text-sm font-bold text-foreground">
              Relatório de Estoque & Consumo de Materiais
            </h3>
            <p className="text-xs text-muted-foreground">
              Monitoramento de perdas e requisições para o canteiro
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-background/50 border border-border/40 space-y-1">
                <span className="text-[10px] text-muted-foreground block font-bold">
                  Porcelanato Portobello 120x120
                </span>
                <span className="text-sm font-bold text-foreground">240 m² em Estoque</span>
                <span className="text-[10px] text-emerald-500 block">Perda: 1.2% (Excelente)</span>
              </div>
              <div className="p-3 rounded-xl bg-background/50 border border-border/40 space-y-1">
                <span className="text-[10px] text-muted-foreground block font-bold">
                  Tubulação PPR Aquatherm
                </span>
                <span className="text-sm font-bold text-foreground">45 metros em Estoque</span>
                <span className="text-[10px] text-rose-500 block">
                  Perda: 8.2% (Atenção Alerta)
                </span>
              </div>
              <div className="p-3 rounded-xl bg-background/50 border border-border/40 space-y-1">
                <span className="text-[10px] text-muted-foreground block font-bold">
                  Perfil LED Stella 2700K
                </span>
                <span className="text-sm font-bold text-foreground">50m Adquiridos</span>
                <span className="text-[10px] text-emerald-500 block">Pronto para Instalação</span>
              </div>
            </div>
          </GlassCard>
        </TabsContent>

        {/* TAB 8: GARANTIAS & ARTS */}
        <TabsContent value="garantias" className="space-y-6">
          <GlassCard className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-foreground">
                  Dossiê de Garantias, Manual de Uso & ARTs
                </h3>
                <p className="text-xs text-muted-foreground">
                  Documentação legal para entrega final do imóvel
                </p>
              </div>
              <Badge className="bg-blue-500/20 text-blue-500 border-blue-500/30">
                CREA-SP Ativo
              </Badge>
            </div>

            <div className="space-y-2.5">
              {GARANTIAS_LIST.map((g) => (
                <div
                  key={g.id}
                  className="p-3 rounded-xl bg-background/50 border border-border/40 flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <span className="font-bold text-foreground block">{g.item}</span>
                    <span className="text-[10px] text-muted-foreground">
                      {g.tipo} · {g.reponsavel}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-semibold text-emerald-500 block">{g.validade}</span>
                    <Badge
                      variant="outline"
                      className="text-[9px] border-emerald-500/40 text-emerald-500"
                    >
                      {g.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </TabsContent>

        {/* TAB 9: HISTÓRICO */}
        <TabsContent value="historico" className="space-y-6">
          <GlassCard className="p-5 space-y-4">
            <h3 className="text-sm font-bold text-foreground">
              Trilha de Auditoria & Histórico de Emissões
            </h3>
            <div className="space-y-2">
              {HISTORICO_LOGS.map((log) => (
                <div
                  key={log.id}
                  className="p-3 rounded-xl bg-background/50 border border-border/40 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-amber-500 shrink-0" />
                    <div>
                      <span className="font-semibold text-foreground block">{log.acao}</span>
                      <span className="text-[10px] text-muted-foreground">
                        {log.usuario} · Módulo: {log.mod}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] text-muted-foreground shrink-0 font-mono">
                    {log.data}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        </TabsContent>
      </Tabs>

      {/* MODAL 1: VISUALIZADOR DE PDF PROFISSIONAL (A4 PRINT PREVIEW) */}
      <Dialog open={showPdfModal} onOpenChange={setShowPdfModal}>
        <DialogContent className="max-w-4xl h-[90vh] flex flex-col p-0 rounded-2xl border-border/80 bg-zinc-950 text-foreground overflow-hidden">
          <DialogHeader className="p-4 border-b border-border/60 bg-zinc-900/80 flex flex-row items-center justify-between shrink-0">
            <div>
              <DialogTitle className="text-sm font-bold flex items-center gap-2">
                <Printer className="h-4 w-4 text-amber-500" />
                Pré-Visualização de Relatório Impresso / PDF Executivo
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                Documento Timbrado Obralux com Selo CREA/ART e Validação Digital
              </DialogDescription>
            </div>

            <div className="flex items-center gap-2 pr-6">
              <Button
                size="sm"
                onClick={() => {
                  window.print();
                }}
                className="rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-semibold text-xs gap-1.5"
              >
                <Printer className="h-3.5 w-3.5" /> Imprimir Documento
              </Button>
            </div>
          </DialogHeader>

          {/* PRINTABLE A4 CONTAINER */}
          <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-zinc-900 text-zinc-100 font-sans space-y-6">
            <div className="p-8 bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl space-y-6 max-w-3xl mx-auto border-t-4 border-t-amber-500">
              {/* Header Company Brand */}
              <div className="flex justify-between items-start border-b border-zinc-800 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-amber-500 text-black font-extrabold grid place-items-center text-sm">
                      OB
                    </div>
                    <div>
                      <h1 className="text-lg font-black tracking-tight text-white">
                        OBRALUX ENGENHARIA
                      </h1>
                      <p className="text-[10px] uppercase tracking-widest text-amber-500 font-bold">
                        Gestão de Obras de Alto Padrão
                      </p>
                    </div>
                  </div>
                </div>
                <div className="text-right text-[10px] text-zinc-400 space-y-0.5">
                  <p className="font-bold text-white">RESIDENCIAL ALPHAVILLE · CASA 04</p>
                  <p>Relatório Executivo Mensal · Fase 04</p>
                  <p>Emissão: 28/07/2026</p>
                </div>
              </div>

              {/* Title & Technical Responsibility */}
              <div className="grid grid-cols-2 gap-4 p-3 rounded-lg bg-zinc-900/80 border border-zinc-800 text-xs">
                <div>
                  <span className="text-[10px] text-zinc-400 block uppercase font-bold">
                    Responsável Técnico
                  </span>
                  <span className="font-bold text-white">Eng. Ricardo Maia</span>
                  <span className="text-[10px] text-zinc-400 block">
                    CREA/SP 506922 · ART #2026-901
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-zinc-400 block uppercase font-bold">
                    Status do Projeto
                  </span>
                  <span className="font-bold text-emerald-400">68% Concluído (Dentro do Teto)</span>
                  <span className="text-[10px] text-zinc-400 block">Orçamento R$ 1.485.000,00</span>
                </div>
              </div>

              {/* Executive Summary */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500 border-b border-zinc-800 pb-1">
                  1. Sumário Executivo de Engenharia
                </h3>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  A obra Residencial Alphaville encontra-se na Fase 04 de Acabamentos Finos com
                  progresso físico acumulado em 68,0%. A execução financeira registra desembolso
                  total de R$ 1.082.400,00, mantendo uma economia projetada de R$ 2.900,00 (-0,2%)
                  em relação ao orçamento base. O cronograma do Marco S9 projeta término para
                  30/09/2026.
                </p>
              </div>

              {/* Finance Table */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500 border-b border-zinc-800 pb-1">
                  2. Balanço Financeiro por Módulo
                </h3>
                <table className="w-full text-left text-[11px]">
                  <thead>
                    <tr className="border-b border-zinc-800 text-zinc-400 font-bold">
                      <th className="py-1">Módulo</th>
                      <th className="py-1 text-right">Orçado (R$)</th>
                      <th className="py-1 text-right">Realizado (R$)</th>
                      <th className="py-1 text-right">% Exec.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/50">
                    <tr>
                      <td className="py-1.5 text-zinc-200">Estrutura & Alvenaria</td>
                      <td className="py-1.5 text-right font-mono">380.000,00</td>
                      <td className="py-1.5 text-right font-mono text-zinc-200">378.000,00</td>
                      <td className="py-1.5 text-right font-bold text-emerald-400">99,4%</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 text-zinc-200">Automação Lutron & Clima VRF</td>
                      <td className="py-1.5 text-right font-mono">418.000,00</td>
                      <td className="py-1.5 text-right font-mono text-zinc-200">392.300,00</td>
                      <td className="py-1.5 text-right font-bold text-emerald-400">93,8%</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 text-zinc-200">Marcenaria Todeschini</td>
                      <td className="py-1.5 text-right font-mono">280.000,00</td>
                      <td className="py-1.5 text-right font-mono text-zinc-200">180.000,00</td>
                      <td className="py-1.5 text-right font-bold text-amber-400">64,2%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* QR Code Validation & Signatures */}
              <div className="pt-6 border-t border-zinc-800 flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 bg-white p-1 rounded grid place-items-center shrink-0">
                    <QrCode className="h-10 w-10 text-black" />
                  </div>
                  <div>
                    <span className="font-bold text-white block">Autenticação Digital Obralux</span>
                    <span className="text-zinc-400">Hash: 8f9a-32e1-4b7c-9012</span>
                    <span className="text-emerald-400 block font-semibold">
                      Documento Assinado Digitalmente
                    </span>
                  </div>
                </div>

                <div className="text-right space-y-4">
                  <div className="w-40 border-b border-zinc-700 mx-auto" />
                  <div>
                    <span className="font-bold text-white block">Eng. Ricardo Maia</span>
                    <span className="text-zinc-400">CREA/SP 506922</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* MODAL 2: COMPARATIVO DE VERSÕES (S1 x S9) */}
      <Dialog open={showCompareModal} onOpenChange={setShowCompareModal}>
        <DialogContent className="max-w-2xl rounded-2xl border-border/80 bg-card/95 backdrop-blur-xl">
          <DialogHeader>
            <DialogTitle className="text-sm font-bold flex items-center gap-2">
              <ArrowRightLeft className="h-4 w-4 text-amber-500" />
              Relatório Comparativo: Baseline (Marco S1) vs Realizado (Marco S9)
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Análise lado a lado das variações orçamentárias e desvios de cronograma.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-muted/40 border border-border/40 space-y-1">
                <span className="text-[10px] font-bold text-muted-foreground uppercase block">
                  Baseline S1 (Aprovado)
                </span>
                <span className="text-sm font-bold text-foreground">R$ 1.485.000,00</span>
                <span className="text-[10px] text-muted-foreground block">
                  Prazo Teto: 30/09/2026
                </span>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-1">
                <span className="text-[10px] font-bold text-amber-500 uppercase block">
                  Projeção Final S9
                </span>
                <span className="text-sm font-bold text-foreground">R$ 1.482.100,00</span>
                <span className="text-[10px] text-emerald-500 block font-bold">
                  Economia: R$ 2.900,00 (-0,2%)
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-background/60 border border-border/50 space-y-2">
              <span className="font-bold text-foreground block">
                Análise de Desvios de Fornecedores
              </span>
              <div className="space-y-1 text-[11px]">
                <div className="flex justify-between">
                  <span>Marmoraria Granitox:</span>
                  <span className="text-rose-500 font-semibold">+ 4 dias no cronograma</span>
                </div>
                <div className="flex justify-between">
                  <span>Lutron HomeWorks:</span>
                  <span className="text-emerald-500 font-semibold">
                    100% no prazo com economia de frete
                  </span>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}
