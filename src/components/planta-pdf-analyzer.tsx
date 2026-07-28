import { useState } from "react";
import { GlassCard } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  FileText,
  UploadCloud,
  Sparkles,
  Bot,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  DollarSign,
  Layers,
  Home,
  Check,
  Building2,
  Info,
  ChevronDown,
  ChevronUp,
  FileSpreadsheet,
  Download,
  RotateCcw,
  AlertCircle,
  HelpCircle,
  Eye,
} from "lucide-react";

export interface PlantaItemPrice {
  id: string;
  descricao: string;
  categoria:
    | "Revestimento"
    | "Marcenaria"
    | "Elétrica"
    | "Iluminação"
    | "Louças & Metais"
    | "Pintura"
    | "Gesso"
    | "Mão de Obra"
    | "Geral";
  quantidade: number;
  unidade: "m²" | "unid" | "m" | "kg" | "lote" | "global";
  precoUnitario: number;
  prioridade: "Essencial" | "Recomendado" | "Opcional Luxo";
}

export interface PlantaComodoDetected {
  id: string;
  nome: string;
  pavimento: "terreo" | "superior" | "externa";
  areaM2: number;
  categoria: string;
  itens: PlantaItemPrice[];
}

export interface UploadedPdfPlan {
  id: string;
  fileName: string;
  fileSize: string;
  uploadDate: string;
  pageCount: number;
  status: "processado" | "analisando" | "pendente";
}

const DEFAULT_INITIAL_ROOMS: PlantaComodoDetected[] = [
  {
    id: "comodo-sala",
    nome: "Sala de Estar & Jantar Integrada",
    pavimento: "terreo",
    areaM2: 48,
    categoria: "Social / Convivência",
    itens: [
      {
        id: "item-s1",
        descricao: "Porcelanato 120x120 Calacatta Gold Portobello",
        categoria: "Revestimento",
        quantidade: 52,
        unidade: "m²",
        precoUnitario: 240,
        prioridade: "Essencial",
      },
      {
        id: "item-s2",
        descricao: "Painel Ripado MDF Freijó Natural Cumaru",
        categoria: "Marcenaria",
        quantidade: 18,
        unidade: "m²",
        precoUnitario: 850,
        prioridade: "Recomendado",
      },
      {
        id: "item-s3",
        descricao: "Pontos de Iluminação com Perfil LED 2700K 24W/m",
        categoria: "Iluminação",
        quantidade: 24,
        unidade: "m",
        precoUnitario: 180,
        prioridade: "Recomendado",
      },
      {
        id: "item-s4",
        descricao: "Mão de Obra Especializada para Revestimento e Gesso",
        categoria: "Mão de Obra",
        quantidade: 1,
        unidade: "global",
        precoUnitario: 12500,
        prioridade: "Essencial",
      },
    ],
  },
  {
    id: "comodo-cozinha",
    nome: "Cozinha Gourmet & Ilha Central",
    pavimento: "terreo",
    areaM2: 32,
    categoria: "Serviço / Gourmet",
    itens: [
      {
        id: "item-c1",
        descricao: "Bancada e Ilha em Quartzito Taj Mahal Polido",
        categoria: "Revestimento",
        quantidade: 14,
        unidade: "m²",
        precoUnitario: 1400,
        prioridade: "Essencial",
      },
      {
        id: "item-c2",
        descricao: "Marcenaria Módulo Cozinha Laranja Cobre + Laca",
        categoria: "Marcenaria",
        quantidade: 1,
        unidade: "lote",
        precoUnitario: 42000,
        prioridade: "Essencial",
      },
      {
        id: "item-c3",
        descricao: "Torneira Monocomando Gourmet Docol Inox Escovado",
        categoria: "Louças & Metais",
        quantidade: 2,
        unidade: "unid",
        precoUnitario: 2800,
        prioridade: "Recomendado",
      },
      {
        id: "item-c4",
        descricao: "Coifa de Ilha Tubo Inox 90cm Duto Silencioso",
        categoria: "Elétrica",
        quantidade: 1,
        unidade: "unid",
        precoUnitario: 5800,
        prioridade: "Recomendado",
      },
    ],
  },
  {
    id: "comodo-suite-master",
    nome: "Suíte Master com Closet",
    pavimento: "superior",
    areaM2: 42,
    categoria: "Privativo",
    itens: [
      {
        id: "item-sm1",
        descricao: "Piso Vinílico Amadeirado Tarkett 3mm Clicado",
        categoria: "Revestimento",
        quantidade: 45,
        unidade: "m²",
        precoUnitario: 190,
        prioridade: "Essencial",
      },
      {
        id: "item-sm2",
        descricao: "Closet Integrado MDF Freijó com Portas de Vidro Reflecta",
        categoria: "Marcenaria",
        quantidade: 1,
        unidade: "lote",
        precoUnitario: 38000,
        prioridade: "Opcional Luxo",
      },
      {
        id: "item-sm3",
        descricao: "Kits de Iluminação Dimerizável e Ar Condicionado 18k BTU",
        categoria: "Elétrica",
        quantidade: 1,
        unidade: "global",
        precoUnitario: 9800,
        prioridade: "Essencial",
      },
    ],
  },
];

