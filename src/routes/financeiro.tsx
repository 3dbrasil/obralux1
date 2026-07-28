import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { GlassCard, PageShell } from "@/components/page-shell";
import { KpiCard } from "@/components/design-system/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import {
  Wallet,
  TrendingUp,
  DollarSign,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Plus,
  CreditCard,
  QrCode,
  Building2,
  Layers,
  AlertCircle,
  Sparkles,
  Download,
  Printer,
  FileSpreadsheet,
  FileText,
  Calendar,
  Home,
  Check,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  Scale,
  Receipt,
  PieChart as PieIcon,
  Activity,
  ChevronRight,
  CheckSquare,
  AlertTriangle,
  Flame,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/financeiro")({
  head: () => ({
    meta: [
      { title: "ERP Financeiro de Obras · Obralux SaaS" },
      {
        name: "description",
        content:
          "ERP Financeiro completo para construção civil: Centros de Custo, Fluxo de Caixa, Parcelamentos, PIX/TED/Boleto, Curva ABC, Curva S, Previsão e Relatórios.",
      },
      { property: "og:title", content: "ERP Financeiro Obralux" },
      {
        property: "og:description",
        content:
          "Gestão financeira avançada para obras com Curva ABC, Curva S e controle de parcelamentos.",
      },
    ],
  }),
  component: FinanceiroERP,
});

// TYPES
export type PaymentMethod = "PIX" | "TED" | "Boleto" | "Cartão";
export type PaymentStatus = "Pago" | "Pendente" | "Agendado" | "Em Atraso";
export type ErpTab =
  | "visao_geral"
  | "centro_custos"
  | "fluxo_caixa"
  | "parcelamentos"
  | "lancamentos"
  | "curva_abc"
  | "curva_s"
  | "ambientes_etapas"
  | "previsao"
  | "relatorios";

export interface ExpenseItem {
  id: string;
  dataVencimento: string;
  dataPagamento?: string;
  descricao: string;
  centroCusto: string;
  etapa: string;
  ambiente: string;
  fornecedor: string;
  valor: number;
  metodo: PaymentMethod;
  status: PaymentStatus;
  parcelaInfo?: string; // e.g. "2/6"
  comprovante?: string;
  codigoBarras?: string;
  chavePix?: string;
}

export interface CostCenter {
  id: string;
  code: string;
  name: string;
  responsavel: string;
  orcado: number;
  realizado: number;
  comprometido: number;
}

export interface InstallmentPlan {
  id: string;
  titulo: string;
  fornecedor: string;
  centroCusto: string;
  valorTotal: number;
  numParcelas: number;
  parcelasPagas: number;
  valorParcela: number;
  metodo: PaymentMethod;
  proximoVencimento: string;
}

// INITIAL ERP MOCK DATA
const INITIAL_COST_CENTERS: CostCenter[] = [
  {
    id: "cc-1",
    code: "CC-101",
    name: "Canteiro & Infraestrutura",
    responsavel: "Eng. Rodrigo Silva",
    orcado: 180000,
    realizado: 172000,
    comprometido: 8000,
  },
  {
    id: "cc-2",
    code: "CC-102",
    name: "Estrutura & Alvenaria",
    responsavel: "Eng. Rodrigo Silva",
    orcado: 350000,
    realizado: 345000,
    comprometido: 5000,
  },
  {
    id: "cc-3",
    code: "CC-103",
    name: "Revestimentos & Porcelanato",
    responsavel: "Arq. Paula Mendonça",
    orcado: 420000,
    realizado: 284000,
    comprometido: 96000,
  },
  {
    id: "cc-4",
    code: "CC-104",
    name: "Marcenaria Sob Medida",
    responsavel: "Arq. Paula Mendonça",
    orcado: 380000,
    realizado: 180000,
    comprometido: 180000,
  },
  {
    id: "cc-5",
    code: "CC-105",
    name: "Louças, Metais & Mármores",
    responsavel: "Gestão Obralux",
    orcado: 220000,
    realizado: 142000,
    comprometido: 58000,
  },
  {
    id: "cc-6",
    code: "CC-106",
    name: "Iluminação & Automação LED",
    responsavel: "Eng. Elétrica Alpha",
    orcado: 150000,
    realizado: 88000,
    comprometido: 42000,
  },
  {
    id: "cc-7",
    code: "CC-107",
    name: "Área Externa & Paisagismo",
    responsavel: "Arq. Paula Mendonça",
    orcado: 200000,
    realizado: 65000,
    comprometido: 95000,
  },
];

const INITIAL_EXPENSES: ExpenseItem[] = [
  {
    id: "exp-1",
    dataVencimento: "2026-07-28",
    dataPagamento: "2026-07-28",
    descricao: "Porcelanato Portobello 120x120 Calacatta (Lote 1)",
    centroCusto: "CC-103 Revestimentos & Porcelanato",
    etapa: "Porcelanato & Revestimentos",
    ambiente: "Living / Sala Integrada",
    fornecedor: "Portobello S.A.",
    valor: 48500,
    metodo: "PIX",
    status: "Pago",
    parcelaInfo: "1/3",
    comprovante: "comprovante_pix_portobello_48k.pdf",
    chavePix: "financeiro@portobello.com.br",
  },
  {
    id: "exp-2",
    dataVencimento: "2026-07-30",
    descricao: "Marcenaria Sob Medida — Cozinha Gourmet & Ilha (Parcela 2/6)",
    centroCusto: "CC-104 Marcenaria Sob Medida",
    etapa: "Marcenaria Sob Medida",
    ambiente: "Cozinha Gourmet",
    fornecedor: "Marcenaria Nobre Ltda",
    valor: 42800,
    metodo: "Boleto",
    status: "Pendente",
    parcelaInfo: "2/6",
    codigoBarras: "34191.79001 01043.510047 91020.150008 8 98010000428000",
  },
  {
    id: "exp-3",
    dataVencimento: "2026-07-25",
    dataPagamento: "2026-07-25",
    descricao: "Argamassa AC-III Dupla Colagem Quartzolit (120 sacos)",
    centroCusto: "CC-103 Revestimentos & Porcelanato",
    etapa: "Porcelanato & Revestimentos",
    ambiente: "Geral Obra",
    fornecedor: "Quartzolit Brasil",
    valor: 4360,
    metodo: "TED",
    status: "Pago",
    parcelaInfo: "1/1",
    comprovante: "ted_comprovante_quartzolit.pdf",
  },
  {
    id: "exp-4",
    dataVencimento: "2026-08-05",
    descricao: "Perfil Slim LED Integrado + Fitas 24V 2700K Warm",
    centroCusto: "CC-106 Iluminação & Automação LED",
    etapa: "Iluminação & Automação",
    ambiente: "Suíte Master",
    fornecedor: "Lumini Iluminação",
    valor: 12400,
    metodo: "Cartão",
    status: "Agendado",
    parcelaInfo: "1/4",
  },
  {
    id: "exp-5",
    dataVencimento: "2026-07-20",
    descricao: "Torneira Monocomando Dourada Deca + Sifões Inox",
    centroCusto: "CC-105 Louças, Metais & Mármores",
    etapa: "Louças & Metais Deca",
    ambiente: "Banhos / Lavabo",
    fornecedor: "Deca S.A.",
    valor: 9800,
    metodo: "PIX",
    status: "Pago",
    parcelaInfo: "1/1",
    comprovante: "pix_deca_metais_9800.pdf",
  },
  {
    id: "exp-6",
    dataVencimento: "2026-07-22",
    descricao: "Pintura Aveludada Suvinil Toque de Luz (50 latas)",
    centroCusto: "CC-103 Revestimentos & Porcelanato",
    etapa: "Pintura Fina Aveludada",
    ambiente: "Área Social e Varanda",
    fornecedor: "Suvinil Tintas",
    valor: 15600,
    metodo: "Boleto",
    status: "Em Atraso",
    parcelaInfo: "1/2",
    codigoBarras: "23793.38128 60000.123456 01000.891234 1 97890000156000",
  },
  {
    id: "exp-7",
    dataVencimento: "2026-08-10",
    descricao: "Esquadrias de Alumínio Linha Gold Preto Anodizado",
    centroCusto: "CC-101 Canteiro & Infraestrutura",
    etapa: "Estrutura & Alvenaria",
    ambiente: "Fachada & Varanda",
    fornecedor: "Alumini Esquadrias",
    valor: 38000,
    metodo: "TED",
    status: "Agendado",
    parcelaInfo: "3/5",
  },
];

