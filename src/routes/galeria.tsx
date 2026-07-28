import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo, useRef, useEffect } from "react";
import { GlassCard, PageShell } from "@/components/page-shell";
import { KpiCard } from "@/components/design-system/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  Camera,
  Video,
  Plane,
  Clock,
  Search,
  Filter,
  Sliders,
  Sparkles,
  Download,
  Share2,
  Heart,
  Maximize2,
  Layers,
  Home,
  Utensils,
  BedDouble,
  Bath,
  Car,
  Flame,
  Waves,
  Trees,
  Truck,
  Calendar,
  CheckCircle2,
  Play,
  Pause,
  RotateCcw,
  Eye,
  SlidersHorizontal,
  Plus,
  Tag,
  User,
  Info,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  Film,
  Compass,
  MapPin,
  Sparkle,
  Radio,
  Tv,
  ArrowRight,
  FileCheck,
  Check,
  X,
} from "lucide-react";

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

export const Route = createFileRoute("/galeria")({
  head: () => ({
    meta: [
      { title: "Galeria Premium 4K · Obralux SaaS" },
      {
        name: "description",
        content:
          "Galeria visual inteligente de obra com organização automática por etapa, ambiente, data, fornecedor e status (antes, durante, depois). Inclui comparador slider, time-lapse 24/7, vídeos de vistoria e voos de drone 4K.",
      },
      { property: "og:title", content: "Galeria Premium 4K · Obralux SaaS" },
      {
        property: "og:description",
        content:
          "Acompanhamento fotográfico e em vídeo de alta precisão com IA de organização automática.",
      },
    ],
  }),
  component: GaleriaPremiumPage,
});

// TYPES
export type MediaCategory = "all" | "photo" | "video" | "drone" | "timelapse";
export type EvolutionStatus = "all" | "Antes" | "Durante" | "Depois";

export interface GalleryMediaItem {
  id: string;
  type: "photo" | "video" | "drone" | "timelapse";
  title: string;
  url: string;
  thumbnailUrl?: string;
  videoUrl?: string;
  ambiente: string;
  etapa: string;
  data: string;
  fornecedor: string;
  statusFase: "Antes" | "Durante" | "Depois";
  autor: string;
  tags: string[];
  descricao: string;
  altitude?: string;
  resolucao: string;
  duracao?: string;
  favorito: boolean;
  gpsCoords?: string;
  isoCam?: string;
}

export interface BeforeAfterPair {
  id: string;
  ambiente: string;
  etapa: string;
  titulo: string;
  antesUrl: string;
  antesData: string;
  antesDescricao: string;
  depoisUrl: string;
  depoisData: string;
  depoisDescricao: string;
  fornecedor: string;
}

export interface TimelapseCamera {
  id: string;
  nome: string;
  localizacao: string;
  status: "Ao Vivo 24/7" | "Ativo";
  framesTotal: number;
  temperaturaAtual: string;
  faseObra: string;
  posterUrl: string;
  frames: {
    timestamp: string;
    url: string;
    fase: string;
    clima: string;
  }[];
}

