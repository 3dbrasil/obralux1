import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";

function formatDateBR(dateInput?: string): string {
  if (!dateInput) return "";
  if (dateInput.includes("-")) {
    const cleanStr = dateInput.split("T")[0];
    const parts = cleanStr.split("-");
    if (parts.length === 3) {
      const [year, month, day] = parts;
      if (year.length === 4 && month && day) {
        return `${day.padStart(2, "0")}/${month.padStart(2, "0")}/${year}`;
      }
    }
  }
  return dateInput;
}
import { GlassCard, PageShell } from "@/components/page-shell";
import { KpiCard } from "@/components/design-system/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  FileText,
  Search,
  Filter,
  Download,
  Plus,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  History,
  MessageSquare,
  Layers,
  Sparkles,
  RotateCcw,
  Eye,
  FileCode,
  Box,
  Share2,
  UserCheck,
  Send,
  Building2,
  Zap,
  Droplets,
  Cpu,
  Wifi,
  Trees,
  Home,
  Sun,
  Wind,
  Lightbulb,
  Check,
  X,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  FileCheck,
  Tag,
  Paperclip,
  Maximize2,
  Calendar,
} from "lucide-react";

export const Route = createFileRoute("/projetos")({
  head: () => ({
    meta: [
      { title: "Central de Projetos & BIM · Obralux SaaS" },
      {
        name: "description",
        content:
          "Central unificada de projetos técnicos, arquivos DWG, PDF e modelos IFC 3D com controle de versões, aprovações formais, comentários por prancha e histórico completo de revisões.",
      },
      { property: "og:title", content: "Central de Projetos & BIM · Obralux SaaS" },
      {
        property: "og:description",
        content:
          "Gestão técnica de 11 disciplinas da engenharia e arquitetura com fluxo de aprovação e rastreabilidade total.",
      },
    ],
  }),
  component: CentralProjetosPage,
});

// TYPES
export type ProjectDiscipline =
  | "Arquitetônico"
  | "Estrutural"
  | "Elétrico"
  | "Hidráulico"
  | "Automação"
  | "Internet"
  | "Paisagismo"
  | "Marcenaria"
  | "Iluminação"
  | "Climatização"
  | "Energia Solar";

export type FileFormat = "PDF" | "DWG" | "IFC";

export type ApprovalStatus =
  | "Aprovado para Execução"
  | "Aprovado com Ressalvas"
  | "Pendente de Aprovação"
  | "Rejeitado / Revisar";

export interface ProjectComment {
  id: string;
  autor: string;
  cargo: string;
  data: string;
  pranchaRef?: string;
  texto: string;
  resolvido: boolean;
}

export interface ProjectVersionHistory {
  versao: string;
  data: string;
  autor: string;
  formato: FileFormat;
  tamanho: string;
  notasRevisao: string;
  statusAprovacao: ApprovalStatus;
}

export interface ProjectDocument {
  id: string;
  codigoPrancha: string;
  titulo: string;
  disciplina: ProjectDiscipline;
  formato: FileFormat;
  versaoAtual: string;
  dataAtualizacao: string;
  tamanho: string;
  autor: string;
  responsavelTecnico: string;
  numCREA: string;
  ambiente: string;
  statusAprovacao: ApprovalStatus;
  urlPreview: string;
  tags: string[];
  historicoVersoes: ProjectVersionHistory[];
  comentarios: ProjectComment[];
}

// ALL 11 REQUIRED DISCIPLINES METADATA
const DISCIPLINES_CONFIG: {
  id: ProjectDiscipline;
  nome: string;
  icon: React.ElementType;
  cor: string;
  descricao: string;
}[] = [
  {
    id: "Arquitetônico",
    nome: "Arquitetônico",
    icon: Building2,
    cor: "text-amber-400 bg-amber-500/10 border-amber-500/30",
    descricao: "Plantas, cortes, fachadas e detalhamentos executivos",
  },
  {
    id: "Estrutural",
    nome: "Estrutural",
    icon: Layers,
    cor: "text-blue-400 bg-blue-500/10 border-blue-500/30",
    descricao: "Concreto armado, vigas, pilares e fundações",
  },
  {
    id: "Elétrico",
    nome: "Elétrico",
    icon: Zap,
    cor: "text-yellow-400 bg-yellow-500/10 border-yellow-500/30",
    descricao: "Quadros, circuitos, diagramas e carga trifásica",
  },
  {
    id: "Hidráulico",
    nome: "Hidráulico",
    icon: Droplets,
    cor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
    descricao: "Água fria, água quente, esgoto e redes pluviais",
  },
  {
    id: "Automação",
    nome: "Automação",
    icon: Cpu,
    cor: "text-purple-400 bg-purple-500/10 border-purple-500/30",
    descricao: "Central smart home, cenas de luz e comandos de voz",
  },
  {
    id: "Internet",
    nome: "Internet & Redes",
    icon: Wifi,
    cor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    descricao: "Fibra óptica, pontos de access point Wi-Fi 6 e rack CAT6A",
  },
  {
    id: "Paisagismo",
    nome: "Paisagismo",
    icon: Trees,
    cor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/30",
    descricao: "Espécies vegetais, irrigação RainBird e drenagem",
  },
  {
    id: "Marcenaria",
    nome: "Marcenaria",
    icon: Home,
    cor: "text-orange-400 bg-orange-500/10 border-orange-500/30",
    descricao: "Móveis planejados, painéis ripados e gabinetes",
  },
  {
    id: "Iluminação",
    nome: "Iluminação",
    icon: Lightbulb,
    cor: "text-amber-300 bg-amber-400/10 border-amber-400/30",
    descricao: "Luminotécnico, fitas LED 2700K e pendentes",
  },
  {
    id: "Climatização",
    nome: "Climatização",
    icon: Wind,
    cor: "text-teal-400 bg-teal-500/10 border-teal-500/30",
    descricao: "Ar VRF, dutos de exaustão e cassetes embutidos",
  },
  {
    id: "Energia Solar",
    nome: "Energia Solar",
    icon: Sun,
    cor: "text-amber-500 bg-amber-500/10 border-amber-500/30",
    descricao: "Painéis fotovoltaicos, inversor e conexão microgeração",
  },
];