export function PlantaPdfAnalyzer({
  onSyncWithPlanta,
}: {
  onSyncWithPlanta?: (rooms: PlantaComodoDetected[]) => void;
}) {
  // Uploaded Files State
  const [uploadedFiles, setUploadedFiles] = useState<UploadedPdfPlan[]>([
    {
      id: "pdf-1",
      fileName: "PLANTA_BAIXA_ARQUITETONICA_R04.pdf",
      fileSize: "14.2 MB",
      uploadDate: "28/07/2026 11:30",
      pageCount: 3,
      status: "processado",
    },
  ]);

  // Detected Rooms State
  const [comodos, setComodos] = useState<PlantaComodoDetected[]>(DEFAULT_INITIAL_ROOMS);

  // AI Processing Animation State
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [aiProgress, setAiProgress] = useState(0);
  const [aiStepText, setAiStepText] = useState("");

  // Filter & Search
  const [filterPavimento, setFilterPavimento] = useState<string>("todos");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedRoomId, setExpandedRoomId] = useState<string | null>("comodo-sala");

  // Modal Dialog States for Add/Edit Room & Add/Edit Item
  const [isRoomDialogOpen, setIsRoomDialogOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<PlantaComodoDetected | null>(null);
  const [roomFormName, setRoomFormName] = useState("");
  const [roomFormPavimento, setRoomFormPavimento] = useState<"terreo" | "superior" | "externa">(
    "terreo",
  );
  const [roomFormArea, setRoomFormArea] = useState("30");
  const [roomFormCategoria, setRoomFormCategoria] = useState("Privativo");

  const [isItemDialogOpen, setIsItemDialogOpen] = useState(false);
  const [targetRoomId, setTargetRoomId] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<PlantaItemPrice | null>(null);
  const [itemFormDesc, setItemFormDesc] = useState("");
  const [itemFormCategoria, setItemFormCategoria] =
    useState<PlantaItemPrice["categoria"]>("Revestimento");
  const [itemFormQtd, setItemFormQtd] = useState("10");
  const [itemFormUnidade, setItemFormUnidade] = useState<PlantaItemPrice["unidade"]>("m²");
  const [itemFormPrecoUnit, setItemFormPrecoUnit] = useState("150");
  const [itemFormPrioridade, setItemFormPrioridade] =
    useState<PlantaItemPrice["prioridade"]>("Essencial");

  // Handle PDF File Upload Simulation
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newFilesList: UploadedPdfPlan[] = [];
    Array.from(files).forEach((file, index) => {
      newFilesList.push({
        id: `pdf-up-${Date.now()}-${index}`,
        fileName: file.name,
        fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        uploadDate: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
        pageCount: Math.floor(1 + Math.random() * 4),
        status: "pendente",
      });
    });

    setUploadedFiles((prev) => [...prev, ...newFilesList]);
    toast.success(`${newFilesList.length} arquivo(s) de Planta Baixa carregado(s)!`, {
      description:
        "Clique em 'Analisar Planta Baixa com IA Tijolinho' para identificar os cômodos.",
    });
  };

  // Trigger AI Tijolinho Analysis
  const runTijolinhoAnalysis = () => {
    setIsAiAnalyzing(true);
    setAiProgress(10);
    setAiStepText("Lendo vetores, cotas e escala do PDF da Planta Baixa...");

    setTimeout(() => {
      setAiProgress(35);
      setAiStepText("Identificando alvenaria, cômodos e aberturas de esquadrias...");
    }, 1000);

    setTimeout(() => {
      setAiProgress(65);
      setAiStepText(
        "IA Tijolinho: Mapeando necessidades de acabamentos e marcenaria por cômodo...",
      );
    }, 2200);

    setTimeout(() => {
      setAiProgress(88);
      setAiStepText("Calculando estimativas de precificação e insumos por m²...");
    }, 3400);

    setTimeout(() => {
      setAiProgress(100);
      setIsAiAnalyzing(false);

      // Add additional detected rooms if missing
      setComodos((prev) => {
        const hasGaragem = prev.some((c) => c.nome.toLowerCase().includes("garagem"));
        if (!hasGaragem) {
          return [
            ...prev,
            {
              id: `comodo-garagem-${Date.now()}`,
              nome: "Garagem EV & Depósito Técnico",
              pavimento: "terreo",
              areaM2: 36,
              categoria: "Serviço / Acesso",
              itens: [
                {
                  id: `item-g1-${Date.now()}`,
                  descricao: "Piso Epóxi Industrial Cinza Grafite Alta Resistência",
                  categoria: "Revestimento",
                  quantidade: 36,
                  unidade: "m²",
                  precoUnitario: 160,
                  prioridade: "Essencial",
                },
                {
                  id: `item-g2-${Date.now()}`,
                  descricao: "Carregador Veículo Elétrico Wallbox 22kW Trifásico",
                  categoria: "Elétrica",
                  quantidade: 1,
                  unidade: "unid",
                  precoUnitario: 8900,
                  prioridade: "Recomendado",
                },
              ],
            },
            {
              id: `comodo-varanda-${Date.now()}`,
              nome: "Varanda Gourmet & Deck de Convivência",
              pavimento: "externa",
              areaM2: 28,
              categoria: "Lazer / Externa",
              itens: [
                {
                  id: `item-v1-${Date.now()}`,
                  descricao: "Porcelanato Extrema Aderência Antiderrapante 90x90",
                  categoria: "Revestimento",
                  quantidade: 28,
                  unidade: "m²",
                  precoUnitario: 185,
                  prioridade: "Essencial",
                },
                {
                  id: `item-v2-${Date.now()}`,
                  descricao: "Bancada em Granito São Gabriel Escovado + Churrasqueira",
                  categoria: "Revestimento",
                  quantidade: 1,
                  unidade: "lote",
                  precoUnitario: 12400,
                  prioridade: "Essencial",
                },
              ],
            },
          ];
        }
        return prev;
      });

      // Update files status
      setUploadedFiles((prev) => prev.map((f) => ({ ...f, status: "processado" })));

      toast.success("IA Tijolinho: Planta Baixa Analisada com Sucesso! 🧱✨", {
        description:
          "Todos os cômodos foram identificados e os itens para precificação foram sugeridos.",
      });
    }, 4500);
  };

  // ROOM CRUD: Open Create/Edit Dialog
  const handleOpenRoomDialog = (roomToEdit?: PlantaComodoDetected) => {
    if (roomToEdit) {
      setEditingRoom(roomToEdit);
      setRoomFormName(roomToEdit.nome);
      setRoomFormPavimento(roomToEdit.pavimento);
      setRoomFormArea(roomToEdit.areaM2.toString());
      setRoomFormCategoria(roomToEdit.categoria);
    } else {
      setEditingRoom(null);
      setRoomFormName("");
      setRoomFormPavimento("terreo");
      setRoomFormArea("25");
      setRoomFormCategoria("Social");
    }
    setIsRoomDialogOpen(true);
  };

  const handleSaveRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomFormName.trim()) return;

    const areaNum = parseFloat(roomFormArea) || 0;

    if (editingRoom) {
      // EDIT ROOM
      setComodos((prev) =>
        prev.map((r) =>
          r.id === editingRoom.id
            ? {
                ...r,
                nome: roomFormName.trim(),
                pavimento: roomFormPavimento,
                areaM2: areaNum,
                categoria: roomFormCategoria.trim(),
              }
            : r,
        ),
      );
      toast.success("Cômodo atualizado com sucesso!");
    } else {
      // ADD NEW ROOM
      const newRoom: PlantaComodoDetected = {
        id: `comodo-custom-${Date.now()}`,
        nome: roomFormName.trim(),
        pavimento: roomFormPavimento,
        areaM2: areaNum,
        categoria: roomFormCategoria.trim() || "Geral",
        itens: [
          {
            id: `item-init-${Date.now()}`,
            descricao: `Revestimento e Acabamento Padrão - ${roomFormName}`,
            categoria: "Revestimento",
            quantidade: areaNum,
            unidade: "m²",
            precoUnitario: 200,
            prioridade: "Essencial",
          },
        ],
      };
      setComodos((prev) => [...prev, newRoom]);
      setExpandedRoomId(newRoom.id);
      toast.success(`Cômodo "${newRoom.nome}" adicionado à Planta Baixa!`);
    }

    setIsRoomDialogOpen(false);
  };

  // ROOM CRUD: Delete Room
  const handleDeleteRoom = (roomId: string, roomName: string) => {
    if (confirm(`Deseja realmente remover o cômodo "${roomName}" e todos os seus itens?`)) {
      setComodos((prev) => prev.filter((r) => r.id !== roomId));
      toast.info(`Cômodo "${roomName}" removido.`);
    }
  };

  // ITEM CRUD: Open Create/Edit Item Dialog
  const handleOpenItemDialog = (rId: string, itemToEdit?: PlantaItemPrice) => {
    setTargetRoomId(rId);
    if (itemToEdit) {
      setEditingItem(itemToEdit);
      setItemFormDesc(itemToEdit.descricao);
      setItemFormCategoria(itemToEdit.categoria);
      setItemFormQtd(itemToEdit.quantidade.toString());
      setItemFormUnidade(itemToEdit.unidade);
      setItemFormPrecoUnit(itemToEdit.precoUnitario.toString());
      setItemFormPrioridade(itemToEdit.prioridade);
    } else {
      setEditingItem(null);
      setItemFormDesc("");
      setItemFormCategoria("Revestimento");
      setItemFormQtd("10");
      setItemFormUnidade("m²");
      setItemFormPrecoUnit("150");
      setItemFormPrioridade("Essencial");
    }
    setIsItemDialogOpen(true);
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetRoomId || !itemFormDesc.trim()) return;

    const qtdNum = parseFloat(itemFormQtd) || 1;
    const priceNum = parseFloat(itemFormPrecoUnit) || 0;

    if (editingItem) {
      // EDIT ITEM
      setComodos((prev) =>
        prev.map((room) => {
          if (room.id !== targetRoomId) return room;
          return {
            ...room,
            itens: room.itens.map((it) =>
              it.id === editingItem.id
                ? {
                    ...it,
                    descricao: itemFormDesc.trim(),
                    categoria: itemFormCategoria,
                    quantidade: qtdNum,
                    unidade: itemFormUnidade,
                    precoUnitario: priceNum,
                    prioridade: itemFormPrioridade,
                  }
                : it,
            ),
          };
        }),
      );
      toast.success("Item de precificação atualizado!");
    } else {
      // ADD NEW ITEM
      const newItem: PlantaItemPrice = {
        id: `item-custom-${Date.now()}`,
        descricao: itemFormDesc.trim(),
        categoria: itemFormCategoria,
        quantidade: qtdNum,
        unidade: itemFormUnidade,
        precoUnitario: priceNum,
        prioridade: itemFormPrioridade,
      };

      setComodos((prev) =>
        prev.map((room) => {
          if (room.id !== targetRoomId) return room;
          return {
            ...room,
            itens: [...room.itens, newItem],
          };
        }),
      );
      toast.success("Novo item de precificação adicionado!");
    }

    setIsItemDialogOpen(false);
  };

  // ITEM CRUD: Delete Item
  const handleDeleteItem = (rId: string, itemId: string) => {
    setComodos((prev) =>
      prev.map((room) => {
        if (room.id !== rId) return room;
        return {
          ...room,
          itens: room.itens.filter((it) => it.id !== itemId),
        };
      }),
    );
    toast.info("Item de precificação removido.");
  };

  // Calculations
  const filteredComodos = comodos.filter((c) => {
    const matchPav = filterPavimento === "todos" || c.pavimento === filterPavimento;
    const matchSearch =
      c.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.categoria.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.itens.some((it) => it.descricao.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchPav && matchSearch;
  });

  const totalAreaGeral = comodos.reduce((acc, c) => acc + c.areaM2, 0);

  const totalPrecificacaoGeral = comodos.reduce((acc, c) => {
    const totalRoom = c.itens.reduce((sum, item) => sum + item.quantidade * item.precoUnitario, 0);
    return acc + totalRoom;
  }, 0);

  const totalItensCount = comodos.reduce((acc, c) => acc + c.itens.length, 0);

  return (
    <div className="space-y-6">
      {/* HEADER BANNER */}
      <GlassCard className="relative overflow-hidden border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-background to-background p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="bg-amber-500/20 text-amber-500 border border-amber-500/40 text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1.5"
              >
                <Bot className="h-3.5 w-3.5" />
                Inteligência Artificial Tijolinho
              </Badge>
              <Badge
                variant="outline"
                className="border-emerald-500/40 bg-emerald-500/10 text-emerald-500 text-[11px] px-2 py-0.5"
              >
                Upload & Leitura de PDF
              </Badge>
            </div>

            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-foreground">
              Leitura de Planta Baixa em PDF & Precificação Inteligente
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Faça o upload dos arquivos de arquitetura em PDF ou imagem. O assistente{" "}
              <strong className="text-amber-500">Tijolinho IA</strong> escaneará as cotas,
              identificará cada cômodo e gerará a sugestão completa de itens e custos para
              precificação. Você pode{" "}
              <span className="text-foreground font-semibold">editar, adicionar e remover</span>{" "}
              qualquer item livremente.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-stretch sm:items-center gap-2 shrink-0">
            <Button
              onClick={runTijolinhoAnalysis}
              disabled={isAiAnalyzing}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs px-4 py-2.5 shadow-lg shadow-amber-500/20 gap-2 cursor-pointer transition-all"
            >
              <Sparkles className="h-4 w-4 animate-spin-slow" />
              <span>Analisar Planta com Tijolinho IA</span>
            </Button>

            {onSyncWithPlanta && (
              <Button
                variant="outline"
                onClick={() => onSyncWithPlanta(comodos)}
                className="rounded-xl border-border text-xs gap-1.5 hover:bg-muted cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                <span>Sincronizar no Projeto</span>
              </Button>
            )}
          </div>
        </div>

        {/* AI Processing Bar */}
        {isAiAnalyzing && (
          <div className="mt-5 space-y-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 animate-pulse">
            <div className="flex items-center justify-between text-xs font-semibold text-amber-500">
              <span className="flex items-center gap-2">
                <Bot className="h-4 w-4 animate-bounce" />
                {aiStepText}
              </span>
              <span>{aiProgress}%</span>
            </div>
            <Progress value={aiProgress} className="h-2 rounded-full bg-amber-500/20" />
          </div>
        )}
      </GlassCard>

      {/* SECTION 1: UPLOAD DE PDF DA PLANTA BAIXA */}
      <GlassCard className="p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-border/50 pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-500">
              <UploadCloud className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground">
                1. Upload de Arquivos da Planta Baixa (PDF / DWG / Imagens)
              </h3>
              <p className="text-[11px] text-muted-foreground">
                Envie plantas baixas arquitetônicas para escaneamento automatizado
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="text-[10px] font-mono">
            {uploadedFiles.length} Arquivo(s) Carregado(s)
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Dropzone */}
          <label className="md:col-span-1 flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-amber-500/40 bg-amber-500/5 p-6 text-center hover:bg-amber-500/10 transition-colors cursor-pointer group">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-500 group-hover:scale-110 transition-transform">
              <FileText className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-foreground">
                Clique ou arraste a Planta Baixa em PDF
              </p>
              <p className="text-[10px] text-muted-foreground">
                Suporta PDF, PNG, JPG, DWG (até 50MB)
              </p>
            </div>
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.dwg"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          {/* Uploaded Files List */}
          <div className="md:col-span-2 space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Arquivos de Planta no Projeto
            </p>
            <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
              {uploadedFiles.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center justify-between rounded-xl border border-border/60 bg-muted/20 p-3 text-xs hover:border-amber-500/30 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-500/15 text-rose-500 font-bold text-[10px]">
                      PDF
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <p className="font-semibold text-foreground truncate">{file.fileName}</p>
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                        <span>{file.fileSize}</span>
                        <span>•</span>
                        <span>{file.pageCount} página(s)</span>
                        <span>•</span>
                        <span>Enviado às {file.uploadDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Badge
                      variant="outline"
                      className="bg-emerald-500/10 text-emerald-500 border-emerald-500/30 text-[10px]"
                    >
                      Processado IA
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>

      {/* SECTION 2: PAINEL DE SUMMARY E COMÔDOS IDENTIFICADOS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <GlassCard className="p-4 flex items-center justify-between border-amber-500/20 bg-amber-500/5">
          <div className="space-y-1">
            <p className="text-[11px] font-medium text-muted-foreground">Cômodos Identificados</p>
            <p className="text-2xl font-black text-amber-500">{comodos.length}</p>
            <p className="text-[10px] text-muted-foreground">Mapeamento em 100% da planta</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-500">
            <Home className="h-6 w-6" />
          </div>
        </GlassCard>

        <GlassCard className="p-4 flex items-center justify-between border-blue-500/20 bg-blue-500/5">
          <div className="space-y-1">
            <p className="text-[11px] font-medium text-muted-foreground">Área Útil Mapeada</p>
            <p className="text-2xl font-black text-blue-400">{totalAreaGeral} m²</p>
            <p className="text-[10px] text-muted-foreground">Calculado por escala vetorial</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-400">
            <Layers className="h-6 w-6" />
          </div>
        </GlassCard>

        <GlassCard className="p-4 flex items-center justify-between border-emerald-500/20 bg-emerald-500/5">
          <div className="space-y-1">
            <p className="text-[11px] font-medium text-muted-foreground">
              Precificação Total Sugerida
            </p>
            <p className="text-2xl font-black text-emerald-500">
              {totalPrecificacaoGeral.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </p>
            <p className="text-[10px] text-muted-foreground">
              Total de {totalItensCount} itens de orçamento
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-500">
            <DollarSign className="h-6 w-6" />
          </div>
        </GlassCard>
      </div>

      {/* SECTION 3: LISTA DE CÔMODOS & ITENS DE PRECIFICAÇÃO (EDIT, ADD, DELETE) */}
      <GlassCard className="p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/50 pb-4">
          <div>
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <span>2. Cômodos e Precificação de Itens</span>
              <Badge
                variant="outline"
                className="text-[10px] bg-amber-500/10 text-amber-500 border-amber-500/30"
              >
                Edição · Adição · Remoção
              </Badge>
            </h3>
            <p className="text-xs text-muted-foreground">
              Ajuste as estimativas calculadas pelo Tijolinho IA ou adicione seus próprios itens e
              cômodos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Filter by Pavimento */}
            <div className="flex items-center gap-1 bg-muted/40 p-1 rounded-xl text-xs">
              <button
                onClick={() => setFilterPavimento("todos")}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  filterPavimento === "todos"
                    ? "bg-amber-500 text-slate-950 font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Todos
              </button>
              <button
                onClick={() => setFilterPavimento("terreo")}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  filterPavimento === "terreo"
                    ? "bg-amber-500 text-slate-950 font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Térreo
              </button>
              <button
                onClick={() => setFilterPavimento("superior")}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  filterPavimento === "superior"
                    ? "bg-amber-500 text-slate-950 font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Superior
              </button>
              <button
                onClick={() => setFilterPavimento("externa")}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  filterPavimento === "externa"
                    ? "bg-amber-500 text-slate-950 font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Externa
              </button>
            </div>

            {/* Add Room Button */}
            <Button
              onClick={() => handleOpenRoomDialog()}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl text-xs gap-1.5 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Adicionar Cômodo</span>
            </Button>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Input
            placeholder="Buscar por cômodo, item, fornecedor ou categoria de revestimento..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="rounded-xl bg-muted/30 text-xs border-border/60 pl-3"
          />
        </div>

        {/* ACCORDION / CARDS OF ROOMS & PRICING ITEMS */}
        <div className="space-y-4">
          {filteredComodos.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border/80 p-8 text-center space-y-2">
              <AlertCircle className="h-8 w-8 text-muted-foreground mx-auto" />
              <p className="text-sm font-semibold text-foreground">Nenhum cômodo encontrado</p>
              <p className="text-xs text-muted-foreground">
                Ajuste os filtros de busca ou clique em "Adicionar Cômodo".
              </p>
            </div>
          ) : (
            filteredComodos.map((room) => {
              const isExpanded = expandedRoomId === room.id;
              const roomSubtotal = room.itens.reduce(
                (sum, item) => sum + item.quantidade * item.precoUnitario,
                0,
              );

              return (
                <div
                  key={room.id}
                  className="rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xl overflow-hidden shadow-sm hover:border-amber-500/30 transition-all"
                >
                  {/* ROOM HEADER ROW */}
                  <div className="p-4 bg-muted/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-3 cursor-pointer flex-1 min-w-0"
                      onClick={() => setExpandedRoomId(isExpanded ? null : room.id)}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500 font-bold">
                        <Home className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-foreground truncate">
                            {room.nome}
                          </h4>
                          <Badge
                            variant="secondary"
                            className="text-[10px] uppercase font-mono px-2 py-0 bg-background/80"
                          >
                            {room.pavimento}
                          </Badge>
                          <Badge
                            variant="outline"
                            className="text-[10px] border-amber-500/30 text-amber-500"
                          >
                            {room.areaM2} m²
                          </Badge>
                        </div>
                        <p className="text-[11px] text-muted-foreground">
                          Categoria: {room.categoria} • {room.itens.length} item(ns) de precificação
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                      <div className="text-right">
                        <p className="text-[10px] text-muted-foreground font-medium uppercase">
                          Subtotal do Cômodo
                        </p>
                        <p className="text-sm font-black text-emerald-500">
                          {roomSubtotal.toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                          })}
                        </p>
                      </div>

                      <div className="flex items-center gap-1">
                        {/* Edit Room */}
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleOpenRoomDialog(room)}
                          className="h-8 w-8 text-muted-foreground hover:text-amber-500 rounded-lg cursor-pointer"
                          title="Editar Cômodo"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </Button>

                        {/* Delete Room */}
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteRoom(room.id, room.nome)}
                          className="h-8 w-8 text-muted-foreground hover:text-rose-500 rounded-lg cursor-pointer"
                          title="Remover Cômodo"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>

                        {/* Toggle Collapse */}
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setExpandedRoomId(isExpanded ? null : room.id)}
                          className="h-8 w-8 text-muted-foreground rounded-lg cursor-pointer"
                        >
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* EXPANDED ITEMS LIST FOR PRICING */}
                  {isExpanded && (
                    <div className="p-4 space-y-3 border-t border-border/50 bg-background/50">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-foreground flex items-center gap-1.5">
                          <DollarSign className="h-3.5 w-3.5 text-amber-500" />
                          Detalhamento de Itens & Insumos para Precificação
                        </p>

                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleOpenItemDialog(room.id)}
                          className="rounded-xl border-amber-500/40 text-amber-500 hover:bg-amber-500/10 text-xs font-semibold gap-1.5 h-7 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Adicionar Item Neste Cômodo
                        </Button>
                      </div>

                      {/* Items Table */}
                      <div className="overflow-x-auto rounded-xl border border-border/60">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-muted/40 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                            <tr>
                              <th className="py-2.5 px-3">Item / Descrição</th>
                              <th className="py-2.5 px-3">Categoria</th>
                              <th className="py-2.5 px-3 text-center">Qtd / Unid</th>
                              <th className="py-2.5 px-3 text-right">Preço Unit.</th>
                              <th className="py-2.5 px-3 text-right">Total (R$)</th>
                              <th className="py-2.5 px-3 text-center">Prioridade</th>
                              <th className="py-2.5 px-3 text-right">Ações</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border/40">
                            {room.itens.length === 0 ? (
                              <tr>
                                <td
                                  colSpan={7}
                                  className="py-4 text-center text-muted-foreground text-xs"
                                >
                                  Nenhum item cadastrado. Clique em "Adicionar Item Neste Cômodo".
                                </td>
                              </tr>
                            ) : (
                              room.itens.map((item) => {
                                const itemTotal = item.quantidade * item.precoUnitario;

                                return (
                                  <tr key={item.id} className="hover:bg-muted/20 transition-colors">
                                    <td className="py-2.5 px-3 font-semibold text-foreground">
                                      {item.descricao}
                                    </td>
                                    <td className="py-2.5 px-3 text-muted-foreground">
                                      <Badge
                                        variant="outline"
                                        className="text-[10px] border-border bg-background"
                                      >
                                        {item.categoria}
                                      </Badge>
                                    </td>
                                    <td className="py-2.5 px-3 text-center font-mono font-medium">
                                      {item.quantidade} {item.unidade}
                                    </td>
                                    <td className="py-2.5 px-3 text-right font-mono text-muted-foreground">
                                      {item.precoUnitario.toLocaleString("pt-BR", {
                                        style: "currency",
                                        currency: "BRL",
                                      })}
                                    </td>
                                    <td className="py-2.5 px-3 text-right font-mono font-bold text-emerald-500">
                                      {itemTotal.toLocaleString("pt-BR", {
                                        style: "currency",
                                        currency: "BRL",
                                      })}
                                    </td>
                                    <td className="py-2.5 px-3 text-center">
                                      <Badge
                                        variant="secondary"
                                        className={`text-[10px] ${
                                          item.prioridade === "Essencial"
                                            ? "bg-rose-500/10 text-rose-500 border border-rose-500/20"
                                            : item.prioridade === "Recomendado"
                                              ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                                              : "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                                        }`}
                                      >
                                        {item.prioridade}
                                      </Badge>
                                    </td>
                                    <td className="py-2.5 px-3 text-right">
                                      <div className="flex items-center justify-end gap-1">
                                        {/* Edit Item */}
                                        <Button
                                          variant="ghost"
                                          size="icon"
                                          onClick={() => handleOpenItemDialog(room.id, item)}
                                          className="h-7 w-7 text-muted-foreground hover:text-amber-500 rounded-lg cursor-pointer"
                                          title="Editar Item"
                                        >
                                          <Edit3 className="h-3 w-3" />
                                        </Button>

                                        {/* Delete Item */}
                                        <Button
                                          variant="ghost"
                                          size="icon"
                                          onClick={() => handleDeleteItem(room.id, item.id)}
                                          className="h-7 w-7 text-muted-foreground hover:text-rose-500 rounded-lg cursor-pointer"
                                          title="Remover Item"
                                        >
                                          <Trash2 className="h-3 w-3" />
                                        </Button>
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </GlassCard>

      {/* MODAL DIALOG 1: ADD / EDIT ROOM */}
      <Dialog open={isRoomDialogOpen} onOpenChange={setIsRoomDialogOpen}>
        <DialogContent className="max-w-md rounded-2xl border-border bg-background/95 backdrop-blur-2xl p-6 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2">
              <Home className="h-4 w-4 text-amber-500" />
              <span>{editingRoom ? "Editar Cômodo" : "Adicionar Novo Cômodo"}</span>
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Cadastre ou atualize as informações técnicas do cômodo na Planta Baixa.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveRoom} className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-[11px] font-medium text-muted-foreground">
                Nome do Cômodo <span className="text-amber-500">*</span>
              </label>
              <Input
                required
                placeholder="Ex: Suíte Master / Varanda Gourmet"
                value={roomFormName}
                onChange={(e) => setRoomFormName(e.target.value)}
                className="rounded-xl bg-muted/30 text-xs border-border/60"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">
                  Pavimento / Andar
                </label>
                <select
                  value={roomFormPavimento}
                  onChange={(e) =>
                    setRoomFormPavimento(e.target.value as "terreo" | "superior" | "externa")
                  }
                  className="w-full h-9 rounded-xl bg-muted/30 text-xs border border-border/60 px-3 text-foreground"
                >
                  <option value="terreo">Térreo</option>
                  <option value="superior">Pavimento Superior</option>
                  <option value="externa">Área Externa</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">
                  Área Útil (m²)
                </label>
                <Input
                  type="number"
                  placeholder="Ex: 28"
                  value={roomFormArea}
                  onChange={(e) => setRoomFormArea(e.target.value)}
                  className="rounded-xl bg-muted/30 text-xs border-border/60"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-medium text-muted-foreground">
                Categoria de Uso
              </label>
              <Input
                placeholder="Ex: Social, Privativo, Lazer, Serviço"
                value={roomFormCategoria}
                onChange={(e) => setRoomFormCategoria(e.target.value)}
                className="rounded-xl bg-muted/30 text-xs border-border/60"
              />
            </div>

            <DialogFooter className="pt-2 border-t border-border/40 gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsRoomDialogOpen(false)}
                className="rounded-xl text-xs"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs gap-1.5"
              >
                <Check className="h-4 w-4" />
                <span>{editingRoom ? "Salvar Alterações" : "Adicionar Cômodo"}</span>
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* MODAL DIALOG 2: ADD / EDIT PRICING ITEM */}
      <Dialog open={isItemDialogOpen} onOpenChange={setIsItemDialogOpen}>
        <DialogContent className="max-w-lg rounded-2xl border-border bg-background/95 backdrop-blur-2xl p-6 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-emerald-500" />
              <span>
                {editingItem ? "Editar Item de Precificação" : "Adicionar Item para Precificação"}
              </span>
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Ajuste quantidade, preço unitário e categoria para orçamento preciso.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveItem} className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-[11px] font-medium text-muted-foreground">
                Descrição do Item / Material <span className="text-amber-500">*</span>
              </label>
              <Input
                required
                placeholder="Ex: Porcelanato 120x120 Calacatta Gold"
                value={itemFormDesc}
                onChange={(e) => setItemFormDesc(e.target.value)}
                className="rounded-xl bg-muted/30 text-xs border-border/60"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">
                  Categoria do Insumo
                </label>
                <select
                  value={itemFormCategoria}
                  onChange={(e) =>
                    setItemFormCategoria(e.target.value as PlantaItemPrice["categoria"])
                  }
                  className="w-full h-9 rounded-xl bg-muted/30 text-xs border border-border/60 px-3 text-foreground"
                >
                  <option value="Revestimento">Revestimento</option>
                  <option value="Marcenaria">Marcenaria</option>
                  <option value="Elétrica">Elétrica</option>
                  <option value="Iluminação">Iluminação</option>
                  <option value="Louças & Metais">Louças & Metais</option>
                  <option value="Pintura">Pintura</option>
                  <option value="Gesso">Gesso</option>
                  <option value="Mão de Obra">Mão de Obra</option>
                  <option value="Geral">Geral</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">
                  Prioridade do Item
                </label>
                <select
                  value={itemFormPrioridade}
                  onChange={(e) =>
                    setItemFormPrioridade(e.target.value as PlantaItemPrice["prioridade"])
                  }
                  className="w-full h-9 rounded-xl bg-muted/30 text-xs border border-border/60 px-3 text-foreground"
                >
                  <option value="Essencial">Essencial</option>
                  <option value="Recomendado">Recomendado</option>
                  <option value="Opcional Luxo">Opcional Luxo</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">Quantidade</label>
                <Input
                  type="number"
                  placeholder="Ex: 45"
                  value={itemFormQtd}
                  onChange={(e) => setItemFormQtd(e.target.value)}
                  className="rounded-xl bg-muted/30 text-xs border-border/60"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">Unidade</label>
                <select
                  value={itemFormUnidade}
                  onChange={(e) => setItemFormUnidade(e.target.value as PlantaItemPrice["unidade"])}
                  className="w-full h-9 rounded-xl bg-muted/30 text-xs border border-border/60 px-2 text-foreground"
                >
                  <option value="m²">m²</option>
                  <option value="unid">unid</option>
                  <option value="m">metro (m)</option>
                  <option value="kg">kg</option>
                  <option value="lote">lote</option>
                  <option value="global">global</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">
                  Preço Unitário (R$)
                </label>
                <Input
                  type="number"
                  placeholder="Ex: 240"
                  value={itemFormPrecoUnit}
                  onChange={(e) => setItemFormPrecoUnit(e.target.value)}
                  className="rounded-xl bg-muted/30 text-xs border-border/60 font-mono font-bold"
                />
              </div>
            </div>

            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3 flex items-center justify-between text-xs text-emerald-400">
              <span className="font-semibold">Total do Item Calculado:</span>
              <span className="font-black text-sm font-mono">
                {(
                  (parseFloat(itemFormQtd) || 0) * (parseFloat(itemFormPrecoUnit) || 0)
                ).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
              </span>
            </div>

            <DialogFooter className="pt-2 border-t border-border/40 gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsItemDialogOpen(false)}
                className="rounded-xl text-xs"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs gap-1.5"
              >
                <Check className="h-4 w-4" />
                <span>{editingItem ? "Atualizar Item" : "Adicionar Item"}</span>
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
