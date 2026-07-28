import { createFileRoute, Link } from "@tanstack/react-router";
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
  Boxes,
  Package,
  PackagePlus,
  PackageMinus,
  ArrowRightLeft,
  ClipboardList,
  QrCode,
  Barcode,
  AlertTriangle,
  Calendar,
  Layers,
  MapPin,
  Camera,
  History,
  ShoppingCart,
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  Plus,
  Printer,
  ChevronRight,
  Sparkles,
  Home,
  Hammer,
  Truck,
  Building2,
  DollarSign,
  TrendingUp,
  FileCheck,
  Tag,
  Clock,
  UserCheck,
  Eye,
  RefreshCw,
} from "lucide-react";

export const Route = createFileRoute("/estoque")({
  head: () => ({
    meta: [
      { title: "Módulo Completo de Estoque & Materiais · Obralux SaaS" },
      {
        name: "description",
        content:
          "Gestão completa de Estoque para obras: Entrada, Saída, Transferências, Inventário Físico, Código QR, Código de Barras, Lotes, Validade, Alertas de Estoque Mínimo, Consumo por Ambiente e Etapa e Integração com Compras.",
      },
      { property: "og:title", content: "Estoque & Suprimentos Obralux ERP" },
      {
        property: "og:description",
        content:
          "Rastreabilidade total de insumos e materiais de acabamento com código QR, lotes, validade e baixa por ambiente e etapa.",
      },
    ],
  }),
  component: EstoqueERP,
});

// TYPES
export type EstoqueTab =
  | "visao_geral"
  | "itens_estoque"
  | "entrada"
  | "saida"
  | "transferencia"
  | "inventario"
  | "consumo_ambiente"
  | "consumo_etapa"
  | "historico_audit";

export interface ItemEstoqueCompleto {
  id: string;
  codigo: string;
  barcode: string;
  qrCode: string;
  nome: string;
  categoria:
    | "Revestimentos"
    | "Insumos Basicos"
    | "Iluminação"
    | "Tintas & Química"
    | "Metais & Louças"
    | "Ferramentas & EPIs";
  quantidade: number;
  unidade: string;
  estoqueMinimo: number;
  localizacao: string; // ex: Almoxarifado A - Prateleira 3
  lote: string;
  validade?: string; // Data ISO
  fotoUrl: string;
  precoUnitario: number;
  fornecedorUltimo: string;
  origemPO?: string;
  ultimaAtualizacao: string;
}

export interface MovimentacaoEstoque {
  id: string;
  tipo: "Entrada" | "Saída" | "Transferência" | "Ajuste Inventário";
  itemId: string;
  itemNome: string;
  quantidade: number;
  unidade: string;
  origem: string;
  destino: string;
  ambienteDestino?: string;
  etapaObra?: string;
  lote: string;
  responsavel: string;
  dataHora: string;
  poCodigo?: string;
  notaFiscal?: string;
  observacao?: string;
}

export interface InventarioAuditoria {
  itemId: string;
  itemNome: string;
  unidade: string;
  quantidadeSistema: number;
  quantidadeFisica: number;
  status: "Conforme" | "Divergente" | "Ajustado";
  responsavelAuditoria: string;
  dataAuditoria: string;
}

// INITIAL MOCK DATA
const INITIAL_ITEMS: ItemEstoqueCompleto[] = [
  {
    id: "est-101",
    codigo: "EST-101",
    barcode: "7891234567811",
    qrCode: "QR-PORTOBELLO-120x120-CALACATTA",
    nome: "Porcelanato Portobello 120x120 Calacatta Polido",
    categoria: "Revestimentos",
    quantidade: 180,
    unidade: "m²",
    estoqueMinimo: 50,
    localizacao: "Almoxarifado Central - Palete 04",
    lote: "LOTE-POR-2026-A1",
    validade: "2030-12-31",
    fotoUrl:
      "https://images.unsplash.com/photo-1615873968403-89e068629265?w=200&auto=format&fit=crop&q=60",
    precoUnitario: 220,
    fornecedorUltimo: "Portobello S.A. Direct",
    origemPO: "PO-2026-780",
    ultimaAtualizacao: "2026-07-24",
  },
  {
    id: "est-102",
    codigo: "EST-102",
    barcode: "7891234567822",
    qrCode: "QR-QUARTZOLIT-AC3-20KG",
    nome: "Argamassa AC-III Especial Dupla Colagem Quartzolit",
    categoria: "Insumos Basicos",
    quantidade: 14, // LOW STOCK ALERT! (Min is 30)
    unidade: "sacos 20kg",
    estoqueMinimo: 30,
    localizacao: "Depósito de Insumos - Setor B",
    lote: "LOTE-QTZ-2026-B88",
    validade: "2026-08-15", // EXPIRING SOON!
    fotoUrl:
      "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=200&auto=format&fit=crop&q=60",
    precoUnitario: 38,
    fornecedorUltimo: "Quartzolit Brasil",
    origemPO: "PO-2026-801",
    ultimaAtualizacao: "2026-07-26",
  },
  {
    id: "est-103",
    codigo: "EST-103",
    barcode: "7891234567833",
    qrCode: "QR-LUMINI-LED-2700K",
    nome: "Fitas de LED 24V Warm 2700K 12W/m Lumini",
    categoria: "Iluminação",
    quantidade: 60,
    unidade: "metros",
    estoqueMinimo: 15,
    localizacao: "Almoxarifado Bloco A - Prateleira 3",
    lote: "LOTE-LUM-2026-99",
    fotoUrl:
      "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=200&auto=format&fit=crop&q=60",
    precoUnitario: 110,
    fornecedorUltimo: "Lumini Iluminação",
    origemPO: "PO-2026-800",
    ultimaAtualizacao: "2026-07-23",
  },
  {
    id: "est-104",
    codigo: "EST-104",
    barcode: "7891234567844",
    qrCode: "QR-SUVINIL-TOQUE-LUZ-36L",
    nome: "Pintura Aveludada Suvinil Toque de Luz (3.6L)",
    categoria: "Tintas & Química",
    quantidade: 8, // LOW STOCK! (Min 10)
    unidade: "galões",
    estoqueMinimo: 10,
    localizacao: "Depósito de Tintas & Revestimentos",
    lote: "LOTE-SUV-2026-C4",
    validade: "2026-08-05", // EXPIRING SOON!
    fotoUrl:
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=200&auto=format&fit=crop&q=60",
    precoUnitario: 320,
    fornecedorUltimo: "Suvinil Tintas Direct",
    origemPO: "PO-2026-798",
    ultimaAtualizacao: "2026-07-18",
  },
  {
    id: "est-105",
    codigo: "EST-105",
    barcode: "7891234567855",
    qrCode: "QR-DECA-MONOCOMANDO-DOURADO",
    nome: "Torneira Monocomando Dourado Escovado Deca",
    categoria: "Metais & Louças",
    quantidade: 6,
    unidade: "unidades",
    estoqueMinimo: 2,
    localizacao: "Cofre de Metais Finos - Armário 01",
    lote: "LOTE-DEC-2026-X1",
    fotoUrl:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=200&auto=format&fit=crop&q=60",
    precoUnitario: 1630,
    fornecedorUltimo: "Deca Oficial Brasil",
    origemPO: "PO-2026-802",
    ultimaAtualizacao: "2026-07-25",
  },
];