// SEED MEDIA DATABASE
const INITIAL_GALLERY_MEDIA: GalleryMediaItem[] = [
  {
    id: "m-1",
    type: "photo",
    title: "Living Integrado - Porcelanato Calacatta 120x120",
    url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&auto=format&fit=crop&q=80",
    ambiente: "Sala de Estar & Jantar",
    etapa: "Revestimentos",
    data: "2026-07-24",
    fornecedor: "Portobello Shop",
    statusFase: "Depois",
    autor: "Eng. Ricardo Maia",
    tags: ["Porcelanato", "Portobello", "120x120", "Living", "Brilho Aveludado"],
    descricao:
      "Assentamento final do porcelanato grande formato Calacatta com rejunte epóxi nobre.",
    resolucao: "4K UHD 3840x2160",
    favorito: true,
    isoCam: "Sony A7IV · 24mm f/2.8 · ISO 100",
  },
  {
    id: "m-2",
    type: "photo",
    title: "Living Bruto - Contra-Piso Autonivelante e Tubulações",
    url: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?w=1200&auto=format&fit=crop&q=80",
    ambiente: "Sala de Estar & Jantar",
    etapa: "Fundação & Alvenaria",
    data: "2026-05-10",
    fornecedor: "Mestre Reinaldo",
    statusFase: "Antes",
    autor: "Mestre Reinaldo",
    tags: ["Contra-Piso", "Tubulações", "Estrutura", "Alvenaria"],
    descricao:
      "Fase de contra-piso bruto autonivelante antes da aplicação das peças de piso nobre.",
    resolucao: "HD 1920x1080",
    favorito: false,
    isoCam: "iPhone 15 Pro · 13mm f/2.2",
  },
  {
    id: "m-3",
    type: "photo",
    title: "Montagem do Painel Ripado Cumaru na TV",
    url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&auto=format&fit=crop&q=80",
    ambiente: "Sala de Estar & Jantar",
    etapa: "Marcenaria",
    data: "2026-07-20",
    fornecedor: "Marcenaria Cumaru",
    statusFase: "Durante",
    autor: "Arq. Juliana Silva",
    tags: ["Marcenaria", "Freijó", "Painel Ripado", "Iluminação LED"],
    descricao:
      "Ajuste milimétrico das ripas de Freijó com canaleta ocultante para fiação de automação.",
    resolucao: "4K UHD 3840x2160",
    favorito: true,
    isoCam: "Canon EOS R5 · 50mm f/1.8",
  },
  {
    id: "m-4",
    type: "photo",
    title: "Bancada e Ilha Central Quartzo Calacatta Gold",
    url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1200&auto=format&fit=crop&q=80",
    ambiente: "Cozinha & Ilha",
    etapa: "Revestimentos",
    data: "2026-07-22",
    fornecedor: "Marmoraria Elite",
    statusFase: "Depois",
    autor: "Eng. Ricardo Maia",
    tags: ["Quartzo", "Calacatta Gold", "Bancada", "Franke", "Ilha Gourmet"],
    descricao:
      "Marmoreio impecável com cuba de inox undermount escovada e torneira monocomando Deca.",
    resolucao: "4K UHD 3840x2160",
    favorito: true,
    isoCam: "Sony A7IV · 35mm f/2.0",
  },
  {
    id: "m-5",
    type: "photo",
    title: "Instalação de Pontos de Água e Gás da Cozinha",
    url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&auto=format&fit=crop&q=80",
    ambiente: "Cozinha & Ilha",
    etapa: "Elétrica & Hidráulica",
    data: "2026-05-25",
    fornecedor: "Encanador Mario",
    statusFase: "Durante",
    autor: "Mestre Reinaldo",
    tags: ["Hidráulica", "Tubulações Tigre", "Instalações", "Gás"],
    descricao: "Teste de estanqueidade e posicionamento das esperas para lava-louças e triturador.",
    resolucao: "4K UHD 3840x2160",
    favorito: false,
    isoCam: "Galaxy S24 Ultra · 23mm",
  },
  {
    id: "m-6",
    type: "photo",
    title: "Piscina Aquecida em Pedra Hijau Vulcânica 10x10",
    url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1200&auto=format&fit=crop&q=80",
    ambiente: "Piscina Aquecida",
    etapa: "Revestimentos",
    data: "2026-07-25",
    fornecedor: "Palimanan",
    statusFase: "Depois",
    autor: "Eng. Ricardo Maia",
    tags: ["Piscina", "Hijau", "Palimanan", "Borda Infinita", "Verde Vulcânico"],
    descricao: "Pedra vulcânica natural da Indonésia assentada na prainha e espelho d'água.",
    resolucao: "4K UHD 3840x2160",
    favorito: true,
    isoCam: "Sony A7IV · 16-35mm f/4",
  },
  {
    id: "m-7",
    type: "photo",
    title: "Concretagem Estrutural da Caixa da Piscina",
    url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&auto=format&fit=crop&q=80",
    ambiente: "Piscina Aquecida",
    etapa: "Estrutura",
    data: "2026-04-18",
    fornecedor: "Concrepiscina",
    statusFase: "Antes",
    autor: "Mestre Reinaldo",
    tags: ["Concretagem", "Vigas", "Armação", "Impermeabilização"],
    descricao: "Aplicação de concreto armado projetado e armaduras de aço Gerdau 12.5mm.",
    resolucao: "HD 1920x1080",
    favorito: false,
    isoCam: "iPhone 14 Pro",
  },
  {
    id: "m-8",
    type: "drone",
    title: "Voo Ortogonal 4K - Visão Geral do Canteiro Alphaville",
    url: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1200&auto=format&fit=crop&q=80",
    ambiente: "Fachada / Externa",
    etapa: "Visão Geral",
    data: "2026-07-26",
    fornecedor: "Piloto Drone SP",
    statusFase: "Durante",
    autor: "Piloto Drone SP",
    tags: ["Drone 4K", "Ortofoto", "Telhado", "Piscina", "Topografia"],
    descricao:
      "Mapeamento aéreo de alta resolução demonstrando avanço de 88% no fechamento superior.",
    altitude: "60 metros",
    resolucao: "4K RAW 3840x2160",
    favorito: true,
    gpsCoords: "23°30'12.4\"S 46°52'08.1\"W",
  },
  {
    id: "m-9",
    type: "drone",
    title: "Voo Panorâmico 360° - Cobertura & Paisagismo",
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=80",
    ambiente: "Jardim & Paisagismo",
    etapa: "Paisagismo",
    data: "2026-07-23",
    fornecedor: "Piloto Drone SP",
    statusFase: "Durante",
    autor: "Piloto Drone SP",
    tags: ["Drone 4K", "360°", "Paisagismo", "Fachada"],
    descricao: "Inspeção aérea da drenagem periférica e demarcação de canteiros para plantio.",
    altitude: "45 metros",
    resolucao: "6K ProRES 6016x3200",
    favorito: false,
    gpsCoords: "23°30'12.8\"S 46°52'07.9\"W",
  },
  {
    id: "m-10",
    type: "video",
    title: "Vistoria Técnica de Esquadrias & Fechamento Glass",
    url: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=1200&auto=format&fit=crop&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    ambiente: "Área Gourmet",
    etapa: "Gesso & Iluminação",
    data: "2026-07-21",
    fornecedor: "Scheer Churrasqueiras",
    statusFase: "Durante",
    autor: "Eng. Ricardo Maia",
    tags: ["Vídeo Vistoria", "Parrilla", "Exaustão Inox", "Vidros Reiki"],
    descricao:
      "Relatório em vídeo demonstrando a rotação de exaustor de exaustão e trilhos de alumínio.",
    duracao: "02:45 min",
    resolucao: "4K 60fps",
    favorito: true,
  },
  {
    id: "m-11",
    type: "video",
    title: "Teste de Iluminação Cenográfica e Automação Lutron",
    url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&auto=format&fit=crop&q=80",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    ambiente: "Suíte Master",
    etapa: "Gesso & Iluminação",
    data: "2026-07-19",
    fornecedor: "Eletricista Viana",
    statusFase: "Depois",
    autor: "Arq. Juliana Silva",
    tags: ["Automação", "Lutron", "Cenas de Luz", "Suíte Master"],
    descricao:
      "Demonstração prática das cenas de luz indireta, fita LED warm 2700K e cortineiro automatizado.",
    duracao: "01:30 min",
    resolucao: "4K 60fps",
    favorito: true,
  },
  {
    id: "m-12",
    type: "photo",
    title: "Suíte Master com Piso Vinílico Tarkett Amadeirado",
    url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&auto=format&fit=crop&q=80",
    ambiente: "Suíte Master",
    etapa: "Revestimentos",
    data: "2026-07-21",
    fornecedor: "Tarkett",
    statusFase: "Depois",
    autor: "Eng. Ricardo Maia",
    tags: ["Tarkett", "Piso Vinílico", "Conforto Acústico", "Suíte"],
    descricao: "Piso vinílico de alta resistência acústica instalado sobre manta de amortecimento.",
    resolucao: "4K UHD 3840x2160",
    favorito: false,
    isoCam: "Sony A7IV · 28mm f/2.8",
  },
  {
    id: "m-13",
    type: "photo",
    title: "Garagem EV com Piso Epóxi e Wallbox 22kW",
    url: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=1200&auto=format&fit=crop&q=80",
    ambiente: "Garagem EV",
    etapa: "Acabamentos",
    data: "2026-07-15",
    fornecedor: "EV Charge Solutions",
    statusFase: "Depois",
    autor: "Eng. Ricardo Maia",
    tags: ["Wallbox", "Piso Epóxi", "Volvo 22kW", "Garagem"],
    descricao:
      "Finalização do piso autonivelante com resina epóxi cinza e instalação do carregador EV.",
    resolucao: "4K UHD 3840x2160",
    favorito: true,
  },
  {
    id: "m-14",
    type: "photo",
    title: "Sistema de Irrigação Automatizada RainBird",
    url: "https://images.unsplash.com/photo-1558904541-efa8c1968332?w=1200&auto=format&fit=crop&q=80",
    ambiente: "Jardim & Paisagismo",
    etapa: "Paisagismo",
    data: "2026-07-24",
    fornecedor: "RainBird",
    statusFase: "Durante",
    autor: "Mestre Reinaldo",
    tags: ["RainBird", "Irrigação", "Jardim", "Sensor Chuva"],
    descricao:
      "Instalação de solenoides e aspersores emergentes operados via Wi-Fi pelo aplicativo.",
    resolucao: "4K UHD 3840x2160",
    favorito: false,
  },
];