// INITIAL SEED DATA COVERING ALL REQUIREMENTS
const INITIAL_PROJECTS: ProjectDocument[] = [
  {
    id: "proj-1",
    codigoPrancha: "ARQ-EXE-001",
    titulo: "Planta Baixa Executiva Térreo com Detalhamento de Esquadrias",
    disciplina: "Arquitetônico",
    formato: "PDF",
    versaoAtual: "v3.2",
    dataAtualizacao: "2026-07-25",
    tamanho: "12.4 MB",
    autor: "Arq. Juliana Silva",
    responsavelTecnico: "Eng. Ricardo Maia",
    numCREA: "CREA-SP 5069812",
    ambiente: "Térreo / Living",
    statusAprovacao: "Aprovado para Execução",
    urlPreview:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&auto=format&fit=crop&q=80",
    tags: ["Térreo", "Executivo", "Aprovado", "Prancha 01"],
    historicoVersoes: [
      {
        versao: "v3.2",
        data: "2026-07-25",
        autor: "Arq. Juliana Silva",
        formato: "PDF",
        tamanho: "12.4 MB",
        notasRevisao: "Ajuste na cota da esquadria da ilha central",
        statusAprovacao: "Aprovado para Execução",
      },
      {
        versao: "v3.0",
        data: "2026-07-10",
        autor: "Arq. Juliana Silva",
        formato: "DWG",
        tamanho: "28.1 MB",
        notasRevisao: "Compatibilização com prancha estrutural ESTR-02",
        statusAprovacao: "Aprovado com Ressalvas",
      },
      {
        versao: "v2.1",
        data: "2026-06-15",
        autor: "Estagiário Lucas",
        formato: "PDF",
        tamanho: "11.0 MB",
        notasRevisao: "Revisão inicial do vão de iluminação da cozinha",
        statusAprovacao: "Pendente de Aprovação",
      },
    ],
    comentarios: [
      {
        id: "c1",
        autor: "Eng. Ricardo Maia",
        cargo: "Engenheiro Residente",
        data: "2026-07-25 10:15",
        pranchaRef: "Corte A-A (Cozinha)",
        texto: "Verificado no canteiro. Espessura da folha de alumínio de 10mm aprovada.",
        resolvido: true,
      },
      {
        id: "c2",
        autor: "Mestre Reinaldo",
        cargo: "Mestre de Obras",
        data: "2026-07-24 16:30",
        pranchaRef: "Cota 4.25m",
        texto: "Confirmar se o rodapé embutido de 15cm atinge o vão da porta pivotante.",
        resolvido: true,
      },
    ],
  },
  {
    id: "proj-2",
    codigoPrancha: "BIM-IFC-3D-FULL",
    titulo: "Modelo BIM IFC 3D Integrado · Arquitetura + Mapeamento Elétrico",
    disciplina: "Arquitetônico",
    formato: "IFC",
    versaoAtual: "v4.0",
    dataAtualizacao: "2026-07-26",
    tamanho: "148.5 MB",
    autor: "BIM Manager Fernando",
    responsavelTecnico: "Eng. Ricardo Maia",
    numCREA: "CREA-SP 5069812",
    ambiente: "Visão Geral da Edificação",
    statusAprovacao: "Aprovado para Execução",
    urlPreview:
      "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1200&auto=format&fit=crop&q=80",
    tags: ["OpenBIM", "IFC 4.0", "Revit", "Clash Detection"],
    historicoVersoes: [
      {
        versao: "v4.0",
        data: "2026-07-26",
        autor: "BIM Manager Fernando",
        formato: "IFC",
        tamanho: "148.5 MB",
        notasRevisao: "Resolução de interferências entre duto de ar e tubulação de esgoto",
        statusAprovacao: "Aprovado para Execução",
      },
      {
        versao: "v3.5",
        data: "2026-07-12",
        autor: "BIM Manager Fernando",
        formato: "IFC",
        tamanho: "142.0 MB",
        notasRevisao: "Exportação em padrão IFC 2x3 para orçamentação de ferragens",
        statusAprovacao: "Aprovado com Ressalvas",
      },
    ],
    comentarios: [
      {
        id: "c3",
        autor: "Eng. Ricardo Maia",
        cargo: "Engenheiro Residente",
        data: "2026-07-26 14:00",
        pranchaRef: "Nível +3.20",
        texto:
          "Clash detection zerado na suíte master. Modelo pronto para impressão 3D de maquete.",
        resolvido: true,
      },
    ],
  },
  {
    id: "proj-3",
    codigoPrancha: "ESTR-CALC-002",
    titulo: "Formas e Armações de Concreto Armado da Laje Superior",
    disciplina: "Estrutural",
    formato: "DWG",
    versaoAtual: "v2.5",
    dataAtualizacao: "2026-07-20",
    tamanho: "18.2 MB",
    autor: "Eng. Calculista Roberto",
    responsavelTecnico: "Eng. Roberto Vianna",
    numCREA: "CREA-SP 2018899",
    ambiente: "Pavimento Superior",
    statusAprovacao: "Aprovado para Execução",
    urlPreview:
      "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?w=1200&auto=format&fit=crop&q=80",
    tags: ["Calculo", "Gerdau", "Concreto C35", "Laje"],
    historicoVersoes: [
      {
        versao: "v2.5",
        data: "2026-07-20",
        autor: "Eng. Calculista Roberto",
        formato: "DWG",
        tamanho: "18.2 MB",
        notasRevisao: "Reforço nas armaduras de cisalhamento do balanço principal",
        statusAprovacao: "Aprovado para Execução",
      },
    ],
    comentarios: [],
  },
  {
    id: "proj-4",
    codigoPrancha: "ELE-TRIF-001",
    titulo: "Diagrama Unifilar & Quadro de Carga Trifásica 220V/380V",
    disciplina: "Elétrico",
    formato: "PDF",
    versaoAtual: "v2.0",
    dataAtualizacao: "2026-07-22",
    tamanho: "8.1 MB",
    autor: "Eng. Eletricista Viana",
    responsavelTecnico: "Eng. Eletricista Viana",
    numCREA: "CREA-SP 4099821",
    ambiente: "Quadro Geral QG-01",
    statusAprovacao: "Aprovado para Execução",
    urlPreview:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&auto=format&fit=crop&q=80",
    tags: ["Trifásico", "DPS", "DR Schneider", "Wallbox EV"],
    historicoVersoes: [
      {
        versao: "v2.0",
        data: "2026-07-22",
        autor: "Eng. Eletricista Viana",
        formato: "PDF",
        tamanho: "8.1 MB",
        notasRevisao: "Inclusão do disjuntor dedicado de 40A para Wallbox Volvo",
        statusAprovacao: "Aprovado para Execução",
      },
    ],
    comentarios: [],
  },
  {
    id: "proj-5",
    codigoPrancha: "HID-AGUA-003",
    titulo: "Planta de Distribuição de Água Quente/Fria & Barrilete",
    disciplina: "Hidráulico",
    formato: "DWG",
    versaoAtual: "v1.8",
    dataAtualizacao: "2026-07-18",
    tamanho: "15.4 MB",
    autor: "Projetista Mario",
    responsavelTecnico: "Eng. Ricardo Maia",
    numCREA: "CREA-SP 5069812",
    ambiente: "Barrilete & Cozinha",
    statusAprovacao: "Aprovado com Ressalvas",
    urlPreview:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&auto=format&fit=crop&q=80",
    tags: ["PPR Aquatherm", "Pressurizador", "Rinnai"],
    historicoVersoes: [
      {
        versao: "v1.8",
        data: "2026-07-18",
        autor: "Projetista Mario",
        formato: "DWG",
        tamanho: "15.4 MB",
        notasRevisao: "Troca do diâmetro do tubo de retorno de recirculação para 25mm",
        statusAprovacao: "Aprovado com Ressalvas",
      },
    ],
    comentarios: [
      {
        id: "c4",
        autor: "Arq. Juliana Silva",
        cargo: "Arquitetura",
        data: "2026-07-19 11:20",
        pranchaRef: "Det. Aquecedor",
        texto:
          "Conferir se a altura da chaminé de exaustão em inox de 80mm não conflita com a calha.",
        resolvido: false,
      },
    ],
  },
  {
    id: "proj-6",
    codigoPrancha: "AUT-LUTRON-001",
    titulo: "Mapeamento de Módulos de Automação & Controladores Lutron",
    disciplina: "Automação",
    formato: "PDF",
    versaoAtual: "v2.1",
    dataAtualizacao: "2026-07-24",
    tamanho: "6.8 MB",
    autor: "Sistemas Smart Home",
    responsavelTecnico: "Eng. Carlos Lutron",
    numCREA: "CREA-SP 8812340",
    ambiente: "Automação Geral",
    statusAprovacao: "Pendente de Aprovação",
    urlPreview:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&auto=format&fit=crop&q=80",
    tags: ["Lutron", "Keypads", "Control4", "Cenas de Luz"],
    historicoVersoes: [
      {
        versao: "v2.1",
        data: "2026-07-24",
        autor: "Sistemas Smart Home",
        formato: "PDF",
        tamanho: "6.8 MB",
        notasRevisao: "Adicionadas keypads gravadas a laser na suíte máster e gourmet",
        statusAprovacao: "Pendente de Aprovação",
      },
    ],
    comentarios: [
      {
        id: "c5",
        autor: "Eng. Ricardo Maia",
        cargo: "Engenheiro Residente",
        data: "2026-07-24 15:00",
        texto: "Aguardando aprovação do cliente referente ao modelo das frentes metálicas.",
        resolvido: false,
      },
    ],
  },
  {
    id: "proj-7",
    codigoPrancha: "NET-FIBRA-001",
    titulo: "Infraestrutura de Rede Gigabit, Rack CAT6A e Pontos Wi-Fi 6",
    disciplina: "Internet",
    formato: "PDF",
    versaoAtual: "v1.2",
    dataAtualizacao: "2026-07-15",
    tamanho: "4.5 MB",
    autor: "Tech Net Solutions",
    responsavelTecnico: "Eng. TI Gabriel",
    numCREA: "CREA-SP 9921234",
    ambiente: "Rack Central & Access Points",
    statusAprovacao: "Aprovado para Execução",
    urlPreview:
      "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=1200&auto=format&fit=crop&q=80",
    tags: ["Ubiquiti UniFi", "CAT6A", "Switch PoE+", "Rack 19"],
    historicoVersoes: [
      {
        versao: "v1.2",
        data: "2026-07-15",
        autor: "Tech Net Solutions",
        formato: "PDF",
        tamanho: "4.5 MB",
        notasRevisao: "Locação dos 4 Access Points UniFi U6 Long Range no gesso",
        statusAprovacao: "Aprovado para Execução",
      },
    ],
    comentarios: [],
  },
  {
    id: "proj-8",
    codigoPrancha: "PAIS-JARDIM-001",
    titulo: "Projeto Paisagístico com Especificação de Espécies & Irrigação",
    disciplina: "Paisagismo",
    formato: "PDF",
    versaoAtual: "v2.0",
    dataAtualizacao: "2026-07-23",
    tamanho: "16.0 MB",
    autor: "Paisagista Juliana",
    responsavelTecnico: "Paisagista Juliana",
    numCREA: "CAU-SP A88432-1",
    ambiente: "Jardim Externo & Perímetro",
    statusAprovacao: "Aprovado para Execução",
    urlPreview:
      "https://images.unsplash.com/photo-1558904541-efa8c1968332?w=1200&auto=format&fit=crop&q=80",
    tags: ["RainBird", "Palmeira Bismarkia", "Grama Esmeralda"],
    historicoVersoes: [
      {
        versao: "v2.0",
        data: "2026-07-23",
        autor: "Paisagista Juliana",
        formato: "PDF",
        tamanho: "16.0 MB",
        notasRevisao: "Substituição do buxinho por jabuticabeira sabará no acesso principal",
        statusAprovacao: "Aprovado para Execução",
      },
    ],
    comentarios: [],
  },
  {
    id: "proj-9",
    codigoPrancha: "MAR-COZ-004",
    titulo: "Detalhamento de Marcenaria da Cozinha Gourmet & Ferragens Blum",
    disciplina: "Marcenaria",
    formato: "DWG",
    versaoAtual: "v4.2",
    dataAtualizacao: "2026-07-21",
    tamanho: "22.5 MB",
    autor: "Marcenaria Cumaru",
    responsavelTecnico: "Designer Carlos Eduardo",
    numCREA: "ABD-SP 12344",
    ambiente: "Cozinha & Ilha",
    statusAprovacao: "Aprovado para Execução",
    urlPreview:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1200&auto=format&fit=crop&q=80",
    tags: ["MDF Naval", "Ferragens Blum", "Calacatta", "Amortecimento"],
    historicoVersoes: [
      {
        versao: "v4.2",
        data: "2026-07-21",
        autor: "Marcenaria Cumaru",
        formato: "DWG",
        tamanho: "22.5 MB",
        notasRevisao: "Adequação dos nichos para forno de embutir Franke 60cm",
        statusAprovacao: "Aprovado para Execução",
      },
      {
        versao: "v3.0",
        data: "2026-07-05",
        autor: "Marcenaria Cumaru",
        formato: "PDF",
        tamanho: "14.0 MB",
        notasRevisao: "Ajuste na profundidade dos armários aéreos",
        statusAprovacao: "Aprovado com Ressalvas",
      },
    ],
    comentarios: [
      {
        id: "c6",
        autor: "Mestre Reinaldo",
        cargo: "Mestre de Obras",
        data: "2026-07-22 09:00",
        texto: "Furação de fiação de LED concluída. Marceneiros liberados para fixação.",
        resolvido: true,
      },
    ],
  },
  {
    id: "proj-10",
    codigoPrancha: "ILUM-LUMI-001",
    titulo: "Luminotécnico com Cenas, Dimmers, Perfis de LED e Pendentes",
    disciplina: "Iluminação",
    formato: "PDF",
    versaoAtual: "v3.0",
    dataAtualizacao: "2026-07-19",
    tamanho: "9.7 MB",
    autor: "Lumini Studio Design",
    responsavelTecnico: "Arq. Juliana Silva",
    numCREA: "CREA-SP 5069812",
    ambiente: "Geral da Residência",
    statusAprovacao: "Aprovado para Execução",
    urlPreview:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&auto=format&fit=crop&q=80",
    tags: ["2700K Warm", "Perfis Embutidos", "No-Glare", "Cri 97"],
    historicoVersoes: [
      {
        versao: "v3.0",
        data: "2026-07-19",
        autor: "Lumini Studio Design",
        formato: "PDF",
        tamanho: "9.7 MB",
        notasRevisao: "Ajuste no pendente da mesa de jantar para 300cm",
        statusAprovacao: "Aprovado para Execução",
      },
    ],
    comentarios: [],
  },
  {
    id: "proj-11",
    codigoPrancha: "CLIM-VRF-001",
    titulo: "Sistemas de Climatização VRF Inverter Multi-Split & Dutos",
    disciplina: "Climatização",
    formato: "IFC",
    versaoAtual: "v1.5",
    dataAtualizacao: "2026-07-16",
    tamanho: "82.0 MB",
    autor: "Eng. Refrigeração Marcos",
    responsavelTecnico: "Eng. Marcos Clima",
    numCREA: "CREA-SP 7788123",
    ambiente: "Suítes & Living",
    statusAprovacao: "Aprovado para Execução",
    urlPreview:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&auto=format&fit=crop&q=80",
    tags: ["Daikin VRF", "Ecologic R32", "Inverter", "Infra Escondida"],
    historicoVersoes: [
      {
        versao: "v1.5",
        data: "2026-07-16",
        autor: "Eng. Refrigeração Marcos",
        formato: "IFC",
        tamanho: "82.0 MB",
        notasRevisao: "Rota de drenos em PVC rígido direcionados para caixa de inspeção",
        statusAprovacao: "Aprovado para Execução",
      },
    ],
    comentarios: [],
  },
  {
    id: "proj-12",
    codigoPrancha: "SOLAR-FOTO-001",
    titulo: "Sistema Fotovoltaico Microgeração 14kWp & Inversor Fronius",
    disciplina: "Energia Solar",
    formato: "PDF",
    versaoAtual: "v1.1",
    dataAtualizacao: "2026-07-25",
    tamanho: "5.3 MB",
    autor: "Eng. Solar Rodrigo",
    responsavelTecnico: "Eng. Rodrigo Solar",
    numCREA: "CREA-SP 3344112",
    ambiente: "Telhado Exposto & Inversor",
    statusAprovacao: "Rejeitado / Revisar",
    urlPreview:
      "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1200&auto=format&fit=crop&q=80",
    tags: ["Placas 550W", "Inversor Fronius", "Homologação Enel"],
    historicoVersoes: [
      {
        versao: "v1.1",
        data: "2026-07-25",
        autor: "Eng. Solar Rodrigo",
        formato: "PDF",
        tamanho: "5.3 MB",
        notasRevisao: "Adequação dos arranjos para evitar sombreamento da chaminé",
        statusAprovacao: "Rejeitado / Revisar",
      },
    ],
    comentarios: [
      {
        id: "c7",
        autor: "Eng. Ricardo Maia",
        cargo: "Engenheiro Residente",
        data: "2026-07-25 18:00",
        text: "Rejeitado temporariamente pois necessita do parecer de carga da concessionária de energia.",
        resolvido: false,
      },
    ],
  },
];