const INITIAL_INSTALLMENTS: InstallmentPlan[] = [
  {
    id: "inst-1",
    titulo: "Contrato Integral de Marcenaria Sob Medida",
    fornecedor: "Marcenaria Nobre Ltda",
    centroCusto: "CC-104 Marcenaria Sob Medida",
    valorTotal: 256800,
    numParcelas: 6,
    parcelasPagas: 1,
    valorParcela: 42800,
    metodo: "Boleto",
    proximoVencimento: "2026-07-30",
  },
  {
    id: "inst-2",
    titulo: "Fornecimento de Porcelanatos Grandes Formatos",
    fornecedor: "Portobello S.A.",
    centroCusto: "CC-103 Revestimentos",
    valorTotal: 145500,
    numParcelas: 3,
    parcelasPagas: 1,
    valorParcela: 48500,
    metodo: "PIX",
    proximoVencimento: "2026-08-28",
  },
  {
    id: "inst-3",
    titulo: "Projeto Luminotécnico & Perfis LED Inteligentes",
    fornecedor: "Lumini Iluminação",
    centroCusto: "CC-106 Iluminação",
    valorTotal: 49600,
    numParcelas: 4,
    parcelasPagas: 0,
    valorParcela: 12400,
    metodo: "Cartão",
    proximoVencimento: "2026-08-05",
  },
];

// CURVA S DATA (FINANCIAL CUMULATIVE IN R$ THOUSANDS)
const CURVA_S_FINANCEIRA = [
  { mes: "Jan", previstoAcum: 180, executadoAcum: 172, desvio: -8 },
  { mes: "Fev", previstoAcum: 390, executadoAcum: 380, desvio: -10 },
  { mes: "Mar", previstoAcum: 650, executadoAcum: 625, desvio: -25 },
  { mes: "Abr", previstoAcum: 980, executadoAcum: 940, desvio: -40 },
  { mes: "Mai", previstoAcum: 1320, executadoAcum: 1280, desvio: -40 },
  { mes: "Jun", previstoAcum: 1680, executadoAcum: 1590, desvio: -90 },
  { mes: "Jul", previstoAcum: 1910, executadoAcum: 1780, desvio: -130 },
  { mes: "Ago (Projetado)", previstoAcum: 2100, executadoAcum: 2020, desvio: -80 },
];

// FLUXO DE CAIXA MENSAL DATA
const FLUXO_CAIXA_MENSAL = [
  { mes: "Jan/26", entradas: 300, saidas: 172, saldoLiquido: 128 },
  { mes: "Fev/26", entradas: 250, saidas: 208, saldoLiquido: 42 },
  { mes: "Mar/26", entradas: 300, saidas: 245, saldoLiquido: 55 },
  { mes: "Abr/26", entradas: 350, saidas: 315, saldoLiquido: 35 },
  { mes: "Mai/26", entradas: 400, saidas: 340, saldoLiquido: 60 },
  { mes: "Jun/26", entradas: 380, saidas: 310, saldoLiquido: 70 },
  { mes: "Jul/26", entradas: 320, saidas: 190, saldoLiquido: 130 },
  { mes: "Ago/26 (Prev)", entradas: 200, saidas: 240, saldoLiquido: -40 },
];

// COSTS BY ENVIRONMENT DATA
const CUSTOS_POR_AMBIENTE = [
  { ambiente: "Living & Estar", orcado: 320000, executado: 284000 },
  { ambiente: "Cozinha Gourmet", orcado: 380000, executado: 310000 },
  { ambiente: "Suíte Master", orcado: 290000, executado: 215000 },
  { ambiente: "Banhos (4 un)", orcado: 180000, executado: 142000 },
  { ambiente: "Varanda & Gourmet Ext.", orcado: 240000, executado: 188000 },
  { ambiente: "Lavabo Social", orcado: 65000, executado: 52000 },
  { ambiente: "Piscina & Solarium", orcado: 210000, executado: 120000 },
];

// COSTS BY STAGE DATA
const CUSTOS_POR_ETAPA = [
  { etapa: "Infraestrutura & Canteiro", orcado: 180000, executado: 172000 },
  { etapa: "Estrutura & Alvenaria", orcado: 350000, executado: 345000 },
  { etapa: "Porcelanato & Revestimentos", orcado: 420000, executado: 284000 },
  { etapa: "Marcenaria Sob Medida", orcado: 380000, executado: 180000 },
  { etapa: "Louças & Metais Deca", orcado: 220000, executado: 142000 },
  { etapa: "Iluminação & LED", orcado: 150000, executado: 88000 },
  { etapa: "Pintura Fina", orcado: 110000, executado: 45000 },
];