// SEED BEFORE / AFTER COMPARISON PAIRS
const BEFORE_AFTER_PAIRS: BeforeAfterPair[] = [
  {
    id: "ba-1",
    ambiente: "Sala de Estar & Jantar",
    etapa: "Revestimentos & Marcenaria",
    titulo: "Transformação do Living Principal",
    antesUrl:
      "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?w=1200&auto=format&fit=crop&q=80",
    antesData: "10 de Maio de 2026",
    antesDescricao: "Contra-piso bruto com fiadas de alvenaria e infraestrutura elétrica exposta.",
    depoisUrl:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&auto=format&fit=crop&q=80",
    depoisData: "24 de Julho de 2026",
    depoisDescricao:
      "Porcelanato Portobello 120x120 Calacatta, painel ripado Freijó e iluminação técnica.",
    fornecedor: "Portobello & Marcenaria Cumaru",
  },
  {
    id: "ba-2",
    ambiente: "Cozinha & Ilha Gourmet",
    etapa: "Marmoraria & Eletros",
    titulo: "Evolução da Ilha Central Gourmet",
    antesUrl:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&auto=format&fit=crop&q=80",
    antesData: "25 de Maio de 2026",
    antesDescricao: "Tubulações de esgoto e água expostas na alvenaria sem revestimento.",
    depoisUrl:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1200&auto=format&fit=crop&q=80",
    depoisData: "22 de Julho de 2026",
    depoisDescricao: "Ilha em Quartzo Calacatta Gold com metais Deca e marcenaria sob medida.",
    fornecedor: "Marmoraria Elite & Franke",
  },
  {
    id: "ba-3",
    ambiente: "Piscina Aquecida",
    etapa: "Estrutura vs. Revestimento Hijau",
    titulo: "Escavação Bruta para Espelho d'Água Hijau",
    antesUrl:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&auto=format&fit=crop&q=80",
    antesData: "18 de Abril de 2026",
    antesDescricao: "Escavação mecânica, caixaria de madeira e armações de aço bruto.",
    depoisUrl:
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1200&auto=format&fit=crop&q=80",
    depoisData: "25 de Julho de 2026",
    depoisDescricao:
      "Revestimento em Pedra Hijau Vulcânica 10x10 com borda infinita e deck de madeira.",
    fornecedor: "Palimanan Revestimentos",
  },
  {
    id: "ba-4",
    ambiente: "Garagem EV",
    etapa: "Concreto vs. Piso Epóxi & Wallbox",
    titulo: "Garagem Convencional para Estação EV",
    antesUrl:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&auto=format&fit=crop&q=80",
    antesData: "05 de Maio de 2026",
    antesDescricao: "Piso em concreto rústico e paredes sem emboço.",
    depoisUrl:
      "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=1200&auto=format&fit=crop&q=80",
    depoisData: "15 de Julho de 2026",
    depoisDescricao: "Piso autonivelante epóxi alto brilho e estação de recarga rápida Volvo 22kW.",
    fornecedor: "EV Charge Solutions",
  },
];

// TIMELAPSE CAMERAS SEED
const TIMELAPSE_CAMERAS: TimelapseCamera[] = [
  {
    id: "cam-1",
    nome: "Câmera 01 · Fachada Principal & Acesso",
    localizacao: "Acesso Norte - Lote 14",
    status: "Ao Vivo 24/7",
    framesTotal: 1840,
    temperaturaAtual: "24°C",
    faseObra: "Acabamentos Externos",
    posterUrl:
      "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&auto=format&fit=crop&q=80",
    frames: [
      {
        timestamp: "01/04/2026 09:00",
        url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&auto=format&fit=crop&q=80",
        fase: "Terraplenagem",
        clima: "Ensolarado",
      },
      {
        timestamp: "01/05/2026 10:30",
        url: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?w=800&auto=format&fit=crop&q=80",
        fase: "Estrutura",
        clima: "Parcialmente Nublado",
      },
      {
        timestamp: "01/06/2026 14:15",
        url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80",
        fase: "Alvenaria",
        clima: "Ensolarado",
      },
      {
        timestamp: "01/07/2026 11:00",
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=80",
        fase: "Telhado & Vidros",
        clima: "Céu Limpo",
      },
      {
        timestamp: "27/07/2026 16:45",
        url: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&auto=format&fit=crop&q=80",
        fase: "Acabamentos",
        clima: "Ensolarado",
      },
    ],
  },
  {
    id: "cam-2",
    nome: "Câmera 02 · Living, Cozinha & Ilha",
    localizacao: "Térreo - Ponto Central",
    status: "Ao Vivo 24/7",
    framesTotal: 2420,
    temperaturaAtual: "22°C (Ar condicionado)",
    faseObra: "Marcenaria Finas",
    posterUrl:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&auto=format&fit=crop&q=80",
    frames: [
      {
        timestamp: "10/05/2026 08:30",
        url: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?w=800&auto=format&fit=crop&q=80",
        fase: "Contra-piso",
        clima: "Interno",
      },
      {
        timestamp: "15/06/2026 11:20",
        url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&auto=format&fit=crop&q=80",
        fase: "Gesso Tabica",
        clima: "Interno",
      },
      {
        timestamp: "20/07/2026 15:00",
        url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80",
        fase: "Bancada Quartzo",
        clima: "Interno",
      },
      {
        timestamp: "27/07/2026 17:30",
        url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&auto=format&fit=crop&q=80",
        fase: "Marcenaria Final",
        clima: "Interno",
      },
    ],
  },
  {
    id: "cam-3",
    nome: "Câmera 03 · Área Externa, Piscina & Deck",
    localizacao: "Deck Exerior Sul",
    status: "Ao Vivo 24/7",
    framesTotal: 1590,
    temperaturaAtual: "26°C",
    faseObra: "Lazer e Pedras",
    posterUrl:
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&auto=format&fit=crop&q=80",
    frames: [
      {
        timestamp: "18/04/2026 07:45",
        url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&auto=format&fit=crop&q=80",
        fase: "Escavação",
        clima: "Ensolarado",
      },
      {
        timestamp: "02/06/2026 12:00",
        url: "https://images.unsplash.com/photo-1558904541-efa8c1968332?w=800&auto=format&fit=crop&q=80",
        fase: "Impermeabilização",
        clima: "Ensolarado",
      },
      {
        timestamp: "25/07/2026 14:20",
        url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&auto=format&fit=crop&q=80",
        fase: "Assentamento Hijau",
        clima: "Agradável",
      },
    ],
  },
];

