// Project Store and Data Reset Engine for Obralux SaaS
import { useSyncExternalStore } from "react";
import { toast } from "sonner";
import { notificationsStore } from "./notifications";

export interface ProjectData {
  id: string;
  name: string;
  code: string;
  client: string;
  engineer: string;
  architect: string;
  contractor: string;
  teamMembers: string[];
  startDate: string;
  endDate: string;
  durationMonths: number;
  budget: number;
  address: string;
  area: number; // m²
  status: "planejamento" | "em_andamento" | "concluido" | "pausado";
  progress: number;
  isCustom: boolean;
  createdAt: string;
}

const DEFAULT_PROJECT: ProjectData = {
  id: "proj-alphaville-001",
  name: "Residencial Alphaville Lote 12",
  code: "OBR-2026-001",
  client: "Carlos & Fernanda Silva",
  engineer: "Eng. Roberto Mendonça (CREA 129840-D)",
  architect: "Arq. Sofia Alencar (CAU A8723-1)",
  contractor: "Mestre José Oliveira",
  teamMembers: [
    "Eng. Roberto Mendonça (Responsável Técnico)",
    "Arq. Sofia Alencar (Arquitetura & Interiores)",
    "Mestre José Oliveira (Execução de Obra)",
    "Carlos Silva (Proprietário/Cliente)",
  ],
  startDate: "2026-01-15",
  endDate: "2026-12-20",
  durationMonths: 11,
  budget: 1850000,
  address: "Alameda dos Ypês, 120 - Alphaville Residencial Zero",
  area: 480,
  status: "em_andamento",
  progress: 68,
  isCustom: false,
  createdAt: "2026-01-15T08:00:00.000Z",
};

const STORAGE_KEY = "obralux_active_project";

type Listener = () => void;

class ProjectStore {
  private project: ProjectData;
  private listeners: Set<Listener> = new Set();

  constructor() {
    this.project = this.loadFromStorage();
  }

  private loadFromStorage(): ProjectData {
    if (typeof window === "undefined") return DEFAULT_PROJECT;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Erro ao carregar projeto do localStorage", e);
    }
    return DEFAULT_PROJECT;
  }

  private saveToStorage(data: ProjectData) {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error("Erro ao salvar projeto no localStorage", e);
    }
  }

  public getSnapshot = (): ProjectData => {
    return this.project;
  };

  public getServerSnapshot = (): ProjectData => {
    return DEFAULT_PROJECT;
  };

  public subscribe = (listener: Listener) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  private notify() {
    this.listeners.forEach((l) => l());
  }

  /**
   * Resets all project data to start completely from scratch.
   */
  public resetToZero(input: {
    name: string;
    client: string;
    engineer: string;
    architect?: string;
    contractor?: string;
    teamMembers?: string[];
    startDate: string;
    endDate: string;
    budget?: number;
    address?: string;
    area?: number;
  }) {
    const newCode = `OBR-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;

    const start = new Date(input.startDate);
    const end = new Date(input.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const durationMonths = Math.max(1, Math.round(diffTime / (1000 * 60 * 60 * 24 * 30)));

    const team =
      input.teamMembers && input.teamMembers.length > 0
        ? input.teamMembers
        : [
            input.engineer
              ? `${input.engineer} (Engenheiro Responsável)`
              : "Engenheiro Responsável",
            input.client ? `${input.client} (Cliente / Proprietário)` : "Cliente / Proprietário",
            ...(input.architect ? [`${input.architect} (Arquiteto)`] : []),
            ...(input.contractor ? [`${input.contractor} (Mestre de Obras)`] : []),
          ];

    const cleanProject: ProjectData = {
      id: `proj-custom-${Date.now()}`,
      name: input.name.trim(),
      code: newCode,
      client: input.client.trim() || "Cliente Não Definido",
      engineer: input.engineer.trim() || "Engenheiro Não Definido",
      architect: input.architect?.trim() || "A Definir",
      contractor: input.contractor?.trim() || "A Definir",
      teamMembers: team,
      startDate: input.startDate,
      endDate: input.endDate,
      durationMonths,
      budget: input.budget && input.budget > 0 ? input.budget : 0,
      address: input.address?.trim() || "Endereço da Obra",
      area: input.area && input.area > 0 ? input.area : 0,
      status: "planejamento",
      progress: 0,
      isCustom: true,
      createdAt: new Date().toISOString(),
    };

    // 1. Update internal state & storage
    this.project = cleanProject;
    this.saveToStorage(cleanProject);

    // 2. Clear all local storage modules
    const keysToRemove = [
      "obralux_diario_logs",
      "obralux_compras_kanban",
      "obralux_financeiro_lancamentos",
      "obralux_estoque_itens",
      "obralux_cronograma_tarefas",
      "obralux_ambientes_medicoes",
      "obralux_galeria_fotos",
      "obralux_projetos_arquivos",
    ];

    keysToRemove.forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch (e) {
        console.error(`Erro ao limpar chave ${k}`, e);
      }
    });

    // 3. Reset Notifications with welcome notification for new project
    try {
      notificationsStore.clearAllNotifications();
      notificationsStore.addNotification({
        title: `Obra "${cleanProject.name}" Inicializada!`,
        message: `Novo projeto criado com sucesso. Período: ${cleanProject.startDate} até ${cleanProject.endDate}.`,
        category: "agenda",
        priority: "high",
        channels: ["push"],
      });
    } catch (e) {
      console.error("Erro ao resetar notificações", e);
    }

    // 4. Notify subscribers and trigger global storage event
    this.notify();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("obralux-project-reset", { detail: cleanProject }));
    }

    toast.success("Nova Obra Criada do Zero!", {
      description: `Todas as informações anteriores foram limpas. Bem-vindo à obra: ${cleanProject.name}`,
    });
  }

  /**
   * Restores original mock demo data.
   */
  public restoreDemo() {
    this.project = DEFAULT_PROJECT;
    this.saveToStorage(DEFAULT_PROJECT);
    this.notify();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("obralux-project-reset", { detail: DEFAULT_PROJECT }));
    }
    toast.info("Dados de Demonstração Restaurados", {
      description: "A obra de exemplo Residencial Alphaville foi recarregada.",
    });
  }
}

export const projectStore = new ProjectStore();

export function useProject() {
  return useSyncExternalStore(
    projectStore.subscribe,
    projectStore.getSnapshot,
    projectStore.getServerSnapshot,
  );
}