const tooltipStyle = {
  background: "color-mix(in oklab, var(--popover) 95%, transparent)",
  border: "1px solid var(--border)",
  borderRadius: 12,
  backdropFilter: "blur(16px)",
  fontFamily: "var(--font-sans)",
  fontSize: 12,
};

export function FinanceiroERP() {
  const [activeTab, setActiveTab] = useState<ErpTab>("visao_geral");
  const [expenses, setExpenses] = useState<ExpenseItem[]>(INITIAL_EXPENSES);
  const [costCenters, setCostCenters] = useState<CostCenter[]>(INITIAL_COST_CENTERS);
  const [installments, setInstallments] = useState<InstallmentPlan[]>(INITIAL_INSTALLMENTS);

  // Filters state
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("todos");
  const [methodFilter, setMethodFilter] = useState<string>("todos");
  const [costCenterFilter, setCostCenterFilter] = useState<string>("todos");

  // Selected item modals
  const [selectedExpenseForPayment, setSelectedExpenseForPayment] = useState<ExpenseItem | null>(
    null,
  );
  const [isNewExpenseOpen, setIsNewExpenseOpen] = useState(false);

  // Form State for New Expense / Installment
  const [newForm, setNewForm] = useState({
    descricao: "",
    valor: "",
    dataVencimento: "2026-08-01",
    centroCusto: "CC-103 Revestimentos & Porcelanato",
    etapa: "Porcelanato & Revestimentos",
    ambiente: "Living / Sala Integrada",
    fornecedor: "",
    metodo: "PIX" as PaymentMethod,
    numParcelas: 1,
  });

  // Calculate global summary KPIs
  const totalOrcado = useMemo(
    () => costCenters.reduce((acc, c) => acc + c.orcado, 0),
    [costCenters],
  );
  const totalExecutado = useMemo(
    () => expenses.filter((e) => e.status === "Pago").reduce((acc, e) => acc + e.valor, 0),
    [expenses],
  );
  const totalPendente = useMemo(
    () =>
      expenses
        .filter((e) => e.status === "Pendente" || e.status === "Em Atraso")
        .reduce((acc, e) => acc + e.valor, 0),
    [expenses],
  );
  const saldoRemanescente = totalOrcado - totalExecutado;

  // Filtered Expenses
  const filteredExpenses = useMemo(() => {
    return expenses.filter((exp) => {
      const matchSearch =
        exp.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exp.fornecedor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exp.centroCusto.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = statusFilter === "todos" || exp.status === statusFilter;
      const matchMethod = methodFilter === "todos" || exp.metodo === methodFilter;
      const matchCC = costCenterFilter === "todos" || exp.centroCusto.includes(costCenterFilter);

      return matchSearch && matchStatus && matchMethod && matchCC;
    });
  }, [expenses, searchTerm, statusFilter, methodFilter, costCenterFilter]);

  // Payment Method Breakdown
  const methodBreakdown = useMemo(() => {
    const map: Record<PaymentMethod, number> = { PIX: 0, TED: 0, Boleto: 0, Cartão: 0 };
    expenses.forEach((e) => {
      map[e.metodo] += e.valor;
    });
    return Object.entries(map).map(([metodo, valor]) => ({ metodo, valor }));
  }, [expenses]);

  // ABC Curve Pareto Calculation (Sorted items descending by monetary value)
  const abcCurveItems = useMemo(() => {
    const sorted = [...expenses].sort((a, b) => b.valor - a.valor);
    const totalVal = sorted.reduce((sum, item) => sum + item.valor, 0);

    let acum = 0;
    return sorted.map((item) => {
      acum += item.valor;
      const pctAcum = totalVal > 0 ? (acum / totalVal) * 100 : 0;
      let classe = "C";
      if (pctAcum <= 80) classe = "A";
      else if (pctAcum <= 95) classe = "B";

      return {
        ...item,
        pctTotal: totalVal > 0 ? (item.valor / totalVal) * 100 : 0,
        pctAcum,
        classe,
      };
    });
  }, [expenses]);

  // Handle Mark Payment Executed
  const handleConfirmPayment = (id: string, methodUsed: PaymentMethod) => {
    setExpenses((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "Pago",
              dataPagamento: new Date().toISOString().split("T")[0],
              metodo: methodUsed,
              comprovante: `comprovante_pagamento_${methodUsed.toLowerCase()}_${Date.now()}.pdf`,
            }
          : item,
      ),
    );

    setSelectedExpenseForPayment(null);
    toast.success(`Pagamento via ${methodUsed} liquidado com sucesso!`, {
      description: "Lançamento atualizado para Pago no ERP e comprovante emitido.",
    });
  };

  // Handle Create New ERP Expense / Installments
  const handleCreateExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newForm.descricao || !newForm.valor) {
      toast.error("Preencha a descrição e o valor.");
      return;
    }

    const valNum = parseFloat(newForm.valor);
    const parcelas = Number(newForm.numParcelas) || 1;

    if (parcelas > 1) {
      // Create Installment Plan
      const newPlan: InstallmentPlan = {
        id: `inst-${Date.now()}`,
        titulo: newForm.descricao,
        fornecedor: newForm.fornecedor || "Fornecedor ERP",
        centroCusto: newForm.centroCusto,
        valorTotal: valNum,
        numParcelas: parcelas,
        parcelasPagas: 0,
        valorParcela: Math.round((valNum / parcelas) * 100) / 100,
        metodo: newForm.metodo,
        proximoVencimento: newForm.dataVencimento,
      };

      setInstallments((prev) => [newPlan, ...prev]);

      // Create first installment expense
      const firstExp: ExpenseItem = {
        id: `exp-${Date.now()}`,
        dataVencimento: newForm.dataVencimento,
        descricao: `${newForm.descricao} (Parcela 1/${parcelas})`,
        centroCusto: newForm.centroCusto,
        etapa: newForm.etapa,
        ambiente: newForm.ambiente,
        fornecedor: newForm.fornecedor || "Fornecedor ERP",
        valor: newPlan.valorParcela,
        metodo: newForm.metodo,
        status: "Pendente",
        parcelaInfo: `1/${parcelas}`,
      };

      setExpenses((prev) => [firstExp, ...prev]);
      toast.success(`Parcelamento em ${parcelas}x registrado no ERP!`, {
        description: `Total de R$ ${valNum.toLocaleString("pt-BR")} em parcelas de R$ ${newPlan.valorParcela.toLocaleString("pt-BR")}.`,
      });
    } else {
      // Single expense
      const singleExp: ExpenseItem = {
        id: `exp-${Date.now()}`,
        dataVencimento: newForm.dataVencimento,
        descricao: newForm.descricao,
        centroCusto: newForm.centroCusto,
        etapa: newForm.etapa,
        ambiente: newForm.ambiente,
        fornecedor: newForm.fornecedor || "Fornecedor ERP",
        valor: valNum,
        metodo: newForm.metodo,
        status: "Pendente",
        parcelaInfo: "1/1",
      };

      setExpenses((prev) => [singleExp, ...prev]);
      toast.success("Lançamento financeiro registrado com sucesso!");
    }

    setIsNewExpenseOpen(false);
  };

  // Simulate Automatic Report Generation
  const handleGeneratePdfReport = () => {
    toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
      loading: "Gerando Relatório ERP completo em PDF...",
      success: "Relatório Financeiro ERP gerado e baixado!",
      error: "Erro ao gerar relatório.",
    });
  };

  return (
    <PageShell
      title="ERP Financeiro & Gestão Orçamentária"
      subtitle="Sistema ERP integrado para construção civil: Centros de custo, Fluxo de caixa diário/mensal, parcelamentos em lote, pagamentos via PIX/TED/Boleto/Cartão, Curva ABC (Pareto), Curva S acumulada e emissão de relatórios."
      actions={
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={handleGeneratePdfReport}
            className="rounded-xl h-9 text-xs gap-1.5 border-border/60 hover:bg-muted/40 cursor-pointer"
          >
            <Printer className="h-4 w-4 text-amber-500" /> Relatório ERP (PDF)
          </Button>

          <Button
            size="sm"
            onClick={() => setIsNewExpenseOpen(true)}
            className="rounded-xl h-9 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm gap-1.5 cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Novo Lançamento / Parcelamento
          </Button>
        </div>
      }
    >
      {/* ERP NAVIGATION TABS BAR */}
      <GlassCard className="p-2 space-y-2">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: "visao_geral", label: "Visão Geral & KPIs", icon: Activity },
            { id: "centro_custos", label: "Centros de Custo", icon: Building2 },
            { id: "fluxo_caixa", label: "Fluxo de Caixa", icon: TrendingUp },
            { id: "parcelamentos", label: "Parcelamentos", icon: Receipt },
            { id: "lancamentos", label: "Pagamentos & PIX/TED", icon: DollarSign },
            { id: "curva_abc", label: "Curva ABC (Pareto)", icon: PieIcon },
            { id: "curva_s", label: "Curva S Financeira", icon: Layers },
            { id: "ambientes_etapas", label: "Por Ambiente & Etapa", icon: Home },
            { id: "previsao", label: "Previsão 30/60/90d", icon: Flame },
            { id: "relatorios", label: "Relatórios Automáticos", icon: FileText },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as ErpTab)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </GlassCard>

      {/* TOP GLOBAL ERP EXECUTIVE METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Teto Orçamentário Aprovado"
          value={`R$ ${(totalOrcado / 1000000).toFixed(2)}M`}
          isPositive={true}
          sub="Soma dos 7 Centros de Custo"
          icon={Wallet}
          tone="gold"
        />
        <KpiCard
          label="Custo Liquidado (Pago)"
          value={`R$ ${(totalExecutado / 1000).toFixed(0)}k`}
          delta={`${((totalExecutado / totalOrcado) * 100).toFixed(1)}% executado`}
          isPositive={true}
          sub="Total via PIX, TED, Boleto e Cartão"
          bar={(totalExecutado / totalOrcado) * 100}
          icon={CheckCircle2}
          tone="emerald"
        />
        <KpiCard
          label="Compromissos Pendentes"
          value={`R$ ${(totalPendente / 1000).toFixed(1)}k`}
          delta={`${expenses.filter((e) => e.status !== "Pago").length} faturas`}
          isPositive={false}
          sub="Parcelas a vencer & em atraso"
          icon={Clock}
          tone="amber"
        />
        <KpiCard
          label="Saldo Orçamentário Seguro"
          value={`R$ ${(saldoRemanescente / 1000).toFixed(0)}k`}
          isPositive={true}
          sub="Reserva para marcenaria & pintura"
          bar={(saldoRemanescente / totalOrcado) * 100}
          icon={TrendingUp}
          tone="gold"
        />
      </div>

      {/* TAB CONTENT RENDER */}

      {/* 1. VISÃO GERAL & KPIS */}
      {activeTab === "visao_geral" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Quick S-Curve & Cashflow Overview */}
            <GlassCard className="lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between border-b border-border/40 pb-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                    Controle Orçamentário Integrado
                  </p>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    Curva S Financeira (Acumulado R$ k)
                  </h3>
                </div>
                <Badge
                  variant="outline"
                  className="border-amber-500/30 text-amber-500 bg-amber-500/10 font-mono text-[11px]"
                >
                  Variância: -R$ 130k (Abaixo do Orçamento)
                </Badge>
              </div>

              <div className="h-64 w-full pt-1">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={CURVA_S_FINANCEIRA}>
                    <defs>
                      <linearGradient id="goldCurva" x1="0" y1="0" x2="0" y2="1">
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
                      dataKey="mes"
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
                      width={40}
                    />
                    <Tooltip
                      contentStyle={tooltipStyle}
                      formatter={(v: number) => [`R$ ${v}k`, ""]}
                    />
                    <Area
                      type="monotone"
                      name="Orçado Acumulado"
                      dataKey="previstoAcum"
                      stroke="var(--muted-foreground)"
                      strokeDasharray="4 4"
                      fill="transparent"
                      strokeWidth={1.5}
                    />
                    <Area
                      type="monotone"
                      name="Executado Acumulado"
                      dataKey="executadoAcum"
                      stroke="var(--gold)"
                      fill="url(#goldCurva)"
                      strokeWidth={2.5}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            {/* Payment Method Distribution */}
            <GlassCard className="lg:col-span-4 space-y-4">
              <div className="border-b border-border/40 pb-3">
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Meios de Pagamento
                </p>
                <h3 className="font-display text-xl font-bold text-foreground">
                  PIX, TED, Boleto & Cartão
                </h3>
              </div>

              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={methodBreakdown}
                      dataKey="valor"
                      nameKey="metodo"
                      innerRadius={45}
                      outerRadius={75}
                      paddingAngle={4}
                    >
                      <Cell fill="var(--gold)" />
                      <Cell fill="var(--chart-2)" />
                      <Cell fill="var(--chart-3)" />
                      <Cell fill="var(--chart-4)" />
                    </Pie>
                    <Tooltip
                      contentStyle={tooltipStyle}
                      formatter={(v: number) => [`R$ ${v.toLocaleString("pt-BR")}`, "Total"]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                {methodBreakdown.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-xl bg-muted/20 border border-border/40 flex justify-between items-center"
                  >
                    <span className="font-semibold text-muted-foreground">{m.metodo}</span>
                    <span className="font-mono font-bold text-foreground text-[11px]">
                      R$ {(m.valor / 1000).toFixed(1)}k
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Quick Recent Expenses */}
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Últimas Movimentações
                </p>
                <h3 className="font-display text-xl font-bold text-foreground">
                  Extrato Executivo da Obra
                </h3>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setActiveTab("lancamentos")}
                className="text-xs text-amber-500 hover:bg-amber-500/10 cursor-pointer"
              >
                Ver todos os lançamentos <ChevronRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border/40 text-muted-foreground uppercase text-[10px] font-bold tracking-wider font-mono">
                    <th className="py-2.5 px-3">Vencimento</th>
                    <th className="py-2.5 px-3">Descrição / Fornecedor</th>
                    <th className="py-2.5 px-3">Centro de Custo</th>
                    <th className="py-2.5 px-3">Método</th>
                    <th className="py-2.5 px-3 text-right">Valor</th>
                    <th className="py-2.5 px-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {expenses.slice(0, 5).map((exp) => (
                    <tr key={exp.id} className="hover:bg-muted/20 transition-colors">
                      <td className="py-3 px-3 font-mono text-muted-foreground">
                        {exp.dataVencimento}
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-semibold text-foreground">{exp.descricao}</p>
                        <p className="text-[10px] text-muted-foreground">{exp.fornecedor}</p>
                      </td>
                      <td className="py-3 px-3 text-muted-foreground">{exp.centroCusto}</td>
                      <td className="py-3 px-3">
                        <Badge variant="outline" className="text-[10px] font-mono">
                          {exp.metodo}
                        </Badge>
                      </td>
                      <td className="py-3 px-3 text-right font-bold font-mono text-foreground">
                        R$ {exp.valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 px-3 text-center">
                        <StatusBadge status={exp.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {/* 2. CENTROS DE CUSTO */}
      {activeTab === "centro_custos" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Estrutura Analítica
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Centros de Custo do Projeto
                </h3>
              </div>
              <Badge
                variant="outline"
                className="w-fit text-xs border-amber-500/30 text-amber-500 bg-amber-500/10 font-mono"
              >
                {costCenters.length} Centros Ativos
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {costCenters.map((cc) => {
                const pct = Math.round((cc.realizado / cc.orcado) * 100);
                const saldoCC = cc.orcado - cc.realizado;

                return (
                  <div
                    key={cc.id}
                    className="p-4 rounded-2xl border border-border/40 bg-muted/20 space-y-3 hover:border-amber-500/40 transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="font-mono text-[10px] font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
                          {cc.code}
                        </span>
                        <h4 className="font-bold text-sm text-foreground mt-1.5">{cc.name}</h4>
                        <p className="text-[10px] text-muted-foreground">Resp: {cc.responsavel}</p>
                      </div>
                      <span className="font-mono font-bold text-xs text-amber-500">{pct}%</span>
                    </div>

                    <Progress value={pct} className="h-2 bg-muted/40" />

                    <div className="grid grid-cols-3 gap-1 pt-2 border-t border-border/30 text-[10px] font-mono">
                      <div>
                        <span className="text-muted-foreground block">Orçado</span>
                        <span className="font-bold text-foreground">
                          R$ {(cc.orcado / 1000).toFixed(0)}k
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground block">Executado</span>
                        <span className="font-bold text-emerald-500">
                          R$ {(cc.realizado / 1000).toFixed(0)}k
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground block">Saldo</span>
                        <span className="font-bold text-amber-500">
                          R$ {(saldoCC / 1000).toFixed(0)}k
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>
      )}

      {/* 3. FLUXO DE CAIXA */}
      {activeTab === "fluxo_caixa" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Projeção & Execução
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Demonstrativo de Fluxo de Caixa (Entradas x Saídas)
                </h3>
              </div>
              <Badge
                variant="outline"
                className="border-emerald-500/30 text-emerald-500 bg-emerald-500/10 font-mono text-xs"
              >
                Saldo Acumulado Positivo
              </Badge>
            </div>

            <div className="h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={FLUXO_CAIXA_MENSAL}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--border)"
                    vertical={false}
                    opacity={0.5}
                  />
                  <XAxis
                    dataKey="mes"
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
                    width={40}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v: number) => [`R$ ${v}k`, ""]}
                  />
                  <Legend
                    iconType="circle"
                    wrapperStyle={{ fontSize: 11, color: "var(--muted-foreground)" }}
                  />
                  <Bar
                    name="Aportes Cliente (Entradas R$ k)"
                    dataKey="entradas"
                    fill="var(--gold)"
                    radius={[6, 6, 0, 0]}
                  />
                  <Bar
                    name="Pagamentos Obra (Saídas R$ k)"
                    dataKey="saidas"
                    fill="var(--chart-4)"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="overflow-x-auto pt-4 border-t border-border/30">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-border/40 text-muted-foreground uppercase text-[10px]">
                    <th className="py-2 px-3">Mês</th>
                    <th className="py-2 px-3 text-right">Aportes Entradas</th>
                    <th className="py-2 px-3 text-right">Saídas Operacionais</th>
                    <th className="py-2 px-3 text-right">Saldo Líquido</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/20">
                  {FLUXO_CAIXA_MENSAL.map((f, i) => (
                    <tr key={i} className="hover:bg-muted/10">
                      <td className="py-2.5 px-3 font-semibold text-foreground">{f.mes}</td>
                      <td className="py-2.5 px-3 text-right text-emerald-500 font-bold">
                        R$ {f.entradas}.000,00
                      </td>
                      <td className="py-2.5 px-3 text-right text-rose-500">R$ {f.saidas}.000,00</td>
                      <td
                        className={`py-2.5 px-3 text-right font-bold ${f.saldoLiquido >= 0 ? "text-amber-500" : "text-rose-500"}`}
                      >
                        R$ {f.saldoLiquido}.000,00
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {/* 4. PARCELAMENTOS */}
      {activeTab === "parcelamentos" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Gestão de Contratos Financiados
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Plano de Parcelamentos & Contratos
                </h3>
              </div>
              <Button
                size="sm"
                onClick={() => setIsNewExpenseOpen(true)}
                className="h-8 text-xs bg-amber-500 text-slate-950 font-semibold cursor-pointer"
              >
                + Novo Parcelamento
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {installments.map((inst) => {
                const pctPAGO = Math.round((inst.parcelasPagas / inst.numParcelas) * 100);
                return (
                  <div
                    key={inst.id}
                    className="p-4 rounded-2xl border border-border/40 bg-muted/20 space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-bold text-sm text-foreground">{inst.titulo}</h4>
                        <p className="text-[11px] text-muted-foreground">{inst.fornecedor}</p>
                      </div>
                      <Badge variant="outline" className="font-mono text-[10px]">
                        {inst.metodo}
                      </Badge>
                    </div>

                    <div className="p-3 rounded-xl bg-card border border-border/40 space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Progresso</span>
                        <span className="font-bold font-mono text-amber-500">
                          {inst.parcelasPagas} de {inst.numParcelas} parcelas
                        </span>
                      </div>
                      <Progress value={pctPAGO} className="h-1.5" />
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
                      <div>
                        <span className="text-[10px] text-muted-foreground block">
                          Valor Parcela
                        </span>
                        <span className="font-bold text-foreground">
                          R$ {inst.valorParcela.toLocaleString("pt-BR")}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-muted-foreground block">
                          Próx. Vencimento
                        </span>
                        <span className="font-bold text-amber-500">{inst.proximoVencimento}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>
      )}

      {/* 5. LANÇAMENTOS & PAGAMENTOS (PIX / TED / BOLETO / CARTÃO) */}
      {activeTab === "lancamentos" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Lançamentos & Pagamentos
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Extrato Completo do ERP
                </h3>
              </div>

              {/* Filters */}
              <div className="flex items-center gap-2 flex-wrap">
                <div className="relative w-48">
                  <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    placeholder="Buscar faturas..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 h-8 text-xs bg-muted/20 border-border/50 rounded-xl"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-8 text-xs rounded-xl bg-muted/20 border border-border/50 px-2 text-foreground font-medium"
                >
                  <option value="todos">Todos os Status</option>
                  <option value="Pago">Pago</option>
                  <option value="Pendente">Pendente</option>
                  <option value="Agendado">Agendado</option>
                  <option value="Em Atraso">Em Atraso</option>
                </select>

                <select
                  value={methodFilter}
                  onChange={(e) => setMethodFilter(e.target.value)}
                  className="h-8 text-xs rounded-xl bg-muted/20 border border-border/50 px-2 text-foreground font-medium"
                >
                  <option value="todos">Todos Meios</option>
                  <option value="PIX">PIX</option>
                  <option value="TED">TED</option>
                  <option value="Boleto">Boleto</option>
                  <option value="Cartão">Cartão</option>
                </select>
              </div>
            </div>

            {/* Expenses Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border/40 text-muted-foreground uppercase text-[10px] font-bold tracking-wider font-mono">
                    <th className="py-2.5 px-3">Vencimento</th>
                    <th className="py-2.5 px-3">Descrição da Despesa</th>
                    <th className="py-2.5 px-3">Centro de Custo</th>
                    <th className="py-2.5 px-3">Ambiente / Etapa</th>
                    <th className="py-2.5 px-3">Fornecedor</th>
                    <th className="py-2.5 px-3">Método</th>
                    <th className="py-2.5 px-3 text-right">Valor (R$)</th>
                    <th className="py-2.5 px-3 text-center">Status</th>
                    <th className="py-2.5 px-3 text-center">Ação ERP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {filteredExpenses.map((exp) => (
                    <tr key={exp.id} className="hover:bg-muted/20 transition-colors">
                      <td className="py-3 px-3 font-mono text-muted-foreground">
                        {exp.dataVencimento}
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-semibold text-foreground">{exp.descricao}</p>
                        {exp.parcelaInfo && (
                          <span className="text-[10px] font-mono text-amber-500">
                            Parcela {exp.parcelaInfo}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-muted-foreground">{exp.centroCusto}</td>
                      <td className="py-3 px-3 text-[11px] text-muted-foreground">
                        <span>{exp.ambiente}</span>
                        <span className="block text-[9px] text-amber-500/80">{exp.etapa}</span>
                      </td>
                      <td className="py-3 px-3 text-foreground font-medium">{exp.fornecedor}</td>
                      <td className="py-3 px-3">
                        <Badge
                          variant="outline"
                          className="text-[10px] font-mono border-amber-500/30 text-amber-500 bg-amber-500/5"
                        >
                          {exp.metodo}
                        </Badge>
                      </td>
                      <td className="py-3 px-3 text-right font-bold font-mono text-foreground">
                        R$ {exp.valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 px-3 text-center">
                        <StatusBadge status={exp.status} />
                      </td>
                      <td className="py-3 px-3 text-center">
                        {exp.status === "Pago" ? (
                          <span className="text-[10px] text-emerald-500 font-mono font-bold flex items-center justify-center gap-1">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Liquidado
                          </span>
                        ) : (
                          <Button
                            size="sm"
                            onClick={() => setSelectedExpenseForPayment(exp)}
                            className="h-7 px-2.5 text-[10px] bg-amber-500 text-slate-950 hover:bg-amber-600 font-bold rounded-lg cursor-pointer"
                          >
                            Pagar Agora
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {/* 6. CURVA ABC (PARETO 80/15/5) */}
      {activeTab === "curva_abc" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Análise de Impacto Orçamentário (Pareto)
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Curva ABC de Custos
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="border-rose-500/30 text-rose-500 bg-rose-500/10 font-mono text-xs"
                >
                  Classe A (80% Valor)
                </Badge>
                <Badge
                  variant="outline"
                  className="border-amber-500/30 text-amber-500 bg-amber-500/10 font-mono text-xs"
                >
                  Classe B (15% Valor)
                </Badge>
                <Badge
                  variant="outline"
                  className="border-slate-500/30 text-slate-400 bg-slate-500/10 font-mono text-xs"
                >
                  Classe C (5% Valor)
                </Badge>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border/40 text-muted-foreground uppercase text-[10px] font-bold tracking-wider font-mono">
                    <th className="py-2.5 px-3">Classe</th>
                    <th className="py-2.5 px-3">Item / Insumo ERP</th>
                    <th className="py-2.5 px-3">Fornecedor</th>
                    <th className="py-2.5 px-3 text-right">Valor Total (R$)</th>
                    <th className="py-2.5 px-3 text-right">% do Orçamento</th>
                    <th className="py-2.5 px-3 text-right">% Acumulado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {abcCurveItems.map((item, idx) => (
                    <tr key={idx} className="hover:bg-muted/20 transition-colors">
                      <td className="py-3 px-3">
                        <span
                          className={`font-mono font-bold text-xs px-2.5 py-1 rounded-lg ${
                            item.classe === "A"
                              ? "bg-rose-500/20 text-rose-500 border border-rose-500/30"
                              : item.classe === "B"
                                ? "bg-amber-500/20 text-amber-500 border border-amber-500/30"
                                : "bg-slate-500/20 text-slate-400 border border-slate-500/30"
                          }`}
                        >
                          Classe {item.classe}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-semibold text-foreground">{item.descricao}</td>
                      <td className="py-3 px-3 text-muted-foreground">{item.fornecedor}</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-foreground">
                        R$ {item.valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-amber-500 font-bold">
                        {item.pctTotal.toFixed(1)}%
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-muted-foreground">
                        {item.pctAcum.toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {/* 7. CURVA S FINANCEIRA */}
      {activeTab === "curva_s" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="border-b border-border/40 pb-3">
              <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                Engenharia de Custos
              </p>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Curva S Financeira do Empreendimento
              </h3>
            </div>

            <div className="h-80 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={CURVA_S_FINANCEIRA}>
                  <defs>
                    <linearGradient id="gGoldS" x1="0" y1="0" x2="0" y2="1">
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
                    dataKey="mes"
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
                    width={40}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v: number) => [`R$ ${v}k`, ""]}
                  />
                  <Legend
                    iconType="circle"
                    wrapperStyle={{ fontSize: 11, color: "var(--muted-foreground)" }}
                  />
                  <Area
                    type="monotone"
                    name="Orçamento Planejado (PV - R$ k)"
                    dataKey="previstoAcum"
                    stroke="var(--muted-foreground)"
                    strokeDasharray="4 4"
                    fill="transparent"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    name="Custo Real Executado (AC - R$ k)"
                    dataKey="executadoAcum"
                    stroke="var(--gold)"
                    fill="url(#gGoldS)"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>
      )}

      {/* 8. POR AMBIENTE & ETAPA */}
      {activeTab === "ambientes_etapas" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GlassCard className="space-y-4">
            <div className="border-b border-border/40 pb-3">
              <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                Alocação Física
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Custos por Ambiente (Cômodo)
              </h3>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={CUSTOS_POR_AMBIENTE} layout="vertical">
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
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    width={110}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v: number) => [`R$ ${v.toLocaleString("pt-BR")}`, ""]}
                  />
                  <Bar
                    name="Executado (R$)"
                    dataKey="executado"
                    fill="var(--gold)"
                    radius={[0, 6, 6, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard className="space-y-4">
            <div className="border-b border-border/40 pb-3">
              <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                Disciplinas
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Custos por Etapa da Obra
              </h3>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={CUSTOS_POR_ETAPA} layout="vertical">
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
                    dataKey="etapa"
                    stroke="var(--muted-foreground)"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    width={110}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v: number) => [`R$ ${v.toLocaleString("pt-BR")}`, ""]}
                  />
                  <Bar
                    name="Executado (R$)"
                    dataKey="executado"
                    fill="var(--chart-2)"
                    radius={[0, 6, 6, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>
      )}

      {/* 9. PREVISÃO 30/60/90 DIAS */}
      {activeTab === "previsao" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="border-b border-border/40 pb-3">
              <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                Previsão Financeira & Forecast
              </p>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Compromissos para 30, 60 e 90 Dias
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl border border-amber-500/30 bg-amber-500/5 space-y-2">
                <span className="text-xs font-bold text-amber-500 uppercase tracking-wider">
                  Próximos 30 Dias
                </span>
                <h4 className="font-display text-2xl font-bold text-foreground">R$ 118.400,00</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Marcenaria cozinha (R$ 42,8k) + Tintas Suvinil (R$ 15,6k) + Iluminação LED (R$
                  12,4k).
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-border/40 bg-muted/20 space-y-2">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  De 31 a 60 Dias
                </span>
                <h4 className="font-display text-2xl font-bold text-foreground">R$ 185.000,00</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Parcelas esquadrias Alumini + 2ª parcela Portobello + Paisagismo preliminar.
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-border/40 bg-muted/20 space-y-2">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  De 61 a 90 Dias
                </span>
                <h4 className="font-display text-2xl font-bold text-foreground">R$ 92.000,00</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Limpeza pós-obra + Retoques finais + Vistoria e entrega de chaves.
                </p>
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* 10. RELATÓRIOS AUTOMÁTICOS */}
      {activeTab === "relatorios" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Central de Emissão de Relatórios ERP
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Relatórios Financeiros Automáticos
                </h3>
              </div>
              <Button
                size="sm"
                onClick={handleGeneratePdfReport}
                className="h-8 text-xs bg-amber-500 text-slate-950 font-semibold cursor-pointer gap-1.5"
              >
                <Download className="h-3.5 w-3.5" /> Gerar Agora
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl border border-border/40 bg-muted/20 space-y-3">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-amber-500" />
                  <h4 className="font-bold text-sm text-foreground">
                    Relatório Gerencial de Curva ABC & Curva S
                  </h4>
                </div>
                <p className="text-xs text-muted-foreground">
                  Documento analítico com Curva S acumulada, curva de Pareto das maiores despesas e
                  balanço por centro de custo.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleGeneratePdfReport}
                  className="w-full h-8 text-xs rounded-xl border-border/50 cursor-pointer"
                >
                  Exportar PDF Completo
                </Button>
              </div>

              <div className="p-4 rounded-2xl border border-border/40 bg-muted/20 space-y-3">
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="h-5 w-5 text-emerald-500" />
                  <h4 className="font-bold text-sm text-foreground">
                    Planilha de Extrato de Pagamentos & Boletos
                  </h4>
                </div>
                <p className="text-xs text-muted-foreground">
                  Exportação detalhada em formato CSV/Excel com todos os comprovantes, chaves PIX e
                  códigos de barras.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleGeneratePdfReport}
                  className="w-full h-8 text-xs rounded-xl border-border/50 cursor-pointer"
                >
                  Exportar Planilha Excel
                </Button>
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* PAYMENT MODAL (PIX / TED / BOLETO / CARTÃO) */}
      {selectedExpenseForPayment && (
        <Dialog
          open={!!selectedExpenseForPayment}
          onOpenChange={() => setSelectedExpenseForPayment(null)}
        >
          <DialogContent className="border-border/80 bg-background/95 backdrop-blur-2xl max-w-lg rounded-2xl p-6 shadow-2xl">
            <DialogHeader className="border-b border-border/40 pb-3 space-y-1">
              <div className="flex items-center justify-between">
                <Badge
                  variant="outline"
                  className="border-amber-500/40 text-amber-500 bg-amber-500/10 text-[10px]"
                >
                  Pagamento ERP
                </Badge>
                <span className="font-mono text-xs font-bold text-foreground">
                  {selectedExpenseForPayment.dataVencimento}
                </span>
              </div>
              <DialogTitle className="font-display text-xl font-bold">
                {selectedExpenseForPayment.descricao}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                Fornecedor:{" "}
                <strong className="text-foreground">{selectedExpenseForPayment.fornecedor}</strong>
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-2xl bg-muted/20 border border-border/40 text-center space-y-1">
                <span className="text-xs text-muted-foreground">Valor a Liquidar</span>
                <h2 className="font-display text-3xl font-bold text-amber-500 font-mono">
                  R${" "}
                  {selectedExpenseForPayment.valor.toLocaleString("pt-BR", {
                    minimumFractionDigits: 2,
                  })}
                </h2>
              </div>

              {/* Method Details */}
              {selectedExpenseForPayment.metodo === "PIX" && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs space-y-2">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-500">
                    <QrCode className="h-4 w-4" /> Pagamento Instantâneo via PIX
                  </div>
                  <p className="text-muted-foreground font-mono text-[11px]">
                    Chave PIX: {selectedExpenseForPayment.chavePix || "financeiro@obralux.com.br"}
                  </p>
                </div>
              )}

              {selectedExpenseForPayment.metodo === "Boleto" && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-2">
                  <div className="flex items-center gap-1.5 font-bold text-amber-500">
                    <Receipt className="h-4 w-4" /> Código de Barras do Boleto
                  </div>
                  <p className="text-muted-foreground font-mono text-[10px] break-all bg-card p-2 rounded-lg border">
                    {selectedExpenseForPayment.codigoBarras ||
                      "34191.79001 01043.510047 91020.150008 8 98010000428000"}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-border/30">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedExpenseForPayment(null)}
                  className="h-9 text-xs rounded-xl cursor-pointer"
                >
                  Cancelar
                </Button>
                <Button
                  size="sm"
                  onClick={() =>
                    handleConfirmPayment(
                      selectedExpenseForPayment.id,
                      selectedExpenseForPayment.metodo,
                    )
                  }
                  className="h-9 text-xs bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl cursor-pointer gap-1.5"
                >
                  <CheckCircle2 className="h-4 w-4" /> Confirmar Pagamento Liquidado
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* NEW EXPENSE / PARCELAMENTO MODAL */}
      <Dialog open={isNewExpenseOpen} onOpenChange={setIsNewExpenseOpen}>
        <DialogContent className="border-border/80 bg-background/95 backdrop-blur-2xl max-w-md rounded-2xl p-6 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold">
              Novo Lançamento ERP
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Cadastre despesas à vista ou contratos parcelados vinculados ao centro de custo.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateExpense} className="space-y-3 pt-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Descrição do Item *</label>
              <Input
                placeholder="Ex: Porcelanato Polido 90x90 Living"
                value={newForm.descricao}
                onChange={(e) => setNewForm({ ...newForm, descricao: e.target.value })}
                required
                className="h-9 text-xs bg-muted/10 border-border/50 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Valor Total (R$) *</label>
                <Input
                  type="number"
                  placeholder="Ex: 15400"
                  value={newForm.valor}
                  onChange={(e) => setNewForm({ ...newForm, valor: e.target.value })}
                  required
                  className="h-9 text-xs bg-muted/10 border-border/50 rounded-xl"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Nº de Parcelas</label>
                <select
                  value={newForm.numParcelas}
                  onChange={(e) => setNewForm({ ...newForm, numParcelas: Number(e.target.value) })}
                  className="w-full h-9 text-xs rounded-xl bg-muted/20 border border-border/50 px-2 text-foreground font-medium"
                >
                  <option value={1}>À vista (1x)</option>
                  <option value={2}>2x Sem Juros</option>
                  <option value={3}>3x Sem Juros</option>
                  <option value={4}>4x Sem Juros</option>
                  <option value={6}>6x Sem Juros</option>
                  <option value={12}>12x Contrato</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Centro de Custo</label>
                <select
                  value={newForm.centroCusto}
                  onChange={(e) => setNewForm({ ...newForm, centroCusto: e.target.value })}
                  className="w-full h-9 text-xs rounded-xl bg-muted/20 border border-border/50 px-2 text-foreground font-medium"
                >
                  {costCenters.map((c) => (
                    <option key={c.id} value={`${c.code} ${c.name}`}>
                      {c.code} - {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Método de Pagamento</label>
                <select
                  value={newForm.metodo}
                  onChange={(e) =>
                    setNewForm({ ...newForm, metodo: e.target.value as PaymentMethod })
                  }
                  className="w-full h-9 text-xs rounded-xl bg-muted/20 border border-border/50 px-2 text-foreground font-medium"
                >
                  <option value="PIX">PIX</option>
                  <option value="TED">TED</option>
                  <option value="Boleto">Boleto</option>
                  <option value="Cartão">Cartão</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">
                Fornecedor / Favorecido
              </label>
              <Input
                placeholder="Ex: Portobello S.A."
                value={newForm.fornecedor}
                onChange={(e) => setNewForm({ ...newForm, fornecedor: e.target.value })}
                className="h-9 text-xs bg-muted/10 border-border/50 rounded-xl"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-border/30">
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => setIsNewExpenseOpen(false)}
                className="h-9 text-xs rounded-xl"
              >
                Cancelar
              </Button>
              <Button
                size="sm"
                type="submit"
                className="h-9 text-xs bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl"
              >
                Salvar no ERP
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}

// STATUS BADGE HELPER
function StatusBadge({ status }: { status: PaymentStatus }) {
  if (status === "Pago") {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
        <CheckCircle2 className="h-3 w-3" /> Pago
      </span>
    );
  }
  if (status === "Em Atraso") {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-500 border border-rose-500/30">
        <AlertTriangle className="h-3 w-3" /> Em Atraso
      </span>
    );
  }
  if (status === "Agendado") {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
        <Calendar className="h-3 w-3" /> Agendado
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-500 border border-amber-500/30">
      <Clock className="h-3 w-3" /> Pendente
    </span>
  );
}