const INITIAL_MOVIMENTACOES: MovimentacaoEstoque[] = [
  {
    id: "mov-1",
    tipo: "Entrada",
    itemId: "est-102",
    itemNome: "Argamassa AC-III Especial Dupla Colagem Quartzolit",
    quantidade: 120,
    unidade: "sacos 20kg",
    origem: "Fornecedor Quartzolit Brasil",
    destino: "Depósito de Insumos - Setor B",
    lote: "LOTE-QTZ-2026-B88",
    responsavel: "Almoxarife Carlos Santos",
    dataHora: "2026-07-26 09:30",
    poCodigo: "PO-2026-801",
    notaFiscal: "NF-990182",
    observacao: "Recebimento via PO de compras com conferência física.",
  },
  {
    id: "mov-2",
    tipo: "Saída",
    itemId: "est-101",
    itemNome: "Porcelanato Portobello 120x120 Calacatta Polido",
    quantidade: 40,
    unidade: "m²",
    origem: "Almoxarifado Central - Palete 04",
    destino: "Ambiente: Living / Sala Integrada",
    ambienteDestino: "Living / Sala Integrada",
    etapaObra: "Revestimentos & Porcelanato",
    lote: "LOTE-POR-2026-A1",
    responsavel: "Mestre de Obras Reinaldo",
    dataHora: "2026-07-25 14:15",
    observacao: "Liberado para equipe de assentamento de grande formato.",
  },
  {
    id: "mov-3",
    tipo: "Saída",
    itemId: "est-103",
    itemNome: "Fitas de LED 24V Warm 2700K 12W/m Lumini",
    quantidade: 25,
    unidade: "metros",
    origem: "Almoxarifado Bloco A - Prateleira 3",
    destino: "Ambiente: Suíte Master",
    ambienteDestino: "Suíte Master",
    etapaObra: "Iluminação Finas & Sancas",
    lote: "LOTE-LUM-2026-99",
    responsavel: "Eletricista Marcos Viana",
    dataHora: "2026-07-24 11:00",
    observacao: "Instalação da marcenaria da cabeceira e cortineiro.",
  },
  {
    id: "mov-4",
    tipo: "Transferência",
    itemId: "est-104",
    itemNome: "Pintura Aveludada Suvinil Toque de Luz (3.6L)",
    quantidade: 5,
    unidade: "galões",
    origem: "Depósito de Tintas & Revestimentos",
    destino: "Almoxarifado Bloco A - Prateleira 1",
    lote: "LOTE-SUV-2026-C4",
    responsavel: "Almoxarife Carlos Santos",
    dataHora: "2026-07-22 16:40",
    observacao: "Organização interna de estoque pré-pintura.",
  },
];

const INITIAL_INVENTARIO: InventarioAuditoria[] = [
  {
    itemId: "est-101",
    itemNome: "Porcelanato Portobello 120x120 Calacatta Polido",
    unidade: "m²",
    quantidadeSistema: 180,
    quantidadeFisica: 180,
    status: "Conforme",
    responsavelAuditoria: "Eng. Rodrigo Silva",
    dataAuditoria: "2026-07-27",
  },
  {
    itemId: "est-102",
    itemNome: "Argamassa AC-III Especial Dupla Colagem Quartzolit",
    unidade: "sacos 20kg",
    quantidadeSistema: 14,
    quantidadeFisica: 14,
    status: "Conforme",
    responsavelAuditoria: "Eng. Rodrigo Silva",
    dataAuditoria: "2026-07-27",
  },
  {
    itemId: "est-103",
    itemNome: "Fitas de LED 24V Warm 2700K 12W/m Lumini",
    unidade: "metros",
    quantidadeSistema: 60,
    quantidadeFisica: 58, // Divergente (-2m)
    status: "Divergente",
    responsavelAuditoria: "Eng. Rodrigo Silva",
    dataAuditoria: "2026-07-27",
  },
];