export function GaleriaPremiumPage() {
  const [mediaList, setMediaList] = useState<GalleryMediaItem[]>(INITIAL_GALLERY_MEDIA);
  const [beforeAfterPairs] = useState<BeforeAfterPair[]>(BEFORE_AFTER_PAIRS);

  // SEARCH & MAIN FILTERS
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<MediaCategory>("all");
  const [selectedEtapa, setSelectedEtapa] = useState<string>("all");
  const [selectedAmbiente, setSelectedAmbiente] = useState<string>("all");
  const [selectedFornecedor, setSelectedFornecedor] = useState<string>("all");
  const [selectedEvolucao, setSelectedEvolucao] = useState<EvolutionStatus>("all");
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  // VIEW MODES (GRID, SLIDER, TIMELAPSE, VIDEOS, DRONE)
  const [activeTab, setActiveTab] = useState<"grid" | "slider" | "timelapse" | "videos" | "drone">(
    "grid",
  );

  // BEFORE & AFTER SLIDER CONTROLS
  const [activePairIndex, setActivePairIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDraggingSlider, setIsDraggingSlider] = useState(false);
  const sliderContainerRef = useRef<HTMLDivElement | null>(null);

  // TIMELAPSE CONTROLS
  const [activeCameraId, setActiveCameraId] = useState<string>("cam-1");
  const [currentFrameIndex, setCurrentFrameIndex] = useState<number>(0);
  const [isPlayingTimelapse, setIsPlayingTimelapse] = useState<boolean>(false);
  const [timelapseSpeed, setTimelapseSpeed] = useState<number>(1000); // ms per frame

  // MODALS
  const [activeMediaModal, setActiveMediaModal] = useState<GalleryMediaItem | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // NEW MEDIA FORM STATE
  const [newTitle, setNewTitle] = useState("");
  const [newAmbiente, setNewAmbiente] = useState("Sala de Estar & Jantar");
  const [newEtapa, setNewEtapa] = useState("Revestimentos");
  const [newFornecedor, setNewFornecedor] = useState("Portobello Shop");
  const [newEvolucao, setNewEvolucao] = useState<"Antes" | "Durante" | "Depois">("Durante");
  const [newType, setNewType] = useState<"photo" | "video" | "drone">("photo");
  const [newUrl, setNewUrl] = useState(
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&auto=format&fit=crop&q=80",
  );

  // UNIQUE LISTS FOR FILTERS
  const etapasList = useMemo(() => {
    const set = new Set(mediaList.map((m) => m.etapa));
    return Array.from(set);
  }, [mediaList]);

  const ambientesList = useMemo(() => {
    const set = new Set(mediaList.map((m) => m.ambiente));
    return Array.from(set);
  }, [mediaList]);

  const fornecedoresList = useMemo(() => {
    const set = new Set(mediaList.map((m) => m.fornecedor));
    return Array.from(set);
  }, [mediaList]);

  // FILTERED MEDIA CALCULATION
  const filteredMedia = useMemo(() => {
    return mediaList.filter((item) => {
      // Type Filter
      if (selectedType !== "all" && item.type !== selectedType) return false;

      // Etapa Filter
      if (selectedEtapa !== "all" && item.etapa !== selectedEtapa) return false;

      // Ambiente Filter
      if (selectedAmbiente !== "all" && item.ambiente !== selectedAmbiente) return false;

      // Fornecedor Filter
      if (selectedFornecedor !== "all" && item.fornecedor !== selectedFornecedor) return false;

      // Evolucao Filter
      if (selectedEvolucao !== "all" && item.statusFase !== selectedEvolucao) return false;

      // Favorites Filter
      if (onlyFavorites && !item.favorito) return false;

      // Search Query
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesAmbiente = item.ambiente.toLowerCase().includes(q);
        const matchesEtapa = item.etapa.toLowerCase().includes(q);
        const matchesFornecedor = item.fornecedor.toLowerCase().includes(q);
        const matchesAutor = item.autor.toLowerCase().includes(q);
        const matchesTags = item.tags.some((t) => t.toLowerCase().includes(q));
        const matchesDesc = item.descricao.toLowerCase().includes(q);
        return (
          matchesTitle ||
          matchesAmbiente ||
          matchesEtapa ||
          matchesFornecedor ||
          matchesAutor ||
          matchesTags ||
          matchesDesc
        );
      }

      return true;
    });
  }, [
    mediaList,
    selectedType,
    selectedEtapa,
    selectedAmbiente,
    selectedFornecedor,
    selectedEvolucao,
    onlyFavorites,
    searchQuery,
  ]);

  // TOGGLE FAVORITE HANDLER
  const toggleFavorite = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setMediaList((prev) => prev.map((m) => (m.id === id ? { ...m, favorito: !m.favorito } : m)));
    toast.success("Status de favorito atualizado!");
  };

  // BEFORE AFTER SLIDER MOUSE / TOUCH DRAG
  const handleSliderMove = (clientX: number) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (isDraggingSlider) handleSliderMove(e.clientX);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (isDraggingSlider && e.touches[0]) handleSliderMove(e.touches[0].clientX);
    };
    const onMouseUp = () => setIsDraggingSlider(false);

    if (isDraggingSlider) {
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("touchmove", onTouchMove);
      window.addEventListener("mouseup", onMouseUp);
      window.addEventListener("touchend", onMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchend", onMouseUp);
    };
  }, [isDraggingSlider]);

  // TIMELAPSE AUTOMATIC INTERVAL
  const activeCamera = useMemo(() => {
    return TIMELAPSE_CAMERAS.find((c) => c.id === activeCameraId) || TIMELAPSE_CAMERAS[0];
  }, [activeCameraId]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlayingTimelapse) {
      interval = setInterval(() => {
        setCurrentFrameIndex((prev) => (prev + 1) % activeCamera.frames.length);
      }, timelapseSpeed);
    }
    return () => clearInterval(interval);
  }, [isPlayingTimelapse, timelapseSpeed, activeCamera]);

  // HANDLE ADD NEW MEDIA
  const handleCreateMedia = () => {
    if (!newTitle.trim()) {
      toast.error("Insira o título do registro de mídia.");
      return;
    }

    const item: GalleryMediaItem = {
      id: `m-${Date.now()}`,
      type: newType,
      title: newTitle,
      url: newUrl,
      ambiente: newAmbiente,
      etapa: newEtapa,
      data: new Date().toISOString().split("T")[0],
      fornecedor: newFornecedor,
      statusFase: newEvolucao,
      autor: "Eng. Ricardo Maia",
      tags: ["Upload IA", newAmbiente, newEtapa, newEvolucao],
      descricao: `Mídia catalogada em ${formatDateBR(new Date().toISOString().split("T")[0])}.`,
      resolucao: "4K UHD 3840x2160",
      favorito: true,
      isoCam: "Câmera do Dispositivo · Mídia Registrada",
    };

    setMediaList((prev) => [item, ...prev]);
    setIsUploadModalOpen(false);
    setNewTitle("");
    toast.success("Nova mídia adicionada e categorizada automaticamente por IA!");
  };

  const currentPair = beforeAfterPairs[activePairIndex];

  return (
    <PageShell
      title="Galeria Premium 4K · Organização Automática"
      subtitle="Catálogo visual inteligente sincronizado com o canteiro. Filtre por etapa, ambiente, fornecedor e evolução (antes/durante/depois) ou explore comparadores e drones."
      actions={
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              toast.info("Gerando relatório fotográfico técnico em PDF HD...");
              setTimeout(() => {
                toast.success("Relatório Fotográfico de Obra em PDF gerado!");
              }, 1200);
            }}
            className="rounded-xl h-9 text-xs gap-1.5 border-border/60 hover:bg-muted/40 cursor-pointer"
          >
            <Download className="h-4 w-4 text-amber-500" /> Baixar Dossiê PDF
          </Button>

          <Button
            size="sm"
            onClick={() => setIsUploadModalOpen(true)}
            className="rounded-xl h-9 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm gap-1.5 cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Enviar Foto / Vídeo
          </Button>
        </div>
      }
    >
      {/* KPIS SUMMARY */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Total Registros 4K"
          value={`${mediaList.length} Arquivos`}
          sub={`${mediaList.filter((m) => m.type === "photo").length} fotos · ${mediaList.filter((m) => m.type === "video").length} vídeos · ${mediaList.filter((m) => m.type === "drone").length} drones`}
          icon={Camera}
          tone="gold"
        />
        <KpiCard
          label="Câmeras 24/7 Time-lapse"
          value="3 Câmeras"
          sub="Transmissão contínua em tempo real"
          icon={Tv}
          tone="emerald"
        />
        <KpiCard
          label="Fornecedores Mapeados"
          value={`${fornecedoresList.length} Fornecedores`}
          sub="Portobello, Marcenaria Cumaru, Marmoraria"
          icon={Truck}
          tone="gold"
        />
        <KpiCard
          label="Avanço Visual (Depois)"
          value={`${Math.round((mediaList.filter((m) => m.statusFase === "Depois").length / mediaList.length) * 100)}%`}
          sub="Mídias da fase final de acabamentos"
          icon={CheckCircle2}
          tone="emerald"
        />
      </div>

      {/* TOP NAVIGATION TABS (GRID, SLIDER, TIMELAPSE, VIDEOS, DRONE) */}
      <GlassCard className="p-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto p-1 bg-muted/30 rounded-2xl border border-border/50">
          {[
            {
              id: "grid",
              label: "Galeria Inteligente",
              icon: Layers,
              badge: `${filteredMedia.length}`,
            },
            {
              id: "slider",
              label: "Comparador Antes & Depois",
              icon: SlidersHorizontal,
              badge: "Slider",
            },
            { id: "timelapse", label: "Time-lapse & Câmeras 24/7", icon: Clock, badge: "Ao Vivo" },
            {
              id: "videos",
              label: "Vídeos & Diários",
              icon: Film,
              badge: `${mediaList.filter((m) => m.type === "video").length}`,
            },
            {
              id: "drone",
              label: "Voos de Drone 4K",
              icon: Plane,
              badge: `${mediaList.filter((m) => m.type === "drone").length}`,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() =>
                  setActiveTab(tab.id as "grid" | "slider" | "timelapse" | "videos" | "drone")
                }
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-amber-500 text-slate-950 shadow-md font-bold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
                <Badge
                  variant="outline"
                  className={`ml-1 text-[10px] px-1.5 py-0 rounded-md ${
                    isActive
                      ? "bg-slate-950/20 text-slate-950 border-slate-950/30"
                      : "bg-muted/50 text-muted-foreground border-border/50"
                  }`}
                >
                  {tab.badge}
                </Badge>
              </button>
            );
          })}
        </div>

        {/* Global Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Pesquisar por cômodo, fornecedor, tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-3 h-9 text-xs rounded-xl bg-background/60 border-border/60 focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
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
      </GlassCard>

      {/* TAB CONTENT 1: GALERIA INTELIGENTE (MULTI-FILTER GRID) */}
      {activeTab === "grid" && (
        <div className="space-y-6">
          {/* MULTI-FILTER CONTROL BAR */}
          <GlassCard className="p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-amber-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Filtros de Organização Automática
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>
                  Exibindo{" "}
                  <strong className="text-amber-500 font-mono">{filteredMedia.length}</strong> de{" "}
                  {mediaList.length} arquivos
                </span>
                {(selectedType !== "all" ||
                  selectedEtapa !== "all" ||
                  selectedAmbiente !== "all" ||
                  selectedFornecedor !== "all" ||
                  selectedEvolucao !== "all" ||
                  onlyFavorites) && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedType("all");
                      setSelectedEtapa("all");
                      setSelectedAmbiente("all");
                      setSelectedFornecedor("all");
                      setSelectedEvolucao("all");
                      setOnlyFavorites(false);
                      setSearchQuery("");
                      toast.info("Filtros redefinidos!");
                    }}
                    className="h-7 text-[11px] gap-1 text-amber-500 hover:text-amber-400 p-0 hover:bg-transparent"
                  >
                    <RotateCcw className="h-3 w-3" /> Limpar Filtros
                  </Button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {/* Filter 1: Evolução (Antes / Durante / Depois) */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-muted-foreground flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-amber-500" />
                  Evolução da Obra
                </label>
                <select
                  value={selectedEvolucao}
                  onChange={(e) => setSelectedEvolucao(e.target.value as EvolutionStatus)}
                  className="w-full text-xs h-9 rounded-xl bg-background/80 border border-border/60 px-2.5 text-foreground focus:outline-none focus:border-amber-500 cursor-pointer"
                >
                  <option value="all">Todas as Fases</option>
                  <option value="Antes">Antes (Bruto / Inicial)</option>
                  <option value="Durante">Durante a Execução</option>
                  <option value="Depois">Depois (Finalizado)</option>
                </select>
              </div>

              {/* Filter 2: Ambiente */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-muted-foreground flex items-center gap-1">
                  <Home className="h-3 w-3 text-amber-500" />
                  Ambiente
                </label>
                <select
                  value={selectedAmbiente}
                  onChange={(e) => setSelectedAmbiente(e.target.value)}
                  className="w-full text-xs h-9 rounded-xl bg-background/80 border border-border/60 px-2.5 text-foreground focus:outline-none focus:border-amber-500 cursor-pointer"
                >
                  <option value="all">Todos os Cômodos ({ambientesList.length})</option>
                  {ambientesList.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filter 3: Etapa */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-muted-foreground flex items-center gap-1">
                  <Layers className="h-3 w-3 text-amber-500" />
                  Etapa de Obra
                </label>
                <select
                  value={selectedEtapa}
                  onChange={(e) => setSelectedEtapa(e.target.value)}
                  className="w-full text-xs h-9 rounded-xl bg-background/80 border border-border/60 px-2.5 text-foreground focus:outline-none focus:border-amber-500 cursor-pointer"
                >
                  <option value="all">Todas as Etapas ({etapasList.length})</option>
                  {etapasList.map((et) => (
                    <option key={et} value={et}>
                      {et}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filter 4: Fornecedor */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-muted-foreground flex items-center gap-1">
                  <Truck className="h-3 w-3 text-amber-500" />
                  Fornecedor
                </label>
                <select
                  value={selectedFornecedor}
                  onChange={(e) => setSelectedFornecedor(e.target.value)}
                  className="w-full text-xs h-9 rounded-xl bg-background/80 border border-border/60 px-2.5 text-foreground focus:outline-none focus:border-amber-500 cursor-pointer"
                >
                  <option value="all">Todos os Fornecedores ({fornecedoresList.length})</option>
                  {fornecedoresList.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filter 5: Quick Favorite Toggle & Type Pills */}
              <div className="space-y-1 flex flex-col justify-end">
                <button
                  onClick={() => setOnlyFavorites(!onlyFavorites)}
                  className={`w-full h-9 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                    onlyFavorites
                      ? "bg-amber-500/20 text-amber-400 border-amber-500/40"
                      : "bg-background/60 text-muted-foreground border-border/60 hover:text-foreground"
                  }`}
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${onlyFavorites ? "fill-amber-400 text-amber-400" : ""}`}
                  />
                  {onlyFavorites ? "Apenas Favoritas ⭐" : "Filtrar Favoritas"}
                </button>
              </div>
            </div>
          </GlassCard>

          {/* GALLERY GRID DISCLOSURE */}
          {filteredMedia.length === 0 ? (
            <GlassCard className="p-12 text-center space-y-4">
              <Camera className="h-12 w-12 text-muted-foreground/40 mx-auto animate-bounce" />
              <h3 className="text-base font-bold text-foreground">
                Nenhuma mídia encontrada com os filtros selecionados
              </h3>
              <p className="text-xs text-muted-foreground max-w-md mx-auto">
                Tente ajustar a busca ou limpar os filtros de ambiente, etapa e fornecedor.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedType("all");
                  setSelectedEtapa("all");
                  setSelectedAmbiente("all");
                  setSelectedFornecedor("all");
                  setSelectedEvolucao("all");
                  setSearchQuery("");
                }}
                className="rounded-xl text-xs border-amber-500/40 text-amber-500"
              >
                Limpar Todos os Filtros
              </Button>
            </GlassCard>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {filteredMedia.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveMediaModal(item)}
                  className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-border/50 hover:border-amber-500/50 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col cursor-pointer"
                >
                  {/* Media Thumbnail Container */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
                    <img
                      src={item.url}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-70 group-hover:opacity-85 transition-opacity" />

                    {/* Top Badges */}
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-md uppercase tracking-wider border shadow-sm ${
                          item.statusFase === "Depois"
                            ? "bg-emerald-500/80 text-white border-emerald-400/40"
                            : item.statusFase === "Durante"
                              ? "bg-amber-500/80 text-slate-950 border-amber-400/40 font-black"
                              : "bg-slate-800/80 text-slate-200 border-slate-700/50"
                        }`}
                      >
                        {item.statusFase}
                      </span>

                      <button
                        onClick={(e) => toggleFavorite(item.id, e)}
                        className="p-1.5 rounded-full bg-slate-950/60 backdrop-blur-md text-slate-300 hover:text-amber-400 hover:scale-110 transition-all cursor-pointer"
                      >
                        <Heart
                          className={`h-3.5 w-3.5 ${
                            item.favorito ? "fill-amber-400 text-amber-400" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {/* Media Type Icon Overlay */}
                    {item.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-11 w-11 rounded-full bg-amber-500/90 text-slate-950 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                          <Play className="h-5 w-5 fill-slate-950 ml-0.5" />
                        </div>
                      </div>
                    )}

                    {item.type === "drone" && (
                      <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-slate-950/80 text-amber-400 text-[10px] font-mono flex items-center gap-1 border border-amber-500/30">
                        <Plane className="h-3 w-3" /> Drone 4K
                      </div>
                    )}
                  </div>

                  {/* Card Info Details */}
                  <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2.5 bg-slate-900/90">
                    <div>
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold text-amber-400 mb-1">
                        <span>{item.ambiente}</span>
                        <span>•</span>
                        <span className="text-muted-foreground">{item.etapa}</span>
                      </div>
                      <h4 className="text-xs font-bold text-foreground line-clamp-2 leading-snug group-hover:text-amber-400 transition-colors">
                        {item.title}
                      </h4>
                    </div>

                    <div className="pt-2 border-t border-border/40 flex items-center justify-between text-[10px] text-muted-foreground">
                      <span className="flex items-center gap-1 font-mono">
                        <Calendar className="h-3 w-3 text-amber-500" />
                        {formatDateBR(item.data)}
                      </span>
                      <span className="truncate max-w-[120px] text-foreground/80 font-medium">
                        {item.fornecedor}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT 2: COMPARADOR ANTES & DEPOIS COM SLIDER INTERATIVO */}
      {activeTab === "slider" && (
        <div className="space-y-6">
          <GlassCard className="p-4 sm:p-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-4">
              <div>
                <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                  <SlidersHorizontal className="h-5 w-5 text-amber-500" />
                  Comparador de Evolução Antes vs. Depois
                </h3>
                <p className="text-xs text-muted-foreground">
                  Arraste o divisor central para visualizar a transformação milimétrica de cada
                  ambiente.
                </p>
              </div>

              {/* Selector for Before/After Sets */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {beforeAfterPairs.map((pair, idx) => (
                  <Button
                    key={pair.id}
                    variant={activePairIndex === idx ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      setActivePairIndex(idx);
                      setSliderPosition(50);
                    }}
                    className={`rounded-xl text-xs h-8 whitespace-nowrap cursor-pointer ${
                      activePairIndex === idx
                        ? "bg-amber-500 text-slate-950 font-bold hover:bg-amber-600"
                        : "border-border/60 text-muted-foreground"
                    }`}
                  >
                    {pair.ambiente}
                  </Button>
                ))}
              </div>
            </div>

            {/* SPLIT SLIDER CANVAS */}
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold px-1">
                <span className="flex items-center gap-1.5 text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
                  <Clock className="h-3.5 w-3.5" />
                  ANTES: {currentPair.antesData} ({currentPair.etapa})
                </span>
                <span className="text-muted-foreground font-mono font-bold">
                  {Math.round(sliderPosition)}% / {100 - Math.round(sliderPosition)}%
                </span>
                <span className="flex items-center gap-1.5 text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  DEPOIS: {currentPair.depoisData} ({currentPair.fornecedor})
                </span>
              </div>

              <div
                ref={sliderContainerRef}
                onMouseDown={() => setIsDraggingSlider(true)}
                onTouchStart={() => setIsDraggingSlider(true)}
                className="relative w-full aspect-[16/9] max-h-[580px] rounded-2xl overflow-hidden shadow-2xl border border-border/60 select-none cursor-ew-resize bg-slate-950"
              >
                {/* AFTER IMAGE (UNDERLAY - FULL WIDTH) */}
                <img
                  src={currentPair.depoisUrl}
                  alt="Depois"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* BEFORE IMAGE (OVERLAY - CLIPPED BY SLIDER POSITION) */}
                <div
                  className="absolute inset-y-0 left-0 overflow-hidden"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img
                    src={currentPair.antesUrl}
                    alt="Antes"
                    referrerPolicy="no-referrer"
                    className="absolute inset-y-0 left-0 max-w-none h-full object-cover"
                    style={{
                      width: sliderContainerRef.current
                        ? sliderContainerRef.current.clientWidth
                        : "100%",
                    }}
                  />
                  <div className="absolute inset-0 bg-slate-950/10 pointer-events-none" />
                  <span className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/30">
                    FASE ANTES (BRUTO)
                  </span>
                </div>

                <span className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md text-emerald-400 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
                  FASE DEPOIS (CONCLUÍDO)
                </span>

                {/* SLIDER DIVIDER LINE & HANDLE */}
                <div
                  className="absolute inset-y-0 w-1 bg-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.8)]"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-10 w-10 rounded-full bg-amber-500 text-slate-950 shadow-2xl border-2 border-white flex items-center justify-center font-bold">
                    <Sliders className="h-5 w-5" />
                  </div>
                </div>
              </div>

              {/* DETAILS FOOTER FOR CURRENT PAIR */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-950/60 border border-border/50">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase text-amber-400">
                    Situação Inicial (Antes)
                  </span>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {currentPair.antesDescricao}
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase text-emerald-400">
                    Resultado Final (Depois)
                  </span>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {currentPair.depoisDescricao}
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB CONTENT 3: TIME-LAPSE & CÂMERAS 24/7 */}
      {activeTab === "timelapse" && (
        <div className="space-y-6">
          <GlassCard className="p-4 sm:p-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-4">
              <div>
                <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                  <Clock className="h-5 w-5 text-amber-500" />
                  Time-lapse & Câmeras do Canteiro 24/7
                </h3>
                <p className="text-xs text-muted-foreground">
                  Acompanhamento contínuo da evolução arquitetônica com reprodução quadro a quadro.
                </p>
              </div>

              {/* Camera Switcher */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {TIMELAPSE_CAMERAS.map((cam) => (
                  <Button
                    key={cam.id}
                    variant={activeCameraId === cam.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      setActiveCameraId(cam.id);
                      setCurrentFrameIndex(0);
                      setIsPlayingTimelapse(false);
                    }}
                    className={`rounded-xl text-xs h-8 whitespace-nowrap cursor-pointer ${
                      activeCameraId === cam.id
                        ? "bg-amber-500 text-slate-950 font-bold hover:bg-amber-600"
                        : "border-border/60 text-muted-foreground"
                    }`}
                  >
                    <Radio className="h-3.5 w-3.5 text-rose-500 animate-pulse" />
                    {cam.nome.split("·")[0]}
                  </Button>
                ))}
              </div>
            </div>

            {/* TIMELAPSE PLAYER CANVAS */}
            <div className="space-y-4">
              <div className="relative w-full aspect-[16/9] max-h-[580px] rounded-2xl overflow-hidden bg-slate-950 shadow-2xl border border-border/60">
                <img
                  src={activeCamera.frames[currentFrameIndex].url}
                  alt="Timelapse Frame"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-opacity duration-300"
                />

                {/* Live Badge Overlay */}
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-border/60">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500 animate-ping" />
                  <span className="text-xs font-mono font-bold text-foreground">
                    {activeCamera.nome}
                  </span>
                  <span className="text-[10px] text-amber-400 font-mono">
                    [{activeCamera.frames[currentFrameIndex].timestamp}]
                  </span>
                </div>

                {/* Weather & Phase Tech Badge */}
                <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-amber-500/30 text-xs text-amber-400 font-mono">
                  Etapa: {activeCamera.frames[currentFrameIndex].fase} • Temp:{" "}
                  {activeCamera.temperaturaAtual}
                </div>

                {/* Scrubber Navigation Overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 backdrop-blur-md p-3 rounded-2xl border border-border/60 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => setIsPlayingTimelapse(!isPlayingTimelapse)}
                      className="h-9 w-9 rounded-xl bg-amber-500 text-slate-950 hover:bg-amber-600 cursor-pointer"
                    >
                      {isPlayingTimelapse ? (
                        <Pause className="h-4 w-4 fill-slate-950" />
                      ) : (
                        <Play className="h-4 w-4 fill-slate-950 ml-0.5" />
                      )}
                    </Button>

                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => setCurrentFrameIndex(0)}
                      className="h-9 w-9 rounded-xl text-muted-foreground hover:text-foreground"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Scrubber Timeline Bar */}
                  <div className="flex-1 flex items-center gap-2">
                    <input
                      type="range"
                      min={0}
                      max={activeCamera.frames.length - 1}
                      value={currentFrameIndex}
                      onChange={(e) => {
                        setCurrentFrameIndex(Number(e.target.value));
                        setIsPlayingTimelapse(false);
                      }}
                      className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                    <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">
                      {currentFrameIndex + 1} / {activeCamera.frames.length}
                    </span>
                  </div>

                  {/* Speed Controls */}
                  <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-border/50">
                    {[
                      { speed: 1500, label: "1x" },
                      { speed: 800, label: "2x" },
                      { speed: 400, label: "5x" },
                    ].map((sp) => (
                      <button
                        key={sp.label}
                        onClick={() => setTimelapseSpeed(sp.speed)}
                        className={`px-2 py-1 rounded-lg text-[10px] font-mono font-bold transition-all cursor-pointer ${
                          timelapseSpeed === sp.speed
                            ? "bg-amber-500 text-slate-950"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {sp.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB CONTENT 4: VÍDEOS & DIÁRIOS DE CAMPO */}
      {activeTab === "videos" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mediaList
              .filter((m) => m.type === "video")
              .map((video) => (
                <GlassCard
                  key={video.id}
                  onClick={() => setActiveMediaModal(video)}
                  className="p-0 overflow-hidden group hover:border-amber-500/50 transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                    <img
                      src={video.url}
                      alt={video.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors" />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="h-12 w-12 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <Play className="h-6 w-6 fill-slate-950 ml-0.5" />
                      </div>
                    </div>

                    <div className="absolute bottom-2 right-2 bg-slate-950/80 backdrop-blur-md text-amber-400 text-[10px] font-mono px-2 py-0.5 rounded border border-amber-500/30">
                      {video.duracao}
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider">
                      {video.ambiente} • {video.etapa}
                    </span>
                    <h4 className="text-sm font-bold text-foreground leading-snug group-hover:text-amber-400 transition-colors">
                      {video.title}
                    </h4>
                    <p className="text-xs text-muted-foreground line-clamp-2">{video.descricao}</p>
                  </div>
                </GlassCard>
              ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 5: DRONE & VOOS 4K */}
      {activeTab === "drone" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mediaList
              .filter((m) => m.type === "drone")
              .map((drone) => (
                <GlassCard key={drone.id} className="p-4 space-y-4">
                  <div
                    onClick={() => setActiveMediaModal(drone)}
                    className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 cursor-pointer group"
                  >
                    <img
                      src={drone.url}
                      alt={drone.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-amber-400 text-xs font-mono font-bold border border-amber-500/30 flex items-center gap-1.5">
                      <Plane className="h-3.5 w-3.5" /> Drone Altitude: {drone.altitude}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-foreground">{drone.title}</h4>
                    <p className="text-xs text-muted-foreground">{drone.descricao}</p>
                    <div className="flex items-center justify-between text-[11px] font-mono text-amber-400 pt-2 border-t border-border/40">
                      <span>GPS: {drone.gpsCoords}</span>
                      <span>Resolução: {drone.resolucao}</span>
                    </div>
                  </div>
                </GlassCard>
              ))}
          </div>
        </div>
      )}

      {/* MODAL 1: LIGHTBOX / FULLSCREEN MEDIA VIEWER */}
      <Dialog open={!!activeMediaModal} onOpenChange={() => setActiveMediaModal(null)}>
        <DialogContent className="max-w-4xl bg-slate-950 border-amber-500/30 text-foreground p-6 rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold flex items-center justify-between">
              <span>{activeMediaModal?.title}</span>
              <Badge className="bg-amber-500 text-slate-950 font-bold">
                {activeMediaModal?.resolucao}
              </Badge>
            </DialogTitle>
          </DialogHeader>

          {activeMediaModal && (
            <div className="space-y-5">
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-900 border border-border/60 flex items-center justify-center">
                {activeMediaModal.type === "video" && activeMediaModal.videoUrl ? (
                  <video
                    src={activeMediaModal.videoUrl}
                    controls
                    autoPlay
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <img
                    src={activeMediaModal.url}
                    alt={activeMediaModal.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                )}
              </div>

              {/* MEDIA DETAILS METADATA */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs bg-slate-900/80 p-4 rounded-2xl border border-border/50">
                <div>
                  <span className="text-muted-foreground font-semibold block mb-0.5">
                    Ambiente & Etapa:
                  </span>
                  <strong className="text-amber-400">
                    {activeMediaModal.ambiente} • {activeMediaModal.etapa}
                  </strong>
                </div>
                <div>
                  <span className="text-muted-foreground font-semibold block mb-0.5">
                    Fornecedor:
                  </span>
                  <strong className="text-foreground">{activeMediaModal.fornecedor}</strong>
                </div>
                <div>
                  <span className="text-muted-foreground font-semibold block mb-0.5">
                    Autor / Data:
                  </span>
                  <strong className="text-foreground">
                    {activeMediaModal.autor} ({formatDateBR(activeMediaModal.data)})
                  </strong>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex gap-2">
                  {activeMediaModal.tags.map((t) => (
                    <Badge key={t} variant="outline" className="text-[10px] border-border/60">
                      #{t}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      toast.success("Download em alta resolução (4K RAW) iniciado!");
                    }}
                    className="rounded-xl text-xs gap-1.5"
                  >
                    <Download className="h-4 w-4 text-amber-500" /> Download 4K
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* MODAL 2: UPLOAD NOVA MÍDIA */}
      <Dialog open={isUploadModalOpen} onOpenChange={setIsUploadModalOpen}>
        <DialogContent className="max-w-md bg-slate-950 border-amber-500/30 text-foreground p-6 rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2">
              <Camera className="h-5 w-5 text-amber-500" />
              Cadastrar Nova Mídia na Galeria
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 pt-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-muted-foreground">
                Título do Registro
              </label>
              <Input
                placeholder="Ex: Assentamento da bancada de porcelanato..."
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="h-9 text-xs rounded-xl bg-background/80"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground">Ambiente</label>
                <select
                  value={newAmbiente}
                  onChange={(e) => setNewAmbiente(e.target.value)}
                  className="w-full text-xs h-9 rounded-xl bg-background/80 border border-border/60 px-2 text-foreground"
                >
                  {ambientesList.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground">Etapa</label>
                <select
                  value={newEtapa}
                  onChange={(e) => setNewEtapa(e.target.value)}
                  className="w-full text-xs h-9 rounded-xl bg-background/80 border border-border/60 px-2 text-foreground"
                >
                  {etapasList.map((e) => (
                    <option key={e} value={e}>
                      {e}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground">Fornecedor</label>
                <select
                  value={newFornecedor}
                  onChange={(e) => setNewFornecedor(e.target.value)}
                  className="w-full text-xs h-9 rounded-xl bg-background/80 border border-border/60 px-2 text-foreground"
                >
                  {fornecedoresList.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground">
                  Evolução (Fase)
                </label>
                <select
                  value={newEvolucao}
                  onChange={(e) => setNewEvolucao(e.target.value as "Antes" | "Durante" | "Depois")}
                  className="w-full text-xs h-9 rounded-xl bg-background/80 border border-border/60 px-2 text-foreground"
                >
                  <option value="Antes">Antes</option>
                  <option value="Durante">Durante</option>
                  <option value="Depois">Depois</option>
                </select>
              </div>
            </div>

            <Button
              onClick={handleCreateMedia}
              className="w-full rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs h-10 mt-2"
            >
              Salvar Mídia com Categorização IA
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}