export function CentralProjetosPage() {
  const [projectsList, setProjectsList] = useState<ProjectDocument[]>(INITIAL_PROJECTS);

  // SEARCH & FILTERS
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>("all");
  const [selectedFormat, setSelectedFormat] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  // SELECTED PROJECT FOR VIEWER MODAL
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectDocument | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [activeModalTab, setActiveModalTab] = useState<
    "viewer" | "versionHistory" | "comments" | "audit"
  >("viewer");

  // NEW COMMENT FORM STATE
  const [newCommentText, setNewCommentText] = useState("");
  const [newPranchaRef, setNewPranchaRef] = useState("");

  // NEW PROJECT UPLOAD FORM STATE
  const [uploadTitulo, setUploadTitulo] = useState("");
  const [uploadCodigo, setUploadCodigo] = useState("");
  const [uploadDisciplina, setUploadDisciplina] = useState<ProjectDiscipline>("Arquitetônico");
  const [uploadFormato, setUploadFormato] = useState<FileFormat>("PDF");
  const [uploadAmbiente, setUploadAmbiente] = useState("Térreo / Living");

  // FILTERED PROJECTS CALCULATION
  const filteredProjects = useMemo(() => {
    return projectsList.filter((p) => {
      // Discipline filter
      if (selectedDiscipline !== "all" && p.disciplina !== selectedDiscipline) return false;

      // Format filter
      if (selectedFormat !== "all" && p.formato !== selectedFormat) return false;

      // Approval Status filter
      if (selectedStatus !== "all" && p.statusAprovacao !== selectedStatus) return false;

      // Search query filter
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchesTitle = p.titulo.toLowerCase().includes(q);
        const matchesCode = p.codigoPrancha.toLowerCase().includes(q);
        const matchesDiscipline = p.disciplina.toLowerCase().includes(q);
        const matchesAutor = p.autor.toLowerCase().includes(q);
        const matchesTags = p.tags.some((t) => t.toLowerCase().includes(q));
        const matchesAmbiente = p.ambiente.toLowerCase().includes(q);
        return (
          matchesTitle ||
          matchesCode ||
          matchesDiscipline ||
          matchesAutor ||
          matchesTags ||
          matchesAmbiente
        );
      }

      return true;
    });
  }, [projectsList, selectedDiscipline, selectedFormat, selectedStatus, searchQuery]);

  // STATUS STATS
  const totalApproved = projectsList.filter(
    (p) => p.statusAprovacao === "Aprovado para Execução",
  ).length;
  const totalPending = projectsList.filter(
    (p) => p.statusAprovacao === "Pendente de Aprovação",
  ).length;
  const totalConditional = projectsList.filter(
    (p) => p.statusAprovacao === "Aprovado com Ressalvas",
  ).length;
  const totalRejected = projectsList.filter(
    (p) => p.statusAprovacao === "Rejeitado / Revisar",
  ).length;

  // HANDLER: Add new comment to modal project
  const handleAddComment = () => {
    if (!activeProjectModal || !newCommentText.trim()) return;

    const newComment: ProjectComment = {
      id: `c-${Date.now()}`,
      autor: "Eng. Ricardo Maia",
      cargo: "Engenheiro Residente",
      data: new Date().toISOString().replace("T", " ").substring(0, 16),
      pranchaRef: newPranchaRef.trim() || undefined,
      texto: newCommentText.trim(),
      resolvido: false,
    };

    setProjectsList((prev) =>
      prev.map((p) => {
        if (p.id !== activeProjectModal.id) return p;
        const updatedComments = [newComment, ...p.comentarios];
        return { ...p, comentarios: updatedComments };
      }),
    );

    setActiveProjectModal((prev) =>
      prev ? { ...prev, comentarios: [newComment, ...prev.comentarios] } : null,
    );
    setNewCommentText("");
    setNewPranchaRef("");
    toast.success("Comentário registrado na prancha com sucesso!");
  };

  // HANDLER: Toggle Comment Resolution
  const handleToggleResolveComment = (commentId: string) => {
    if (!activeProjectModal) return;

    setProjectsList((prev) =>
      prev.map((p) => {
        if (p.id !== activeProjectModal.id) return p;
        const updated = p.comentarios.map((c) =>
          c.id === commentId ? { ...c, resolvido: !c.resolvido } : c,
        );
        return { ...p, comentarios: updated };
      }),
    );

    setActiveProjectModal((prev) =>
      prev
        ? {
            ...prev,
            comentarios: prev.comentarios.map((c) =>
              c.id === commentId ? { ...c, resolvido: !c.resolvido } : c,
            ),
          }
        : null,
    );
    toast.success("Status do comentário atualizado!");
  };

  // HANDLER: Update Approval Status
  const handleUpdateApprovalStatus = (newStatus: ApprovalStatus) => {
    if (!activeProjectModal) return;

    setProjectsList((prev) =>
      prev.map((p) => {
        if (p.id !== activeProjectModal.id) return p;
        return { ...p, statusAprovacao: newStatus };
      }),
    );

    setActiveProjectModal((prev) => (prev ? { ...prev, statusAprovacao: newStatus } : null));
    toast.success(`Status de aprovação atualizado para "${newStatus}"!`);
  };

  // HANDLER: Create New Project Document
  const handleCreateProject = () => {
    if (!uploadTitulo.trim() || !uploadCodigo.trim()) {
      toast.error("Preencha o título e o código da prancha.");
      return;
    }

    const newDoc: ProjectDocument = {
      id: `proj-${Date.now()}`,
      codigoPrancha: uploadCodigo.toUpperCase(),
      titulo: uploadTitulo,
      disciplina: uploadDisciplina,
      formato: uploadFormato,
      versaoAtual: "v1.0",
      dataAtualizacao: new Date().toISOString().split("T")[0],
      tamanho: uploadFormato === "IFC" ? "65.0 MB" : uploadFormato === "DWG" ? "14.2 MB" : "8.5 MB",
      autor: "Eng. Ricardo Maia",
      responsavelTecnico: "Eng. Ricardo Maia",
      numCREA: "CREA-SP 5069812",
      ambiente: uploadAmbiente,
      statusAprovacao: "Pendente de Aprovação",
      urlPreview:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&auto=format&fit=crop&q=80",
      tags: ["Novo", uploadDisciplina, uploadFormato],
      historicoVersoes: [
        {
          versao: "v1.0",
          data: new Date().toISOString().split("T")[0],
          autor: "Eng. Ricardo Maia",
          formato: uploadFormato,
          tamanho: uploadFormato === "IFC" ? "65.0 MB" : "8.5 MB",
          notasRevisao: "Emissão inicial do arquivo para aprovação técnica",
          statusAprovacao: "Pendente de Aprovação",
        },
      ],
      comentarios: [],
    };

    setProjectsList((prev) => [newDoc, ...prev]);
    setIsUploadModalOpen(false);
    setUploadTitulo("");
    setUploadCodigo("");
    toast.success("Novo projeto publicado e adicionado à central com versão v1.0!");
  };

  // Helper function for approval badges styling
  const getApprovalBadge = (status: ApprovalStatus) => {
    switch (status) {
      case "Aprovado para Execução":
        return (
          <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/40 gap-1">
            <CheckCircle2 className="h-3 w-3" /> Aprovado para Execução
          </Badge>
        );
      case "Aprovado com Ressalvas":
        return (
          <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/40 gap-1">
            <AlertTriangle className="h-3 w-3" /> Aprovado com Ressalvas
          </Badge>
        );
      case "Pendente de Aprovação":
        return (
          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/40 gap-1">
            <Clock className="h-3 w-3" /> Pendente de Aprovação
          </Badge>
        );
      case "Rejeitado / Revisar":
        return (
          <Badge className="bg-red-500/20 text-red-400 border-red-500/40 gap-1">
            <XCircle className="h-3 w-3" /> Rejeitado / Revisar
          </Badge>
        );
    }
  };

  return (
    <PageShell
      title="Central de Projetos & BIM · Engenharia 360°"
      subtitle="Repositório unificado de arquivos executivos para as 11 disciplinas da obra. Suporte total a PDF, DWG, modelos IFC 3D, controle de versão, aprovações e anotações por prancha."
      actions={
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              toast.info("Compactando todos os arquivos aprovados em pacote ZIP...");
              setTimeout(() => {
                toast.success("Pacote com todos os projetos aprovados baixado com sucesso!");
              }, 1400);
            }}
            className="rounded-xl h-9 text-xs gap-1.5 border-border/60 hover:bg-muted/40 cursor-pointer"
          >
            <Download className="h-4 w-4 text-amber-500" /> Baixar Pacote ZIP
          </Button>

          <Button
            size="sm"
            onClick={() => setIsUploadModalOpen(true)}
            className="rounded-xl h-9 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm gap-1.5 cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Novo Projeto / Prancha
          </Button>
        </div>
      }
    >
      {/* KPIS OVERVIEW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Total de Projetos / Pranchas"
          value={`${projectsList.length} Pranchas`}
          sub="11 disciplinas ativas no canteiro"
          icon={FileText}
          tone="gold"
        />
        <KpiCard
          label="Aprovados para Execução"
          value={`${totalApproved} Projetos`}
          sub={`${Math.round((totalApproved / projectsList.length) * 100)}% liberados para obra`}
          icon={CheckCircle2}
          tone="emerald"
        />
        <KpiCard
          label="Pendentes & Ressalvas"
          value={`${totalPending + totalConditional} Pranchas`}
          sub={`${totalPending} pendentes · ${totalConditional} com ressalvas`}
          icon={Clock}
          tone="amber"
        />
        <KpiCard
          label="Interferências / Revisões"
          value={`${totalRejected} Solicitados`}
          sub="Necessitam de ajuste do projetista"
          icon={AlertTriangle}
          tone="amber"
        />
      </div>

      {/* DISCIPLINE CATEGORY QUICK SELECTOR */}
      <GlassCard className="p-3 space-y-3">
        <div className="flex items-center justify-between border-b border-border/40 pb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-amber-500" /> Disciplinas do Projeto (
            {DISCIPLINES_CONFIG.length})
          </span>
          <span className="text-[11px] text-muted-foreground font-mono">
            {selectedDiscipline === "all" ? "Exibindo Todas" : selectedDiscipline}
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedDiscipline("all")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedDiscipline === "all"
                ? "bg-amber-500 text-slate-950 shadow-md font-bold"
                : "bg-muted/40 text-muted-foreground hover:bg-muted/80 hover:text-foreground border border-border/50"
            }`}
          >
            <Building2 className="h-3.5 w-3.5" />
            Todas as Disciplinas
          </button>

          {DISCIPLINES_CONFIG.map((disc) => {
            const Icon = disc.icon;
            const isSelected = selectedDiscipline === disc.id;
            const count = projectsList.filter((p) => p.disciplina === disc.id).length;

            return (
              <button
                key={disc.id}
                onClick={() => setSelectedDiscipline(disc.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                  isSelected
                    ? "bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-md"
                    : "bg-muted/30 text-muted-foreground hover:bg-muted/70 hover:text-foreground border-border/40"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {disc.nome}
                <Badge
                  variant="outline"
                  className={`ml-1 text-[10px] px-1.5 py-0 rounded-md ${
                    isSelected
                      ? "bg-slate-950/20 text-slate-950 border-slate-950/30"
                      : "bg-muted/50 text-muted-foreground"
                  }`}
                >
                  {count}
                </Badge>
              </button>
            );
          })}
        </div>
      </GlassCard>

      {/* FILTER & SEARCH CONTROL BAR */}
      <GlassCard className="p-4 space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Pesquisar por código (ex: ARQ-001), título, autor, tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-3 h-9 text-xs rounded-xl bg-background/80 border-border/60 focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-2.5 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Formats & Status Filters */}
          <div className="flex items-center gap-2 w-full md:w-auto flex-wrap justify-end">
            {/* Format Selector (PDF / DWG / IFC) */}
            <div className="flex items-center gap-1 bg-muted/30 p-1 rounded-xl border border-border/50">
              {["all", "PDF", "DWG", "IFC"].map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setSelectedFormat(fmt)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    selectedFormat === fmt
                      ? "bg-amber-500 text-slate-950 font-bold shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {fmt === "all" ? "Todos Formatos" : fmt}
                </button>
              ))}
            </div>

            {/* Approval Status Selector */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="text-xs h-9 rounded-xl bg-background/80 border border-border/60 px-3 text-foreground focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              <option value="all">Todos os Status</option>
              <option value="Aprovado para Execução">Aprovado para Execução</option>
              <option value="Aprovado com Ressalvas">Aprovado com Ressalvas</option>
              <option value="Pendente de Aprovação">Pendente de Aprovação</option>
              <option value="Rejeitado / Revisar">Rejeitado / Revisar</option>
            </select>

            {(selectedDiscipline !== "all" ||
              selectedFormat !== "all" ||
              selectedStatus !== "all" ||
              searchQuery) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelectedDiscipline("all");
                  setSelectedFormat("all");
                  setSelectedStatus("all");
                  setSearchQuery("");
                  toast.info("Filtros redefinidos!");
                }}
                className="h-9 text-xs text-amber-500 hover:text-amber-400 gap-1 px-2"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Limpar
              </Button>
            )}
          </div>
        </div>
      </GlassCard>

      {/* PROJECT DOCUMENTS GRID */}
      {filteredProjects.length === 0 ? (
        <GlassCard className="p-12 text-center space-y-4">
          <FileText className="h-12 w-12 text-muted-foreground/40 mx-auto animate-bounce" />
          <h3 className="text-base font-bold text-foreground">
            Nenhum projeto encontrado com os filtros selecionados
          </h3>
          <p className="text-xs text-muted-foreground max-w-md mx-auto">
            Tente buscar por outro termo, ou selecione uma disciplina diferente no painel superior.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSelectedDiscipline("all");
              setSelectedFormat("all");
              setSelectedStatus("all");
              setSearchQuery("");
            }}
            className="rounded-xl text-xs border-amber-500/40 text-amber-500"
          >
            Limpar Filtros
          </Button>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((doc) => {
            const discConfig =
              DISCIPLINES_CONFIG.find((d) => d.id === doc.disciplina) || DISCIPLINES_CONFIG[0];
            const DiscIcon = discConfig.icon;

            return (
              <GlassCard
                key={doc.id}
                onClick={() => {
                  setActiveProjectModal(doc);
                  setActiveModalTab("viewer");
                }}
                className="group relative p-4 space-y-3.5 hover:border-amber-500/50 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between cursor-pointer border border-border/60"
              >
                <div className="space-y-3">
                  {/* Top Header Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-md border border-amber-500/20">
                      {doc.codigoPrancha}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <Badge
                        variant="outline"
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase ${
                          doc.formato === "IFC"
                            ? "bg-purple-500/20 text-purple-400 border-purple-500/40"
                            : doc.formato === "DWG"
                              ? "bg-blue-500/20 text-blue-400 border-blue-500/40"
                              : "bg-red-500/20 text-red-400 border-red-500/40"
                        }`}
                      >
                        {doc.formato}
                      </Badge>

                      <Badge
                        variant="outline"
                        className="text-[10px] font-mono bg-muted/40 text-foreground border-border/50"
                      >
                        {doc.versaoAtual}
                      </Badge>
                    </div>
                  </div>

                  {/* Title & Discipline */}
                  <div>
                    <h4 className="text-sm font-bold text-foreground line-clamp-2 leading-snug group-hover:text-amber-400 transition-colors">
                      {doc.titulo}
                    </h4>
                    <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground">
                      <DiscIcon className="h-3.5 w-3.5 text-amber-500" />
                      <span className="font-semibold text-foreground/80">{doc.disciplina}</span>
                      <span>•</span>
                      <span>{doc.ambiente}</span>
                    </div>
                  </div>

                  {/* Preview Banner Thumbnail */}
                  <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-slate-950 border border-border/40 group-hover:border-amber-500/30 transition-all">
                    <img
                      src={doc.urlPreview}
                      alt={doc.titulo}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                    {/* Format overlay tag */}
                    <div className="absolute bottom-2 left-2 flex items-center gap-1 text-[10px] font-mono text-slate-200 bg-slate-950/80 px-2 py-0.5 rounded-md backdrop-blur-md border border-slate-700/50">
                      {doc.formato === "IFC" ? (
                        <>
                          <Box className="h-3 w-3 text-purple-400" /> Modelo BIM 3D
                        </>
                      ) : doc.formato === "DWG" ? (
                        <>
                          <FileCode className="h-3 w-3 text-blue-400" /> Desenho CAD
                        </>
                      ) : (
                        <>
                          <FileText className="h-3 w-3 text-red-400" /> Prancha PDF
                        </>
                      )}
                    </div>

                    <div className="absolute bottom-2 right-2 text-[10px] font-mono text-muted-foreground bg-slate-950/80 px-1.5 py-0.5 rounded-md">
                      {doc.tamanho}
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div>{getApprovalBadge(doc.statusAprovacao)}</div>
                </div>

                {/* Card Footer Details */}
                <div className="pt-3 border-t border-border/40 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="truncate max-w-[140px] text-foreground/80 font-medium">
                    👤 {doc.autor}
                  </span>

                  <div className="flex items-center gap-2">
                    {doc.comentarios.length > 0 && (
                      <span className="flex items-center gap-1 text-amber-400 font-mono font-bold">
                        <MessageSquare className="h-3 w-3" />
                        {doc.comentarios.length}
                      </span>
                    )}
                    <span className="flex items-center gap-1 text-muted-foreground font-mono">
                      <Calendar className="h-3 w-3 text-amber-500" />
                      {formatDateBR(doc.dataAtualizacao)}
                    </span>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}

      {/* DETAILED PROJECT VIEWER & MODAL */}
      <Dialog open={!!activeProjectModal} onOpenChange={() => setActiveProjectModal(null)}>
        <DialogContent className="max-w-5xl bg-slate-950/95 backdrop-blur-xl border-border/80 text-foreground p-0 overflow-hidden max-h-[90vh] flex flex-col rounded-2xl shadow-2xl">
          {activeProjectModal && (
            <>
              {/* Modal Header */}
              <DialogHeader className="p-4 sm:p-6 border-b border-border/60 bg-slate-900/80 flex flex-col gap-2">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-md border border-amber-500/30">
                        {activeProjectModal.codigoPrancha}
                      </span>
                      <Badge variant="outline" className="text-xs font-mono bg-muted/40">
                        {activeProjectModal.versaoAtual}
                      </Badge>
                      <Badge
                        variant="outline"
                        className="text-xs font-semibold bg-amber-500/10 text-amber-400 border-amber-500/30"
                      >
                        {activeProjectModal.disciplina}
                      </Badge>
                      {getApprovalBadge(activeProjectModal.statusAprovacao)}
                    </div>
                    <DialogTitle className="text-base sm:text-lg font-bold text-foreground">
                      {activeProjectModal.titulo}
                    </DialogTitle>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        toast.success(
                          `Iniciando download do arquivo ${activeProjectModal.codigoPrancha}.${activeProjectModal.formato.toLowerCase()}...`,
                        );
                      }}
                      className="rounded-xl h-9 text-xs gap-1.5 border-border/60 hover:bg-muted/40 cursor-pointer"
                    >
                      <Download className="h-4 w-4 text-amber-500" /> Download (
                      {activeProjectModal.tamanho})
                    </Button>
                  </div>
                </div>

                {/* Modal Sub-Tabs Navigation */}
                <div className="flex items-center gap-2 pt-2 border-t border-border/40 overflow-x-auto">
                  {[
                    { id: "viewer", label: "Visualizador de Prancha / BIM", icon: Eye },
                    {
                      id: "versionHistory",
                      label: "Histórico de Versões",
                      icon: History,
                      badge: `${activeProjectModal.historicoVersoes.length}`,
                    },
                    {
                      id: "comments",
                      label: "Anotações e Comentários",
                      icon: MessageSquare,
                      badge: `${activeProjectModal.comentarios.length}`,
                    },
                    { id: "audit", label: "Ficha Técnica & ART", icon: ShieldCheck },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeModalTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() =>
                          setActiveModalTab(
                            tab.id as "viewer" | "versionHistory" | "comments" | "audit",
                          )
                        }
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                          isActive
                            ? "bg-amber-500 text-slate-950 font-bold shadow-sm"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {tab.label}
                        {tab.badge && (
                          <Badge
                            variant="outline"
                            className={`ml-1 text-[10px] px-1.5 py-0 ${
                              isActive
                                ? "bg-slate-950/20 text-slate-950 border-slate-950/30"
                                : "bg-muted/50 text-muted-foreground"
                            }`}
                          >
                            {tab.badge}
                          </Badge>
                        )}
                      </button>
                    );
                  })}
                </div>
              </DialogHeader>

              {/* Modal Body Content */}
              <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
                {/* TAB 1: VISUALIZADOR DE PRANCHA */}
                {activeModalTab === "viewer" && (
                  <div className="space-y-6">
                    {/* Viewer Canvas Container */}
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-950 border border-border/60 shadow-2xl flex items-center justify-center group">
                      <img
                        src={activeProjectModal.urlPreview}
                        alt={activeProjectModal.titulo}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />

                      {/* CAD / BIM Overlay Simulated Controls */}
                      <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 text-xs font-mono flex items-center gap-3">
                        <span className="text-amber-400 font-bold">
                          {activeProjectModal.formato} Render
                        </span>
                        <span className="text-muted-foreground">Escala 1:50</span>
                        <span className="text-muted-foreground">Sistemas Ativos</span>
                      </div>

                      <div className="absolute top-3 right-3 flex items-center gap-1 bg-slate-950/80 backdrop-blur-md p-1 rounded-xl border border-slate-800">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => toast.info("Zoom In (+25%)")}
                          className="h-7 w-7 rounded-lg text-slate-200 hover:bg-slate-800"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => toast.info("Visualização tela cheia ativada")}
                          className="h-7 w-7 rounded-lg text-slate-200 hover:bg-slate-800"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Button>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 bg-slate-950/90 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-xs flex flex-col sm:flex-row items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-amber-400 font-bold">
                            {activeProjectModal.codigoPrancha}
                          </span>
                          <span className="text-slate-300">• {activeProjectModal.ambiente}</span>
                        </div>
                        <span className="text-muted-foreground text-[11px] font-mono">
                          Responsável Técnico: {activeProjectModal.responsavelTecnico} (
                          {activeProjectModal.numCREA})
                        </span>
                      </div>
                    </div>

                    {/* QUICK ACTION: CHANGE APPROVAL STATUS */}
                    <div className="p-4 rounded-2xl bg-slate-900/80 border border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                          Alterar Status de Aprovação Técnica
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          Atualizações de status são sincronizadas com a equipe de engenharia e
                          registradas no diário.
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        {(
                          [
                            "Aprovado para Execução",
                            "Aprovado com Ressalvas",
                            "Pendente de Aprovação",
                            "Rejeitado / Revisar",
                          ] as ApprovalStatus[]
                        ).map((st) => (
                          <Button
                            key={st}
                            variant={
                              activeProjectModal.statusAprovacao === st ? "default" : "outline"
                            }
                            size="sm"
                            onClick={() => handleUpdateApprovalStatus(st)}
                            className={`rounded-xl text-[11px] h-8 cursor-pointer ${
                              activeProjectModal.statusAprovacao === st
                                ? "bg-amber-500 text-slate-950 font-bold"
                                : "border-border/60 text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {st}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: HISTÓRICO DE VERSÕES */}
                {activeModalTab === "versionHistory" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border/40 pb-3">
                      <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                        <History className="h-4 w-4 text-amber-500" />
                        Histórico de Emissões & Revisões de Prancha
                      </h4>
                      <span className="text-xs text-muted-foreground font-mono">
                        Versão atual em uso no canteiro:{" "}
                        <strong className="text-amber-400">{activeProjectModal.versaoAtual}</strong>
                      </span>
                    </div>

                    <div className="space-y-3">
                      {activeProjectModal.historicoVersoes.map((vh, idx) => (
                        <div
                          key={vh.versao}
                          className={`p-4 rounded-2xl border transition-all ${
                            idx === 0
                              ? "bg-amber-500/10 border-amber-500/40"
                              : "bg-slate-900/60 border-border/50"
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/30 pb-2 mb-2">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-sm font-bold text-amber-400">
                                {vh.versao}
                              </span>
                              {idx === 0 && (
                                <Badge className="bg-amber-500 text-slate-950 font-bold text-[10px]">
                                  Versão Vigente
                                </Badge>
                              )}
                              <span className="text-xs text-muted-foreground font-mono">
                                {vh.data}
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              {getApprovalBadge(vh.statusAprovacao)}
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                  toast.info(`Baixando revisão ${vh.versao} (${vh.tamanho})...`)
                                }
                                className="h-7 text-xs text-amber-500 gap-1"
                              >
                                <Download className="h-3 w-3" /> {vh.tamanho}
                              </Button>
                            </div>
                          </div>

                          <p className="text-xs text-foreground/90 leading-relaxed mb-2">
                            <strong>Notas de Revisão:</strong> {vh.notasRevisao}
                          </p>

                          <div className="flex items-center justify-between text-[11px] text-muted-foreground font-mono">
                            <span>Autor da Revisão: {vh.autor}</span>
                            <span>Formato: {vh.formato}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 3: COMENTÁRIOS E ANOTAÇÕES NA PRANCHA */}
                {activeModalTab === "comments" && (
                  <div className="space-y-6">
                    {/* Add Comment Box */}
                    <div className="p-4 rounded-2xl bg-slate-900 border border-border/60 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                        <MessageSquare className="h-4 w-4" /> Registrar Anotação na Prancha
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2 space-y-1">
                          <label className="text-[11px] text-muted-foreground">
                            Descrição do Comentário / Ajuste Necessário
                          </label>
                          <Input
                            type="text"
                            placeholder="Ex: Verificar interferência do pilar P04 com tubulação de esgoto..."
                            value={newCommentText}
                            onChange={(e) => setNewCommentText(e.target.value)}
                            className="h-9 text-xs rounded-xl bg-background/80 border-border/60"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[11px] text-muted-foreground">
                            Referência na Prancha (Opcional)
                          </label>
                          <Input
                            type="text"
                            placeholder="Ex: Detalhe B-B, Cota 2.40m"
                            value={newPranchaRef}
                            onChange={(e) => setNewPranchaRef(e.target.value)}
                            className="h-9 text-xs rounded-xl bg-background/80 border-border/60"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <Button
                          size="sm"
                          onClick={handleAddComment}
                          className="rounded-xl h-9 text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 gap-1.5 cursor-pointer"
                        >
                          <Send className="h-3.5 w-3.5" /> Adicionar Anotação
                        </Button>
                      </div>
                    </div>

                    {/* Comments List */}
                    <div className="space-y-3">
                      {activeProjectModal.comentarios.length === 0 ? (
                        <p className="text-xs text-muted-foreground text-center py-8 italic">
                          Nenhum comentário registrado nesta prancha ainda.
                        </p>
                      ) : (
                        activeProjectModal.comentarios.map((cm) => (
                          <div
                            key={cm.id}
                            className={`p-4 rounded-2xl border transition-all space-y-2 ${
                              cm.resolvido
                                ? "bg-emerald-500/5 border-emerald-500/20 opacity-80"
                                : "bg-slate-900/80 border-border/60"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 border-b border-border/30 pb-2">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-foreground">
                                  {cm.autor}
                                </span>
                                <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md">
                                  {cm.cargo}
                                </span>
                                {cm.pranchaRef && (
                                  <Badge
                                    variant="outline"
                                    className="text-[10px] text-muted-foreground"
                                  >
                                    📍 {cm.pranchaRef}
                                  </Badge>
                                )}
                              </div>

                              <div className="flex items-center gap-2">
                                <span className="text-[10px] text-muted-foreground font-mono">
                                  {cm.data}
                                </span>

                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleToggleResolveComment(cm.id)}
                                  className={`h-7 text-[11px] gap-1 cursor-pointer ${
                                    cm.resolvido
                                      ? "text-emerald-400 hover:text-emerald-300"
                                      : "text-muted-foreground hover:text-emerald-400"
                                  }`}
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  {cm.resolvido ? "Resolvido" : "Marcar como Resolvido"}
                                </Button>
                              </div>
                            </div>

                            <p className="text-xs text-foreground/90 leading-relaxed">{cm.texto}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* TAB 4: FICHA TÉCNICA E ART */}
                {activeModalTab === "audit" && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-slate-900 border border-border/60 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4" /> Ficha Técnica do Projeto &
                        Responsabilidade CREA/CAU
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        <div className="space-y-1">
                          <span className="text-muted-foreground">Responsável Técnico:</span>
                          <p className="font-bold text-foreground">
                            {activeProjectModal.responsavelTecnico}
                          </p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-muted-foreground">
                            Registro Profissional CREA/CAU:
                          </span>
                          <p className="font-mono text-amber-400 font-bold">
                            {activeProjectModal.numCREA}
                          </p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-muted-foreground">
                            Autor da Modelagem / Prancha:
                          </span>
                          <p className="font-bold text-foreground">{activeProjectModal.autor}</p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-muted-foreground">Ambiente / Localização:</span>
                          <p className="font-bold text-foreground">{activeProjectModal.ambiente}</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-2">
                      <span className="font-bold text-amber-400 uppercase tracking-wider">
                        Aviso de Conformidade Técnica BIM
                      </span>
                      <p className="text-muted-foreground leading-relaxed">
                        Este arquivo passou pelo protocolo de verificação de compatibilização
                        geométrica sem conflitos críticos detectados. As pranchas em PDF/DWG
                        constituem documento oficial para acompanhamento em obra.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* UPLOAD NEW PROJECT MODAL */}
      <Dialog open={isUploadModalOpen} onOpenChange={setIsUploadModalOpen}>
        <DialogContent className="max-w-xl bg-slate-950/95 backdrop-blur-xl border-border/80 text-foreground p-6 rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-base font-bold text-foreground flex items-center gap-2">
              <Plus className="h-5 w-5 text-amber-500" /> Publicar Novo Projeto / Prancha Executiva
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 pt-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-muted-foreground">
                Título do Projeto / Prancha
              </label>
              <Input
                type="text"
                placeholder="Ex: Planta de Iluminação do Living com Detalhe de Sanca..."
                value={uploadTitulo}
                onChange={(e) => setUploadTitulo(e.target.value)}
                className="h-9 text-xs bg-background/80"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground">
                  Código da Prancha
                </label>
                <Input
                  type="text"
                  placeholder="Ex: ARQ-DET-005"
                  value={uploadCodigo}
                  onChange={(e) => setUploadCodigo(e.target.value)}
                  className="h-9 text-xs bg-background/80 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground">
                  Formato do Arquivo
                </label>
                <select
                  value={uploadFormato}
                  onChange={(e) => setUploadFormato(e.target.value as FileFormat)}
                  className="w-full text-xs h-9 rounded-xl bg-background/80 border border-border/60 px-2 text-foreground"
                >
                  <option value="PDF">PDF (Prancha 2D)</option>
                  <option value="DWG">DWG (AutoCAD)</option>
                  <option value="IFC">IFC (Modelo BIM 3D)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground">Disciplina</label>
                <select
                  value={uploadDisciplina}
                  onChange={(e) => setUploadDisciplina(e.target.value as ProjectDiscipline)}
                  className="w-full text-xs h-9 rounded-xl bg-background/80 border border-border/60 px-2 text-foreground"
                >
                  {DISCIPLINES_CONFIG.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.nome}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground">Ambiente</label>
                <Input
                  type="text"
                  placeholder="Ex: Térreo / Cozinha"
                  value={uploadAmbiente}
                  onChange={(e) => setUploadAmbiente(e.target.value)}
                  className="h-9 text-xs bg-background/80"
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-dashed border-amber-500/40 bg-amber-500/5 text-center space-y-2 cursor-pointer hover:bg-amber-500/10 transition-colors">
              <Paperclip className="h-6 w-6 text-amber-500 mx-auto" />
              <p className="text-xs font-bold text-foreground">
                Clique para selecionar o arquivo CAD / PDF / IFC
              </p>
              <p className="text-[11px] text-muted-foreground">
                Suporta arquivos de até 500 MB com hash de verificação técnica
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsUploadModalOpen(false)}
                className="rounded-xl h-9 text-xs"
              >
                Cancelar
              </Button>
              <Button
                size="sm"
                onClick={handleCreateProject}
                className="rounded-xl h-9 text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950"
              >
                Publicar Projeto
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}