export function EstoqueERP() {
  const [activeTab, setActiveTab] = useState<EstoqueTab>("visao_geral");

  // MAIN STATES
  const [items, setItems] = useState<ItemEstoqueCompleto[]>(INITIAL_ITEMS);
  const [movimentacoes, setMovimentacoes] = useState<MovimentacaoEstoque[]>(INITIAL_MOVIMENTACOES);
  const [inventario, setInventario] = useState<InventarioAuditoria[]>(INITIAL_INVENTARIO);

  // SEARCH & FILTERS
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategoria, setSelectedCategoria] = useState<string>("Todas");
  const [filterAlertOnly, setFilterAlertOnly] = useState<boolean>(false);

  // MODAL STATES
  const [isEntradaOpen, setIsEntradaOpen] = useState(false);
  const [isSaidaOpen, setIsSaidaOpen] = useState(false);
  const [isTransferOpen, setIsTransferOpen] = useState(false);
  const [isNewItemOpen, setIsNewItemOpen] = useState(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [selectedQrItem, setSelectedQrItem] = useState<ItemEstoqueCompleto | null>(null);

  // SCANNER SIMULATION MODAL
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  // FORMS STATE
  const [entradaForm, setEntradaForm] = useState({
    itemId: "est-101",
    quantidade: "",
    origem: "Fornecedor / Compras",
    destino: "Almoxarifado Central",
    lote: `LOTE-2026-${Math.floor(100 + Math.random() * 900)}`,
    validade: "",
    notaFiscal: "",
    poCodigo: "PO-2026-803",
    responsavel: "Carlos Santos (Almoxarife)",
    observacao: "",
  });

  const [saidaForm, setSaidaForm] = useState({
    itemId: "est-101",
    quantidade: "",
    ambienteDestino: "Living / Sala Integrada",
    etapaObra: "Revestimentos & Porcelanato",
    responsavel: "Reinaldo (Mestre de Obras)",
    observacao: "",
  });

  const [transferForm, setTransferForm] = useState({
    itemId: "est-101",
    quantidade: "",
    origem: "Almoxarifado Central",
    destino: "Depósito de Tintas & Revestimentos",
    responsavel: "Carlos Santos (Almoxarife)",
    observacao: "",
  });

  const [newItemForm, setNewItemForm] = useState({
    nome: "",
    categoria: "Insumos Basicos" as ItemEstoqueCompleto["categoria"],
    quantidade: "",
    unidade: "unidade",
    estoqueMinimo: "10",
    localizacao: "Almoxarifado Central",
    lote: `LOTE-${new Date().getFullYear()}-01`,
    validade: "",
    precoUnitario: "",
    fornecedorUltimo: "Distribuidor Oficial",
    fotoUrl:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=200&auto=format&fit=crop&q=60",
  });

  // FILTERED ITEMS
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchSearch =
        item.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.barcode.includes(searchTerm) ||
        item.lote.toLowerCase().includes(searchTerm.toLowerCase());

      const matchCategory = selectedCategoria === "Todas" || item.categoria === selectedCategoria;

      const isLowStock = item.quantidade <= item.estoqueMinimo;
      const isExpiring = item.validade
        ? new Date(item.validade).getTime() - new Date().getTime() <= 30 * 86400000
        : false;

      const matchAlert = !filterAlertOnly || isLowStock || isExpiring;

      return matchSearch && matchCategory && matchAlert;
    });
  }, [items, searchTerm, selectedCategoria, filterAlertOnly]);

  // DERIVED KPIS
  const totalValorEstoque = useMemo(() => {
    return items.reduce((acc, i) => acc + i.quantidade * i.precoUnitario, 0);
  }, [items]);

  const lowStockCount = useMemo(() => {
    return items.filter((i) => i.quantidade <= i.estoqueMinimo).length;
  }, [items]);

  const expiringCount = useMemo(() => {
    const now = new Date().getTime();
    return items.filter((i) => {
      if (!i.validade) return false;
      const exp = new Date(i.validade).getTime();
      return exp - now <= 30 * 86400000; // <= 30 days
    }).length;
  }, [items]);

  const totalMovimentacoes = movimentacoes.length;

  // CONSUMPTION BY ENVIRONMENT (AM BIENTE)
  const consumoPorAmbiente = useMemo(() => {
    const map: Record<string, number> = {};
    movimentacoes
      .filter((m) => m.tipo === "Saída" && m.ambienteDestino)
      .forEach((m) => {
        const item = items.find((i) => i.id === m.itemId);
        const valor = item ? m.quantidade * item.precoUnitario : 0;
        const amb = m.ambienteDestino || "Outros";
        map[amb] = (map[amb] || 0) + valor;
      });
    return Object.entries(map).map(([ambiente, valorTotal]) => ({
      ambiente,
      valorTotal,
    }));
  }, [movimentacoes, items]);

  // CONSUMPTION BY STAGE (ETAPA)
  const consumoPorEtapa = useMemo(() => {
    const map: Record<string, number> = {};
    movimentacoes
      .filter((m) => m.tipo === "Saída" && m.etapaObra)
      .forEach((m) => {
        const item = items.find((i) => i.id === m.itemId);
        const valor = item ? m.quantidade * item.precoUnitario : 0;
        const etapa = m.etapaObra || "Outros";
        map[etapa] = (map[etapa] || 0) + valor;
      });
    return Object.entries(map).map(([etapa, valorTotal]) => ({
      etapa,
      valorTotal,
    }));
  }, [movimentacoes, items]);

  // HANDLERS FOR MOVEMENTS
  const handleEntradaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!entradaForm.quantidade || parseFloat(entradaForm.quantidade) <= 0) {
      toast.error("Informe uma quantidade válida para entrada.");
      return;
    }

    const item = items.find((i) => i.id === entradaForm.itemId);
    if (!item) return;

    const qtd = parseFloat(entradaForm.quantidade);

    // Update stock quantity
    setItems((prev) =>
      prev.map((i) =>
        i.id === item.id
          ? {
              ...i,
              quantidade: i.quantidade + qtd,
              lote: entradaForm.lote || i.lote,
              validade: entradaForm.validade || i.validade,
              origemPO: entradaForm.poCodigo || i.origemPO,
              ultimaAtualizacao: new Date().toISOString().split("T")[0],
            }
          : i,
      ),
    );

    // Register movement log
    const newMov: MovimentacaoEstoque = {
      id: `mov-${Date.now()}`,
      tipo: "Entrada",
      itemId: item.id,
      itemNome: item.nome,
      quantidade: qtd,
      unidade: item.unidade,
      origem: entradaForm.origem,
      destino: entradaForm.destino,
      lote: entradaForm.lote || item.lote,
      responsavel: entradaForm.responsavel,
      dataHora: new Date().toISOString().replace("T", " ").substring(0, 16),
      poCodigo: entradaForm.poCodigo,
      notaFiscal: entradaForm.notaFiscal,
      observacao: entradaForm.observacao,
    };

    setMovimentacoes((prev) => [newMov, ...prev]);
    setIsEntradaOpen(false);

    toast.success(`Entrada de +${qtd} ${item.unidade} de "${item.nome}" confirmada!`, {
      description: `Lote: ${newMov.lote} · Estoque Atualizado: ${
        item.quantidade + qtd
      } ${item.unidade}.`,
    });
  };

  const handleSaidaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const item = items.find((i) => i.id === saidaForm.itemId);
    if (!item) return;

    const qtd = parseFloat(saidaForm.quantidade);
    if (!qtd || qtd <= 0) {
      toast.error("Informe uma quantidade válida de saída.");
      return;
    }

    if (qtd > item.quantidade) {
      toast.error(
        `Quantidade insuficiente em estoque! Disponível: ${item.quantidade} ${item.unidade}.`,
      );
      return;
    }

    // Update stock quantity
    setItems((prev) =>
      prev.map((i) =>
        i.id === item.id
          ? {
              ...i,
              quantidade: i.quantidade - qtd,
              ultimaAtualizacao: new Date().toISOString().split("T")[0],
            }
          : i,
      ),
    );

    // Register movement log
    const newMov: MovimentacaoEstoque = {
      id: `mov-${Date.now()}`,
      tipo: "Saída",
      itemId: item.id,
      itemNome: item.nome,
      quantidade: qtd,
      unidade: item.unidade,
      origem: item.localizacao,
      destino: `Ambiente: ${saidaForm.ambienteDestino}`,
      ambienteDestino: saidaForm.ambienteDestino,
      etapaObra: saidaForm.etapaObra,
      lote: item.lote,
      responsavel: saidaForm.responsavel,
      dataHora: new Date().toISOString().replace("T", " ").substring(0, 16),
      observacao: saidaForm.observacao,
    };

    setMovimentacoes((prev) => [newMov, ...prev]);
    setIsSaidaOpen(false);

    toast.success(
      `Saída de -${qtd} ${item.unidade} confirmada para ${saidaForm.ambienteDestino}!`,
      {
        description: `Etapa: ${saidaForm.etapaObra} · Restante: ${
          item.quantidade - qtd
        } ${item.unidade}.`,
      },
    );
  };

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const item = items.find((i) => i.id === transferForm.itemId);
    if (!item) return;

    const qtd = parseFloat(transferForm.quantidade);
    if (!qtd || qtd <= 0) {
      toast.error("Informe a quantidade para transferência.");
      return;
    }

    if (qtd > item.quantidade) {
      toast.error("Quantidade em estoque é inferior à transferência.");
      return;
    }

    // Register transfer log
    const newMov: MovimentacaoEstoque = {
      id: `mov-${Date.now()}`,
      tipo: "Transferência",
      itemId: item.id,
      itemNome: item.nome,
      quantidade: qtd,
      unidade: item.unidade,
      origem: transferForm.origem,
      destino: transferForm.destino,
      lote: item.lote,
      responsavel: transferForm.responsavel,
      dataHora: new Date().toISOString().replace("T", " ").substring(0, 16),
      observacao: transferForm.observacao,
    };

    setItems((prev) =>
      prev.map((i) =>
        i.id === item.id
          ? {
              ...i,
              localizacao: transferForm.destino,
              ultimaAtualizacao: new Date().toISOString().split("T")[0],
            }
          : i,
      ),
    );

    setMovimentacoes((prev) => [newMov, ...prev]);
    setIsTransferOpen(false);

    toast.success(`Transferência de ${qtd} ${item.unidade} realizada!`, {
      description: `De: ${transferForm.origem} -> Para: ${transferForm.destino}.`,
    });
  };

  const handleCreateNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemForm.nome || !newItemForm.quantidade) {
      toast.error("Preencha o nome do material e a quantidade.");
      return;
    }

    const nextCodeNum = items.length + 106;
    const barcodeGen = `789${Math.floor(1000000000 + Math.random() * 9000000000)}`;

    const newItem: ItemEstoqueCompleto = {
      id: `est-${nextCodeNum}`,
      codigo: `EST-${nextCodeNum}`,
      barcode: barcodeGen,
      qrCode: `QR-OBRALUX-${newItemForm.nome.toUpperCase().replace(/\s+/g, "-")}`,
      nome: newItemForm.nome,
      categoria: newItemForm.categoria,
      quantidade: parseFloat(newItemForm.quantidade),
      unidade: newItemForm.unidade,
      estoqueMinimo: parseFloat(newItemForm.estoqueMinimo) || 5,
      localizacao: newItemForm.localizacao,
      lote: newItemForm.lote,
      validade: newItemForm.validade || undefined,
      fotoUrl: newItemForm.fotoUrl,
      precoUnitario: parseFloat(newItemForm.precoUnitario) || 0,
      fornecedorUltimo: newItemForm.fornecedorUltimo,
      ultimaAtualizacao: new Date().toISOString().split("T")[0],
    };

    setItems((prev) => [newItem, ...prev]);
    setIsNewItemOpen(false);

    toast.success(`Novo Material ${newItem.codigo} cadastrado com sucesso!`, {
      description: `Código QR & Barcode ${newItem.barcode} vinculados.`,
    });
  };

  // AUDIT ADJUSTMENT HANDLER
  const handleAjustarInventario = (itemId: string, qtdFisica: number, qtdSistema: number) => {
    const item = items.find((i) => i.id === itemId);
    if (!item) return;

    const diff = qtdFisica - qtdSistema;

    setItems((prev) =>
      prev.map((i) =>
        i.id === itemId
          ? {
              ...i,
              quantidade: qtdFisica,
              ultimaAtualizacao: new Date().toISOString().split("T")[0],
            }
          : i,
      ),
    );

    setInventario((prev) =>
      prev.map((inv) =>
        inv.itemId === itemId ? { ...inv, quantidadeFisica: qtdFisica, status: "Ajustado" } : inv,
      ),
    );

    const newMov: MovimentacaoEstoque = {
      id: `mov-${Date.now()}`,
      tipo: "Ajuste Inventário",
      itemId: item.id,
      itemNome: item.nome,
      quantidade: Math.abs(diff),
      unidade: item.unidade,
      origem: "Auditoria Física",
      destino: "Acerto de Saldo de Estoque",
      lote: item.lote,
      responsavel: "Eng. Rodrigo Silva",
      dataHora: new Date().toISOString().replace("T", " ").substring(0, 16),
      observacao: `Ajuste de inventário físico: de ${qtdSistema} para ${qtdFisica} ${item.unidade}.`,
    };

    setMovimentacoes((prev) => [newMov, ...prev]);

    toast.success(`Saldo do item "${item.nome}" ajustado para ${qtdFisica} ${item.unidade}!`);
  };

  return (
    <PageShell
      title="Gestão de Estoque & Suprimentos da Obra"
      subtitle="Controle completo em tempo real: Entradas via PO, Saídas por Ambiente e Etapa, Transferências, Inventário Físico, Código QR, Código de Barras, Lotes, Validade e Alertas Automatizados de Estoque Mínimo."
      actions={
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsScannerOpen(true)}
            className="rounded-xl h-9 text-xs gap-1.5 border-border/60 hover:bg-muted/40 cursor-pointer"
          >
            <Barcode className="h-4 w-4 text-amber-500" /> Leitor Código de Barras
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              toast.info("Importando Ordens de Compra (POs) aprovadas do Módulo de Compras...");
              toast.success("3 POs sincronizadas! 120 sacos de AC-III prontos para dar entrada.");
            }}
            className="rounded-xl h-9 text-xs gap-1.5 border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/10 cursor-pointer"
          >
            <ShoppingCart className="h-4 w-4" /> Sincronizar c/ Compras
          </Button>

          <Button
            size="sm"
            onClick={() => setIsNewItemOpen(true)}
            className="rounded-xl h-9 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm gap-1.5 cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Cadastrar Novo Material
          </Button>
        </div>
      }
    >
      {/* TABS NAVIGATION BAR */}
      <GlassCard className="p-2 space-y-2">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: "visao_geral", label: "Visão Geral & Alertas", icon: Layers },
            {
              id: "itens_estoque",
              label: "Itens de Estoque",
              icon: Boxes,
              count: items.length,
            },
            {
              id: "entrada",
              label: "+ Entrada (Recebimento)",
              icon: PackagePlus,
              color: "text-emerald-500",
            },
            {
              id: "saida",
              label: "- Saída (Consumo Obra)",
              icon: PackageMinus,
              color: "text-rose-500",
            },
            { id: "transferencia", label: "Transferências", icon: ArrowRightLeft },
            {
              id: "inventario",
              label: "Inventário Físico",
              icon: ClipboardList,
              badge: "Auditoria",
            },
            { id: "consumo_ambiente", label: "Consumo p/ Ambiente", icon: Home },
            { id: "consumo_etapa", label: "Consumo p/ Etapa", icon: Hammer },
            {
              id: "historico_audit",
              label: "Histórico Auditável",
              icon: History,
              count: movimentacoes.length,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as EstoqueTab)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${tab.color ?? ""}`} />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? "bg-slate-950/20 text-slate-950"
                        : "bg-muted/60 text-muted-foreground"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
                {tab.badge && (
                  <span className="text-[9px] font-mono uppercase bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 px-1 rounded">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </GlassCard>

      {/* GLOBAL KPIS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Valor Total em Estoque"
          value={`R$ ${(totalValorEstoque / 1000).toFixed(1)}k`}
          sub={`${items.length} famílias de materiais em canteiro`}
          icon={DollarSign}
          tone="emerald"
        />
        <KpiCard
          label="Alertas de Estoque Mínimo"
          value={`${lowStockCount} itens críticos`}
          sub="Abaixo do limite de reposição para obra"
          icon={AlertTriangle}
          tone={lowStockCount > 0 ? "rose" : "emerald"}
        />
        <KpiCard
          label="Produtos Próximos do Vencimento"
          value={`${expiringCount} itens`}
          sub="Validade em menos de 30 dias (tintas/química)"
          icon={Calendar}
          tone={expiringCount > 0 ? "amber" : "gold"}
        />
        <KpiCard
          label="Movimentações Registradas"
          value={`${totalMovimentacoes} logs`}
          delta="100% Rastreável"
          isPositive={true}
          sub="Entradas, Saídas, Transferências e Lotes"
          icon={History}
          tone="gold"
        />
      </div>

      {/* TAB 1: VISÃO GERAL & ALERTAS */}
      {activeTab === "visao_geral" && (
        <div className="space-y-6">
          {/* CRITICAL ALERTS BANNERS */}
          {(lowStockCount > 0 || expiringCount > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {lowStockCount > 0 && (
                <div className="p-4 rounded-2xl border-2 border-rose-500/50 bg-rose-500/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-rose-500 flex items-center gap-1.5">
                      <AlertTriangle className="h-4 w-4" /> Atencao: Estoque Crítico
                    </span>
                    <Badge
                      variant="outline"
                      className="border-rose-500/30 text-rose-500 font-mono text-[10px]"
                    >
                      {lowStockCount} Materiais
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Materiais que atingiram o limite mínimo e precisam de emissão de Ordem de Compra
                    urgente:
                  </p>
                  <div className="space-y-2">
                    {items
                      .filter((i) => i.quantidade <= i.estoqueMinimo)
                      .map((i) => (
                        <div
                          key={i.id}
                          className="flex items-center justify-between p-2 rounded-xl bg-background/50 border border-rose-500/20 text-xs font-mono"
                        >
                          <div>
                            <strong className="text-foreground">{i.nome}</strong>
                            <p className="text-[10px] text-muted-foreground">
                              Atual:{" "}
                              <span className="text-rose-400 font-bold">
                                {i.quantidade} {i.unidade}
                              </span>{" "}
                              (Mín: {i.estoqueMinimo})
                            </p>
                          </div>
                          <Link
                            to="/compras"
                            from="/"
                            className="text-[10px] bg-rose-500 text-slate-950 px-2 py-1 rounded-lg font-bold hover:bg-rose-600 transition-colors"
                          >
                            Pedir em Compras &rarr;
                          </Link>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {expiringCount > 0 && (
                <div className="p-4 rounded-2xl border-2 border-amber-500/50 bg-amber-500/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                      <Clock className="h-4 w-4" /> Alerta de Validade
                    </span>
                    <Badge
                      variant="outline"
                      className="border-amber-500/30 text-amber-500 font-mono text-[10px]"
                    >
                      {expiringCount} Materiais
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Insumos e produtos químicos com validade de lote expirando nos próximos 30 dias:
                  </p>
                  <div className="space-y-2">
                    {items
                      .filter((i) => {
                        if (!i.validade) return false;
                        return (
                          new Date(i.validade).getTime() - new Date().getTime() <= 30 * 86400000
                        );
                      })
                      .map((i) => (
                        <div
                          key={i.id}
                          className="flex items-center justify-between p-2 rounded-xl bg-background/50 border border-amber-500/20 text-xs font-mono"
                        >
                          <div>
                            <strong className="text-foreground">{i.nome}</strong>
                            <p className="text-[10px] text-amber-400">
                              Lote: {i.lote} · Vence em: {i.validade}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            onClick={() => {
                              setSaidaForm((prev) => ({ ...prev, itemId: i.id }));
                              setIsSaidaOpen(true);
                            }}
                            className="h-6 text-[10px] bg-amber-500 text-slate-950 font-bold hover:bg-amber-600 rounded-lg"
                          >
                            Priorizar Saída
                          </Button>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* QUICK ACTION BANNER FOR INBOUND / OUTBOUND / AUDIT */}
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Operações Rápidas
                </p>
                <h3 className="font-display text-xl font-bold text-foreground">
                  Lançamento de Suprimentos no Canteiro
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                onClick={() => setIsEntradaOpen(true)}
                className="p-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-left transition-all cursor-pointer group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 group-hover:scale-110 transition-transform">
                    <PackagePlus className="h-5 w-5" />
                  </div>
                  <ChevronRight className="h-4 w-4 text-emerald-500" />
                </div>
                <h4 className="font-bold text-sm text-foreground">+ Registrar Entrada</h4>
                <p className="text-xs text-muted-foreground">
                  Receber materiais entregues via Ordem de Compra ou Nota Fiscal.
                </p>
              </button>

              <button
                onClick={() => setIsSaidaOpen(true)}
                className="p-4 rounded-2xl border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-left transition-all cursor-pointer group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400 group-hover:scale-110 transition-transform">
                    <PackageMinus className="h-5 w-5" />
                  </div>
                  <ChevronRight className="h-4 w-4 text-rose-500" />
                </div>
                <h4 className="font-bold text-sm text-foreground">- Dar Baixa / Consumo</h4>
                <p className="text-xs text-muted-foreground">
                  Vincular consumo ao Ambiente (ex: Living) e Etapa de Obra.
                </p>
              </button>

              <button
                onClick={() => setIsTransferOpen(true)}
                className="p-4 rounded-2xl border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-left transition-all cursor-pointer group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 group-hover:scale-110 transition-transform">
                    <ArrowRightLeft className="h-5 w-5" />
                  </div>
                  <ChevronRight className="h-4 w-4 text-amber-500" />
                </div>
                <h4 className="font-bold text-sm text-foreground">Transferir Localização</h4>
                <p className="text-xs text-muted-foreground">
                  Mover itens entre almoxarifados ou depósitos do canteiro.
                </p>
              </button>
            </div>
          </GlassCard>

          {/* RECENT MOVEMENTS FEED */}
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Atividade em Tempo Real
                </p>
                <h3 className="font-display text-xl font-bold text-foreground">
                  Últimas Movimentações no Estoque
                </h3>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setActiveTab("historico_audit")}
                className="h-8 text-xs font-semibold rounded-xl cursor-pointer"
              >
                Ver Histórico Completo
              </Button>
            </div>

            <div className="space-y-2">
              {movimentacoes.slice(0, 5).map((mov) => (
                <div
                  key={mov.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl bg-muted/20 border border-border/30 text-xs gap-2"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`p-2 rounded-lg text-xs font-bold ${
                        mov.tipo === "Entrada"
                          ? "bg-emerald-500/20 text-emerald-500"
                          : mov.tipo === "Saída"
                            ? "bg-rose-500/20 text-rose-500"
                            : "bg-amber-500/20 text-amber-500"
                      }`}
                    >
                      {mov.tipo}
                    </span>
                    <div>
                      <h5 className="font-bold text-foreground">{mov.itemNome}</h5>
                      <p className="text-[10px] text-muted-foreground font-mono">
                        Qtd:{" "}
                        <strong className="text-foreground">
                          {mov.quantidade} {mov.unidade}
                        </strong>{" "}
                        · Lote: {mov.lote} · Por: {mov.responsavel}
                      </p>
                    </div>
                  </div>

                  <div className="text-right text-[11px] font-mono text-muted-foreground">
                    <p className="text-foreground font-semibold">{mov.destino}</p>
                    <p className="text-[10px]">{mov.dataHora}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 2: ITENS DE ESTOQUE (TABLE WITH SEARCH, CATEGORIES, QR/BARCODE) */}
      {activeTab === "itens_estoque" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            {/* Search & Filters Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-border/40 pb-4">
              <div className="flex items-center gap-2 flex-1 max-w-md">
                <Search className="h-4 w-4 text-muted-foreground shrink-0" />
                <Input
                  placeholder="Buscar por nome, código, EAN barcode, lote..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-9 text-xs rounded-xl bg-muted/20 border-border/50"
                />
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <select
                  value={selectedCategoria}
                  onChange={(e) => setSelectedCategoria(e.target.value)}
                  className="h-9 text-xs rounded-xl bg-muted/20 border border-border/50 px-3 text-foreground font-medium"
                >
                  <option value="Todas">Todas as Categorias</option>
                  <option value="Revestimentos">Revestimentos</option>
                  <option value="Insumos Basicos">Insumos Basicos</option>
                  <option value="Iluminação">Iluminação</option>
                  <option value="Tintas & Química">Tintas & Química</option>
                  <option value="Metais & Louças">Metais & Louças</option>
                  <option value="Ferramentas & EPIs">Ferramentas & EPIs</option>
                </select>

                <Button
                  variant={filterAlertOnly ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterAlertOnly(!filterAlertOnly)}
                  className={`h-9 text-xs rounded-xl gap-1.5 cursor-pointer ${
                    filterAlertOnly ? "bg-rose-500 hover:bg-rose-600 text-slate-950 font-bold" : ""
                  }`}
                >
                  <AlertTriangle className="h-3.5 w-3.5" /> Apenas Alertas
                </Button>
              </div>
            </div>

            {/* INVENTORY ITEMS TABLE */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border/40 text-muted-foreground uppercase text-[10px] font-bold tracking-wider font-mono bg-muted/30">
                    <th className="py-3 px-3">Foto / Material</th>
                    <th className="py-3 px-3">Código & Barcode</th>
                    <th className="py-3 px-3">Categoria</th>
                    <th className="py-3 px-3">Localização</th>
                    <th className="py-3 px-3 font-mono">Qtd Saldo</th>
                    <th className="py-3 px-3 font-mono">Lote & Validade</th>
                    <th className="py-3 px-3 text-right">Valor Unitário</th>
                    <th className="py-3 px-3 text-right">Valor Total</th>
                    <th className="py-3 px-3 text-center">Etiqueta QR</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {filteredItems.map((item) => {
                    const isLow = item.quantidade <= item.estoqueMinimo;
                    const totalValorItem = item.quantidade * item.precoUnitario;

                    return (
                      <tr
                        key={item.id}
                        className={`hover:bg-muted/20 transition-colors ${
                          isLow ? "bg-rose-500/5" : ""
                        }`}
                      >
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={item.fotoUrl}
                              alt={item.nome}
                              className="h-10 w-10 rounded-xl object-cover border border-border/50 shrink-0"
                            />
                            <div>
                              <p className="font-bold text-foreground">{item.nome}</p>
                              <p className="text-[10px] text-muted-foreground font-mono">
                                Ult. PO: {item.origemPO || "Manual"} · {item.fornecedorUltimo}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="py-3 px-3 font-mono">
                          <span className="font-bold text-amber-500 block">{item.codigo}</span>
                          <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                            <Barcode className="h-3 w-3" /> {item.barcode}
                          </span>
                        </td>

                        <td className="py-3 px-3 text-muted-foreground font-medium">
                          {item.categoria}
                        </td>

                        <td className="py-3 px-3">
                          <span className="text-[11px] text-foreground font-semibold flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-amber-500 shrink-0" />{" "}
                            {item.localizacao}
                          </span>
                        </td>

                        <td className="py-3 px-3 font-mono">
                          <div className="flex items-center gap-1.5">
                            <strong
                              className={`text-sm font-extrabold ${
                                isLow ? "text-rose-500" : "text-emerald-400"
                              }`}
                            >
                              {item.quantidade} {item.unidade}
                            </strong>
                            {isLow && (
                              <span className="text-[9px] font-bold uppercase bg-rose-500/20 text-rose-500 border border-rose-500/30 px-1 py-0.2 rounded">
                                Mín: {item.estoqueMinimo}
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="py-3 px-3 font-mono text-[11px]">
                          <p className="text-foreground font-semibold">{item.lote}</p>
                          {item.validade ? (
                            <p className="text-[10px] text-amber-400">Vence: {item.validade}</p>
                          ) : (
                            <p className="text-[10px] text-muted-foreground">Sem validade</p>
                          )}
                        </td>

                        <td className="py-3 px-3 text-right font-mono text-muted-foreground">
                          R${" "}
                          {item.precoUnitario.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                        </td>

                        <td className="py-3 px-3 text-right font-mono font-bold text-emerald-400">
                          R$ {totalValorItem.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                        </td>

                        <td className="py-3 px-3 text-center">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedQrItem(item);
                              setIsQrModalOpen(true);
                            }}
                            className="h-7 w-7 p-0 rounded-lg border-border/60 hover:bg-amber-500 hover:text-slate-950 transition-colors cursor-pointer"
                          >
                            <QrCode className="h-3.5 w-3.5" />
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 3: RECEBIMENTO / ENTRADA DE MATERIAIS */}
      {activeTab === "entrada" && (
        <div className="space-y-6">
          <GlassCard className="space-y-5 max-w-3xl mx-auto">
            <div className="border-b border-border/40 pb-3 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-bold text-emerald-500">
                  + Entrada de Suprimentos
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Recebimento de Materiais no Canteiro
                </h3>
              </div>
              <Badge
                variant="outline"
                className="border-emerald-500/30 text-emerald-500 bg-emerald-500/10 font-mono text-[10px]"
              >
                Integração PO + NF
              </Badge>
            </div>

            <form onSubmit={handleEntradaSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-foreground">Selecione o Material</label>
                <select
                  value={entradaForm.itemId}
                  onChange={(e) => setEntradaForm({ ...entradaForm, itemId: e.target.value })}
                  className="w-full h-10 rounded-xl bg-muted/20 border border-border/50 px-3 text-foreground font-bold"
                >
                  {items.map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.codigo} - {i.nome} (Atual: {i.quantidade} {i.unidade})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-foreground">Quantidade Recebida</label>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="Ex: 120"
                    value={entradaForm.quantidade}
                    onChange={(e) => setEntradaForm({ ...entradaForm, quantidade: e.target.value })}
                    className="h-10 rounded-xl bg-muted/20 border-border/50 font-mono font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-foreground">Lote do Fabricante</label>
                  <Input
                    placeholder="Ex: LOTE-QTZ-2026-B88"
                    value={entradaForm.lote}
                    onChange={(e) => setEntradaForm({ ...entradaForm, lote: e.target.value })}
                    className="h-10 rounded-xl bg-muted/20 border-border/50 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-foreground">
                    Vínculo Ordem de Compra (PO)
                  </label>
                  <Input
                    placeholder="Ex: PO-2026-801"
                    value={entradaForm.poCodigo}
                    onChange={(e) => setEntradaForm({ ...entradaForm, poCodigo: e.target.value })}
                    className="h-10 rounded-xl bg-muted/20 border-border/50 font-mono text-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-foreground">
                    Número da Nota Fiscal (NF-e)
                  </label>
                  <Input
                    placeholder="Ex: NF-990182"
                    value={entradaForm.notaFiscal}
                    onChange={(e) => setEntradaForm({ ...entradaForm, notaFiscal: e.target.value })}
                    className="h-10 rounded-xl bg-muted/20 border-border/50 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-foreground">Local de Armazenamento</label>
                  <Input
                    placeholder="Ex: Almoxarifado Central - Prateleira 2"
                    value={entradaForm.destino}
                    onChange={(e) => setEntradaForm({ ...entradaForm, destino: e.target.value })}
                    className="h-10 rounded-xl bg-muted/20 border-border/50"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-foreground">
                    Data de Validade (Se Aplicável)
                  </label>
                  <Input
                    type="date"
                    value={entradaForm.validade}
                    onChange={(e) => setEntradaForm({ ...entradaForm, validade: e.target.value })}
                    className="h-10 rounded-xl bg-muted/20 border-border/50 font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-foreground">
                  Responsável pelo Recebimento
                </label>
                <Input
                  value={entradaForm.responsavel}
                  onChange={(e) => setEntradaForm({ ...entradaForm, responsavel: e.target.value })}
                  className="h-10 rounded-xl bg-muted/20 border-border/50"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-foreground">Observações de Conferência</label>
                <Input
                  placeholder="Material verificado em bom estado com palete lacrado."
                  value={entradaForm.observacao}
                  onChange={(e) => setEntradaForm({ ...entradaForm, observacao: e.target.value })}
                  className="h-10 rounded-xl bg-muted/20 border-border/50"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-11 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl text-sm gap-2 cursor-pointer shadow-md"
              >
                <CheckCircle2 className="h-5 w-5" /> Confirmar Lançamento de Entrada no Estoque
              </Button>
            </form>
          </GlassCard>
        </div>
      )}

      {/* TAB 4: SAÍDA / CONSUMO POR AMBIENTE E ETAPA */}
      {activeTab === "saida" && (
        <div className="space-y-6">
          <GlassCard className="space-y-5 max-w-3xl mx-auto">
            <div className="border-b border-border/40 pb-3 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-bold text-rose-500">
                  - Saída / Baixa por Consumo
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Lançamento de Baixa em Obra
                </h3>
              </div>
              <Badge
                variant="outline"
                className="border-rose-500/30 text-rose-500 bg-rose-500/10 font-mono text-[10px]"
              >
                Ambiente + Etapa
              </Badge>
            </div>

            <form onSubmit={handleSaidaSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-foreground">
                  Selecione o Material para Baixa
                </label>
                <select
                  value={saidaForm.itemId}
                  onChange={(e) => setSaidaForm({ ...saidaForm, itemId: e.target.value })}
                  className="w-full h-10 rounded-xl bg-muted/20 border border-border/50 px-3 text-foreground font-bold"
                >
                  {items.map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.codigo} - {i.nome} (Saldo Disponível: {i.quantidade} {i.unidade})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-foreground">Quantidade Consumida</label>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="Ex: 40"
                    value={saidaForm.quantidade}
                    onChange={(e) => setSaidaForm({ ...saidaForm, quantidade: e.target.value })}
                    className="h-10 rounded-xl bg-muted/20 border-border/50 font-mono font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-foreground">Ambiente de Destino</label>
                  <select
                    value={saidaForm.ambienteDestino}
                    onChange={(e) =>
                      setSaidaForm({ ...saidaForm, ambienteDestino: e.target.value })
                    }
                    className="w-full h-10 rounded-xl bg-muted/20 border border-border/50 px-3 text-foreground font-bold"
                  >
                    <option value="Living / Sala Integrada">Living / Sala Integrada</option>
                    <option value="Suíte Master">Suíte Master</option>
                    <option value="Cozinha Gourmet">Cozinha Gourmet</option>
                    <option value="Banhos Suítes">Banhos Suítes</option>
                    <option value="Fachada & Varanda">Fachada & Varanda</option>
                    <option value="Área de Serviço">Área de Serviço</option>
                    <option value="Garagem / Subsolo">Garagem / Subsolo</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-foreground">
                    Etapa do Cronograma de Obra
                  </label>
                  <select
                    value={saidaForm.etapaObra}
                    onChange={(e) => setSaidaForm({ ...saidaForm, etapaObra: e.target.value })}
                    className="w-full h-10 rounded-xl bg-muted/20 border border-border/50 px-3 text-foreground font-bold"
                  >
                    <option value="Revestimentos & Porcelanato">Revestimentos & Porcelanato</option>
                    <option value="Pintura Fina & Acabamento">Pintura Fina & Acabamento</option>
                    <option value="Iluminação Finas & Sancas">Iluminação Finas & Sancas</option>
                    <option value="Instalações Hidráulicas">Instalações Hidráulicas</option>
                    <option value="Esquadrias & Vidros">Esquadrias & Vidros</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-foreground">
                    Mestre / Encarregado Solicitante
                  </label>
                  <Input
                    value={saidaForm.responsavel}
                    onChange={(e) => setSaidaForm({ ...saidaForm, responsavel: e.target.value })}
                    className="h-10 rounded-xl bg-muted/20 border-border/50"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-foreground">Observação do Lançamento</label>
                <Input
                  placeholder="Material liberado para equipe de acabamento."
                  value={saidaForm.observacao}
                  onChange={(e) => setSaidaForm({ ...saidaForm, observacao: e.target.value })}
                  className="h-10 rounded-xl bg-muted/20 border-border/50"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-11 bg-rose-500 hover:bg-rose-600 text-slate-950 font-bold rounded-xl text-sm gap-2 cursor-pointer shadow-md"
              >
                <CheckCircle2 className="h-5 w-5" /> Dar Baixa do Saldo em Estoque
              </Button>
            </form>
          </GlassCard>
        </div>
      )}

      {/* TAB 5: TRANSFERÊNCIA DE LOCALIZAÇÃO */}
      {activeTab === "transferencia" && (
        <div className="space-y-6">
          <GlassCard className="space-y-5 max-w-3xl mx-auto">
            <div className="border-b border-border/40 pb-3 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-bold text-amber-500">
                  Movimentação Interna
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Transferência de Material no Canteiro
                </h3>
              </div>
              <Badge
                variant="outline"
                className="border-amber-500/30 text-amber-500 bg-amber-500/10 font-mono text-[10px]"
              >
                Reorganização Interna
              </Badge>
            </div>

            <form onSubmit={handleTransferSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-foreground">Selecione o Material</label>
                <select
                  value={transferForm.itemId}
                  onChange={(e) => setTransferForm({ ...transferForm, itemId: e.target.value })}
                  className="w-full h-10 rounded-xl bg-muted/20 border border-border/50 px-3 text-foreground font-bold"
                >
                  {items.map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.codigo} - {i.nome} (Local: {i.localizacao})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-foreground">Quantidade</label>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="Ex: 10"
                    value={transferForm.quantidade}
                    onChange={(e) =>
                      setTransferForm({ ...transferForm, quantidade: e.target.value })
                    }
                    className="h-10 rounded-xl bg-muted/20 border-border/50 font-mono font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-foreground">Origem</label>
                  <Input
                    value={transferForm.origem}
                    onChange={(e) => setTransferForm({ ...transferForm, origem: e.target.value })}
                    className="h-10 rounded-xl bg-muted/20 border-border/50 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-foreground">Novo Destino / Local</label>
                  <Input
                    value={transferForm.destino}
                    onChange={(e) => setTransferForm({ ...transferForm, destino: e.target.value })}
                    className="h-10 rounded-xl bg-muted/20 border-border/50 font-mono text-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-foreground">
                  Responsável pela Movimentação
                </label>
                <Input
                  value={transferForm.responsavel}
                  onChange={(e) =>
                    setTransferForm({ ...transferForm, responsavel: e.target.value })
                  }
                  className="h-10 rounded-xl bg-muted/20 border-border/50"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-11 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-sm gap-2 cursor-pointer shadow-md"
              >
                <ArrowRightLeft className="h-5 w-5" /> Mover Material para Novo Setor
              </Button>
            </form>
          </GlassCard>
        </div>
      )}

      {/* TAB 6: INVENTÁRIO FÍSICO & AUDITORIA DE SALDOS */}
      {activeTab === "inventario" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Conferência de Canteiro
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Inventário Físico & Ajustes de Saldo
                </h3>
              </div>
              <Badge
                variant="outline"
                className="border-emerald-500/30 text-emerald-500 bg-emerald-500/10 font-mono text-[10px]"
              >
                Conciliação Automática
              </Badge>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border/40 text-muted-foreground uppercase text-[10px] font-bold tracking-wider font-mono bg-muted/30">
                    <th className="py-3 px-3">Material</th>
                    <th className="py-3 px-3 text-right">Qtd no Sistema</th>
                    <th className="py-3 px-3 text-right">Qtd Física Apurada</th>
                    <th className="py-3 px-3 text-center">Status Conciliação</th>
                    <th className="py-3 px-3">Auditor Responsável</th>
                    <th className="py-3 px-3 text-center">Ação ERP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {items.map((item) => {
                    const inv = inventario.find((i) => i.itemId === item.id);
                    const qtdSis = item.quantidade;
                    const qtdFis = inv ? inv.quantidadeFisica : qtdSis;
                    const status =
                      qtdSis === qtdFis
                        ? "Conforme"
                        : inv?.status === "Ajustado"
                          ? "Ajustado"
                          : "Divergente";

                    return (
                      <tr key={item.id} className="hover:bg-muted/20 transition-colors">
                        <td className="py-3 px-3">
                          <p className="font-bold text-foreground">{item.nome}</p>
                          <p className="text-[10px] text-muted-foreground font-mono">
                            {item.codigo} · {item.localizacao}
                          </p>
                        </td>

                        <td className="py-3 px-3 text-right font-mono font-bold text-foreground">
                          {qtdSis} {item.unidade}
                        </td>

                        <td className="py-3 px-3 text-right font-mono">
                          <input
                            type="number"
                            defaultValue={qtdFis}
                            onBlur={(e) => {
                              const newVal = parseFloat(e.target.value);
                              if (!isNaN(newVal) && newVal !== qtdSis) {
                                handleAjustarInventario(item.id, newVal, qtdSis);
                              }
                            }}
                            className="w-20 h-7 text-right rounded-lg bg-muted/40 border border-border/50 px-2 font-bold font-mono text-foreground"
                          />
                        </td>

                        <td className="py-3 px-3 text-center">
                          <span
                            className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-full uppercase ${
                              status === "Conforme"
                                ? "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
                                : status === "Ajustado"
                                  ? "bg-amber-500/15 text-amber-500 border border-amber-500/30"
                                  : "bg-rose-500/15 text-rose-500 border border-rose-500/30"
                            }`}
                          >
                            {status}
                          </span>
                        </td>

                        <td className="py-3 px-3 text-muted-foreground font-mono">
                          Eng. Rodrigo Silva
                        </td>

                        <td className="py-3 px-3 text-center">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleAjustarInventario(item.id, qtdFis, qtdSis)}
                            className="h-7 text-[10px] font-bold rounded-lg cursor-pointer gap-1"
                          >
                            <RefreshCw className="h-3 w-3" /> Conciliar
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 7: CONSUMO POR AMBIENTE */}
      {activeTab === "consumo_ambiente" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="border-b border-border/40 pb-3 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Análise Financeira
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Consumo de Materiais por Ambiente
                </h3>
              </div>
              <Badge
                variant="outline"
                className="border-amber-500/30 text-amber-500 bg-amber-500/10 font-mono text-[10px]"
              >
                Rateio por Cômodo
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {consumoPorAmbiente.map((c, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-border/40 bg-muted/20 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-foreground flex items-center gap-2">
                      <Home className="h-4 w-4 text-amber-500" /> {c.ambiente}
                    </span>
                    <span className="font-mono font-extrabold text-amber-500 text-base">
                      R$ {c.valorTotal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Acabamentos finos, porcelanatos, iluminação e metais aplicados diretamente nesta
                    área.
                  </p>

                  <Progress
                    value={Math.min(100, (c.valorTotal / 10000) * 100)}
                    className="h-2 bg-muted/60"
                  />
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 8: CONSUMO POR ETAPA DA OBRA */}
      {activeTab === "consumo_etapa" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="border-b border-border/40 pb-3 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Rateio por Cronograma
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Consumo de Materiais por Etapa de Obra
                </h3>
              </div>
              <Badge
                variant="outline"
                className="border-emerald-500/30 text-emerald-500 bg-emerald-500/10 font-mono text-[10px]"
              >
                Integração Cronograma
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {consumoPorEtapa.map((c, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-border/40 bg-muted/20 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-foreground flex items-center gap-2">
                      <Hammer className="h-4 w-4 text-emerald-500" /> {c.etapa}
                    </span>
                    <span className="font-mono font-extrabold text-emerald-400 text-base">
                      R$ {c.valorTotal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Materiais alocados e deduzidos na fase de execução da obra.
                  </p>

                  <Progress
                    value={Math.min(100, (c.valorTotal / 12000) * 100)}
                    className="h-2 bg-muted/60"
                  />
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 9: HISTÓRICO DE MOVIMENTAÇÕES AUDITÁVEL */}
      {activeTab === "historico_audit" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Log Completo de Auditoria
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Histórico de Entradas, Saídas e Transferências
                </h3>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  toast.info("Exportando relatório completo de movimentações em PDF...")
                }
                className="h-8 text-xs font-semibold rounded-xl cursor-pointer gap-1.5"
              >
                <Printer className="h-4 w-4 text-amber-500" /> Imprimir Log
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border/40 text-muted-foreground uppercase text-[10px] font-bold tracking-wider font-mono bg-muted/30">
                    <th className="py-3 px-3">Data / Hora</th>
                    <th className="py-3 px-3">Tipo Operação</th>
                    <th className="py-3 px-3">Material</th>
                    <th className="py-3 px-3 text-right">Quantidade</th>
                    <th className="py-3 px-3">Origem & Destino</th>
                    <th className="py-3 px-3 font-mono">Lote & PO</th>
                    <th className="py-3 px-3">Responsável</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {movimentacoes.map((m) => (
                    <tr key={m.id} className="hover:bg-muted/20 transition-colors">
                      <td className="py-3 px-3 font-mono text-[11px] text-muted-foreground">
                        {m.dataHora}
                      </td>

                      <td className="py-3 px-3">
                        <span
                          className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-full uppercase ${
                            m.tipo === "Entrada"
                              ? "bg-emerald-500/20 text-emerald-500"
                              : m.tipo === "Saída"
                                ? "bg-rose-500/20 text-rose-500"
                                : "bg-amber-500/20 text-amber-500"
                          }`}
                        >
                          {m.tipo}
                        </span>
                      </td>

                      <td className="py-3 px-3">
                        <p className="font-bold text-foreground">{m.itemNome}</p>
                        {m.ambienteDestino && (
                          <p className="text-[10px] text-amber-500 font-mono">
                            Ambiente: {m.ambienteDestino} ({m.etapaObra})
                          </p>
                        )}
                      </td>

                      <td className="py-3 px-3 text-right font-mono font-bold text-foreground">
                        {m.quantidade} {m.unidade}
                      </td>

                      <td className="py-3 px-3 text-muted-foreground">
                        <p className="text-foreground font-medium">{m.destino}</p>
                        <p className="text-[10px]">Origem: {m.origem}</p>
                      </td>

                      <td className="py-3 px-3 font-mono text-[11px]">
                        <p className="text-foreground">{m.lote}</p>
                        <p className="text-[10px] text-amber-500">{m.poCodigo || "N/A"}</p>
                      </td>

                      <td className="py-3 px-3 text-muted-foreground font-mono">{m.responsavel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {/* MODAL: ETIQUETA QR CODE & CÓDIGO DE BARRAS */}
      <Dialog open={isQrModalOpen} onOpenChange={setIsQrModalOpen}>
        <DialogContent className="max-w-md bg-background/95 backdrop-blur-xl border-border/80 rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold flex items-center gap-2">
              <QrCode className="h-5 w-5 text-amber-500" /> Etiqueta QR Code & Barcode
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Etiqueta de identificação rápida para colar na caixa/palete do canteiro de obras.
            </DialogDescription>
          </DialogHeader>

          {selectedQrItem && (
            <div className="space-y-4 text-center py-2">
              <div className="p-4 rounded-2xl border-2 border-dashed border-amber-500/40 bg-muted/20 space-y-3 inline-block w-full">
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-500 block">
                  OBRALUX ERP · RASTREABILIDADE
                </span>

                <h4 className="font-bold text-base text-foreground">{selectedQrItem.nome}</h4>

                <p className="text-xs text-muted-foreground font-mono">
                  Código: <strong className="text-foreground">{selectedQrItem.codigo}</strong> ·
                  Lote: {selectedQrItem.lote}
                </p>

                {/* SIMULATED QR CODE VISUAL */}
                <div className="mx-auto h-36 w-36 bg-white p-2 rounded-xl shadow-inner flex items-center justify-center border border-border">
                  <div className="grid grid-cols-6 gap-1 w-full h-full bg-slate-950 p-2 rounded-lg">
                    {Array.from({ length: 36 }).map((_, i) => (
                      <div
                        key={i}
                        className={`${
                          (i * 7) % 3 === 0 || i % 5 === 0 ? "bg-white" : "bg-transparent"
                        } rounded-xs`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1.5 font-mono text-xs font-bold text-foreground">
                  <Barcode className="h-4 w-4 text-amber-500" /> EAN: {selectedQrItem.barcode}
                </div>

                <p className="text-[10px] text-muted-foreground font-mono">
                  Local: {selectedQrItem.localizacao}
                </p>
              </div>

              <Button
                onClick={() => {
                  toast.success(
                    `Etiqueta de "${selectedQrItem.codigo}" enviada para impressora de etiquetas Zebra!`,
                  );
                  setIsQrModalOpen(false);
                }}
                className="w-full h-10 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl gap-2 cursor-pointer"
              >
                <Printer className="h-4 w-4" /> Imprimir Etiqueta de Canteiro
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* MODAL: BARCODE SCANNER SIMULATION */}
      <Dialog open={isScannerOpen} onOpenChange={setIsScannerOpen}>
        <DialogContent className="max-w-md bg-background/95 backdrop-blur-xl border-border/80 rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold flex items-center gap-2">
              <Camera className="h-5 w-5 text-amber-500" /> Leitor de Código de Barras / QR
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Aponte a câmera do dispositivo para o código EAN/QR do produto no canteiro.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 text-center py-2">
            <div className="h-48 rounded-2xl bg-slate-950 relative overflow-hidden border border-amber-500/40 flex items-center justify-center">
              <div
                className="absolute inset-x-0 h-0.5 bg-rose-500 animate-pulse shadow-md shadow-rose-500"
                style={{ top: "50%" }}
              />
              <div className="text-center space-y-1 text-slate-400">
                <Barcode className="h-10 w-10 mx-auto text-amber-500 animate-bounce" />
                <p className="text-xs font-mono">Posicione o código de barras no centro</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">
                Ou selecione um item para simular leitura imediata:
              </p>
              <div className="grid grid-cols-1 gap-1.5 max-h-36 overflow-y-auto pr-1">
                {items.map((i) => (
                  <button
                    key={i.id}
                    onClick={() => {
                      setIsScannerOpen(false);
                      setSelectedQrItem(i);
                      setIsQrModalOpen(true);
                      toast.success(`Código de barras ${i.barcode} lido com sucesso!`);
                    }}
                    className="p-2 rounded-xl bg-muted/20 hover:bg-amber-500/10 border border-border/40 text-left text-xs flex items-center justify-between cursor-pointer"
                  >
                    <span className="font-bold text-foreground truncate">{i.nome}</span>
                    <span className="font-mono text-[10px] text-amber-500">{i.barcode}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* MODAL: CADASTRO DE NOVO MATERIAL */}
      <Dialog open={isNewItemOpen} onOpenChange={setIsNewItemOpen}>
        <DialogContent className="max-w-lg bg-background/95 backdrop-blur-xl border-border/80 rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold flex items-center gap-2">
              <Plus className="h-5 w-5 text-amber-500" /> Cadastrar Novo Material no Estoque
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Cadastre um novo item com geraçao automatica de QR Code e Código de Barras.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateNewItem} className="space-y-3 text-xs pt-2">
            <div className="space-y-1">
              <label className="font-semibold text-foreground">Nome do Material / Descrição</label>
              <Input
                placeholder="Ex: Argamassa AC-III 20kg Quartzolit"
                value={newItemForm.nome}
                onChange={(e) => setNewItemForm({ ...newItemForm, nome: e.target.value })}
                className="h-9 rounded-xl bg-muted/20 border-border/50 font-bold"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-semibold text-foreground">Categoria</label>
                <select
                  value={newItemForm.categoria}
                  onChange={(e) =>
                    setNewItemForm({
                      ...newItemForm,
                      categoria: e.target.value as ItemEstoqueCompleto["categoria"],
                    })
                  }
                  className="w-full h-9 rounded-xl bg-muted/20 border border-border/50 px-3 font-medium"
                >
                  <option value="Revestimentos">Revestimentos</option>
                  <option value="Insumos Basicos">Insumos Basicos</option>
                  <option value="Iluminação">Iluminação</option>
                  <option value="Tintas & Química">Tintas & Química</option>
                  <option value="Metais & Louças">Metais & Louças</option>
                  <option value="Ferramentas & EPIs">Ferramentas & EPIs</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-foreground">Unidade de Medida</label>
                <Input
                  placeholder="Ex: m², sacos 20kg, unidades"
                  value={newItemForm.unidade}
                  onChange={(e) => setNewItemForm({ ...newItemForm, unidade: e.target.value })}
                  className="h-9 rounded-xl bg-muted/20 border-border/50"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="font-semibold text-foreground">Qtd Inicial</label>
                <Input
                  type="number"
                  placeholder="100"
                  value={newItemForm.quantidade}
                  onChange={(e) => setNewItemForm({ ...newItemForm, quantidade: e.target.value })}
                  className="h-9 rounded-xl bg-muted/20 border-border/50 font-mono font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-foreground">Estoque Mínimo</label>
                <Input
                  type="number"
                  placeholder="20"
                  value={newItemForm.estoqueMinimo}
                  onChange={(e) =>
                    setNewItemForm({ ...newItemForm, estoqueMinimo: e.target.value })
                  }
                  className="h-9 rounded-xl bg-muted/20 border-border/50 font-mono text-rose-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-foreground">Preço Unitário (R$)</label>
                <Input
                  type="number"
                  placeholder="150.00"
                  value={newItemForm.precoUnitario}
                  onChange={(e) =>
                    setNewItemForm({ ...newItemForm, precoUnitario: e.target.value })
                  }
                  className="h-9 rounded-xl bg-muted/20 border-border/50 font-mono text-emerald-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-semibold text-foreground">Localização no Canteiro</label>
                <Input
                  placeholder="Almoxarifado Central - Prateleira 1"
                  value={newItemForm.localizacao}
                  onChange={(e) => setNewItemForm({ ...newItemForm, localizacao: e.target.value })}
                  className="h-9 rounded-xl bg-muted/20 border-border/50"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-foreground">Lote do Fabricante</label>
                <Input
                  value={newItemForm.lote}
                  onChange={(e) => setNewItemForm({ ...newItemForm, lote: e.target.value })}
                  className="h-9 rounded-xl bg-muted/20 border-border/50 font-mono"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-10 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs gap-1.5 cursor-pointer mt-2"
            >
              <CheckCircle2 className="h-4 w-4" /> Finalizar Cadastro de Material
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}
