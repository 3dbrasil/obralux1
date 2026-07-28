import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { GlassCard, PageShell } from "@/components/page-shell";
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
  Plus,
  Clock,
  User,
  Users,
  Building2,
  FileText,
  CheckCircle2,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Filter,
  Search,
  Paperclip,
  Image as ImageIcon,
  AlertTriangle,
  Bell,
  BellRing,
  ListTodo,
  Kanban,
  Eye,
  CheckSquare,
  Sparkles,
  Check,
  X,
  Upload,
  Link as LinkIcon,
  Share2,
  Flame,
  ArrowRight,
  RefreshCw,
} from "lucide-react";

export const Route = createFileRoute("/calendario")({
  head: () => ({
    meta: [
      { title: "Calendário de Obras · Google Calendar Style · Obralux SaaS" },
      {
        name: "description",
        content:
          "Calendário interativo estilo Google Calendar com visualizações por Dia, Semana, Mês, Agenda e Timeline Gantt.",
      },
      { property: "og:title", content: "Calendário Obralux" },
      {
        property: "og:description",
        content:
          "Gerenciamento de tarefas, fornecedores, equipes, checklists e notificações automáticas.",
      },
    ],
  }),
  component: CalendarioPage,
});

// Types
export type CalendarViewMode = "dia" | "semana" | "mes" | "agenda" | "timeline";
export type TaskPriority = "Baixa" | "Média" | "Alta" | "Urgente";
export type TaskStatus = "Planejado" | "Em Andamento" | "Concluído" | "Em Atraso";
export type TaskCategory = "Vistoria" | "Entrega" | "Execução" | "Reunião" | "Pagamento";

export interface ChecklistItem {
  id: string;
  text: string;
  done: boolean;
}

export interface TaskAttachment {
  id: string;
  name: string;
  type: "doc" | "image";
  size: string;
  url?: string;
}

export interface TaskEvent {
  id: string;
  title: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  category: TaskCategory;
  prioridade: TaskPriority;
  status: TaskStatus;
  percentual: number; // 0 - 100
  responsavel: string;
  equipe: string;
  fornecedor: string;
  dependencias: string[];
  checklist: ChecklistItem[];
  fotos: TaskAttachment[];
  documentos: TaskAttachment[];
  notas: string;
  colorTone?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  taskId?: string;
  read: boolean;
  type: "alert" | "info" | "success";
}

// Initial Mock Tasks (July / August 2026)
const INITIAL_TASKS: TaskEvent[] = [
  {
    id: "task-1",
    title: "Vistoria da Infraestrutura Elétrica e Quadros",
    startDate: "2026-07-28",
    endDate: "2026-07-28",
    startTime: "09:00",
    endTime: "11:30",
    category: "Vistoria",
    prioridade: "Alta",
    status: "Em Andamento",
    percentual: 60,
    responsavel: "Eng. Rodrigo Silva (CREA 48291)",
    equipe: "Equipe Elétrica Alpha (3 eletricistas)",
    fornecedor: "Schneider Electric & Prysmian",
    dependencias: ["Passagem de conduítes drywall", "Aprovação do projeto luminotécnico"],
    checklist: [
      { id: "c1", text: "Conferir aterramento e DRs dos quadros", done: true },
      { id: "c2", text: "Testar circuitos de ar-condicionado na Suíte Master", done: true },
      { id: "c3", text: "Verificar alimentação do sistema fotovoltaico", done: false },
      { id: "c4", text: "Emissão de laudo de conformidade NBR 5410", done: false },
    ],
    fotos: [
      {
        id: "f1",
        name: "quadro_principal_progresso.jpg",
        type: "image",
        size: "2.4 MB",
        url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&auto=format&fit=crop&q=60",
      },
      {
        id: "f2",
        name: "passagem_fios_suite.jpg",
        type: "image",
        size: "1.8 MB",
        url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60",
      },
    ],
    documentos: [
      { id: "d1", name: "Laudo_Eletrico_Parcial_Rev02.pdf", type: "doc", size: "3.1 MB" },
      { id: "d2", name: "Esquema_Unifilar_Quadro_Social.dwg", type: "doc", size: "8.5 MB" },
    ],
    notas:
      "Testes de isolamento concluídos no piso inferior. Falta homologação da medição da Suíte Master.",
  },
  {
    id: "task-2",
    title: "Recebimento do Porcelanato Polido 120x120 Calacatta",
    startDate: "2026-07-28",
    endDate: "2026-07-28",
    startTime: "13:30",
    endTime: "16:00",
    category: "Entrega",
    prioridade: "Urgente",
    status: "Planejado",
    percentual: 0,
    responsavel: "Mestre de Obras Antonio",
    equipe: "Equipe de Carga e Descarga (4 ajudantes)",
    fornecedor: "Portobello S.A. / Cerâmica Master",
    dependencias: [
      "Limpeza do galpão de armazenamento",
      "Proteção plástica dos elevadores de serviço",
    ],
    checklist: [
      { id: "c21", text: "Conferir metragem total da Nota Fiscal (480 m²)", done: false },
      { id: "c22", text: "Conferir tonalidade e lote de fabricação único", done: false },
      { id: "c23", text: "Inspecionar integridade de peças e embalagens", done: false },
      { id: "c24", text: "Assinar canhoto de entrega e liberar caminhão", done: false },
    ],
    fotos: [
      {
        id: "f3",
        name: "amostra_lote_portobello.jpg",
        type: "image",
        size: "3.2 MB",
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&auto=format&fit=crop&q=60",
      },
    ],
    documentos: [
      { id: "d3", name: "NF_8932_Portobello_480m2.pdf", type: "doc", size: "1.2 MB" },
      { id: "d4", name: "Manual_Assentamento_Grande_Formato.pdf", type: "doc", size: "4.0 MB" },
    ],
    notas: "Caminhão com previsão de chegada às 13:30. Armazenar em local coberto e seco.",
  },
  {
    id: "task-3",
    title: "Assentamento de Porcelanato na Área Social",
    startDate: "2026-07-29",
    endDate: "2026-08-02",
    startTime: "08:00",
    endTime: "17:00",
    category: "Execução",
    prioridade: "Alta",
    status: "Planejado",
    percentual: 20,
    responsavel: "Eng. Rodrigo Silva",
    equipe: "Equipe Especializada de Azulejistas (6 profissionais)",
    fornecedor: "Quartzolit & Portobello",
    dependencias: [
      "Recebimento do Porcelanato Polido 120x120 Calacatta",
      "Regularização e cura do contra-piso (mín. 14 dias)",
    ],
    checklist: [
      { id: "c31", text: "Aplicar primer de aderência Quartzolit no contrapiso", done: true },
      { id: "c32", text: "Usar argamassa AC-III de dupla colagem", done: false },
      { id: "c33", text: "Verificar niveladores de piso e junta de 1.5mm", done: false },
      { id: "c34", text: "Proteção com papelão ondulado pós-assentamento", done: false },
    ],
    fotos: [
      {
        id: "f4",
        name: "alinhamento_laser_piso.jpg",
        type: "image",
        size: "2.1 MB",
        url: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=500&auto=format&fit=crop&q=60",
      },
    ],
    documentos: [
      { id: "d5", name: "Paginação_Piso_Living_Rev04.pdf", type: "doc", size: "6.2 MB" },
    ],
    notas: "Atenção ao sentido das dobras na paginação da sala integrada com varanda gourmet.",
  },
  {
    id: "task-4",
    title: "Montagem de Esquadrias Alumínio Linha Gold",
    startDate: "2026-07-30",
    endDate: "2026-07-31",
    startTime: "08:30",
    endTime: "16:30",
    category: "Execução",
    prioridade: "Média",
    status: "Planejado",
    percentual: 0,
    responsavel: "Arq. Paula Mendonça",
    equipe: "Instaladores Credenciados Alumini (4 técnicos)",
    fornecedor: "Alumini Esquadrias Premium",
    dependencias: ["Aprovação do contramarco e prumo dos vãos"],
    checklist: [
      { id: "c41", text: "Conferir prumo e esquadro dos vãos", done: false },
      { id: "c42", text: "Aplicar vedação em silicone estrutural", done: false },
      { id: "c43", text: "Ajustar roldanas e amortecedores de fechamento", done: false },
    ],
    fotos: [],
    documentos: [
      { id: "d6", name: "Projeto_Esquadrias_Fachada_Obralux.pdf", type: "doc", size: "5.5 MB" },
    ],
    notas: "Verificar a vedação acústica das portas de correr da varanda.",
  },
  {
    id: "task-5",
    title: "Reunião de Alinhamento com Cliente e Arquitetura",
    startDate: "2026-07-31",
    endDate: "2026-07-31",
    startTime: "14:00",
    endTime: "15:30",
    category: "Reunião",
    prioridade: "Média",
    status: "Planejado",
    percentual: 0,
    responsavel: "Eng. Rodrigo Silva",
    equipe: "Gestão de Obra e Arq. Paula",
    fornecedor: "Studio Arquitetura & Design",
    dependencias: [],
    checklist: [
      { id: "c51", text: "Apresentar amostras de pintura aveludada Suvinil", done: false },
      { id: "c52", text: "Validar detalhamento da marcenaria da Suíte", done: false },
      { id: "c53", text: "Assinar aditivo do cronograma de marcenaria", done: false },
    ],
    fotos: [],
    documentos: [
      { id: "d7", name: "Ata_Reuniao_Anterior_15Julho.pdf", type: "doc", size: "890 KB" },
    ],
    notas:
      "Reunião presencial no container de gerência da obra com café especial para os clientes.",
  },
  {
    id: "task-6",
    title: "Liberar Medição 04 e Liberação de Pagamento Empreiteira",
    startDate: "2026-08-03",
    endDate: "2026-08-03",
    startTime: "10:00",
    endTime: "12:00",
    category: "Pagamento",
    prioridade: "Alta",
    status: "Planejado",
    percentual: 0,
    responsavel: "Financeiro Obralux",
    equipe: "Auditoria Interna de Obra",
    fornecedor: "Empreiteira Construtora Silva Ltda",
    dependencias: [
      "Vistoria da Infraestrutura Elétrica e Quadros",
      "Relatório de medição física assinado pelo engenheiro",
    ],
    checklist: [
      { id: "c61", text: "Validar boletim de medição nº 04", done: false },
      { id: "c62", text: "Conferir CNDs trabalhistas e previdenciárias", done: false },
      { id: "c63", text: "Emitir autorização de transferência bancária", done: false },
    ],
    fotos: [],
    documentos: [
      { id: "d8", name: "Boletim_Medicao_04_Assinado.pdf", type: "doc", size: "2.8 MB" },
    ],
    notas: "Liberação do valor de R$ 48.500,00 referente à fase de infraestrutura e alvenarias.",
  },
];

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "⚠️ Notificação Automática de Alerta",
    description: "A entrega 'Recebimento do Porcelanato' está agendada para HOJE às 13:30.",
    timestamp: "Há 15 min",
    taskId: "task-2",
    read: false,
    type: "alert",
  },
  {
    id: "notif-2",
    title: "📢 Atualização Automática de Checklist",
    description: "Item 'Conferir aterramento' concluído na tarefa Vistoria Elétrica.",
    timestamp: "Há 1 hora",
    taskId: "task-1",
    read: false,
    type: "info",
  },
];

export function CalendarioPage() {
  const [tasks, setTasks] = useState<TaskEvent[]>(INITIAL_TASKS);
  const [viewMode, setViewMode] = useState<CalendarViewMode>("mes");
  const [currentDate, setCurrentDate] = useState<Date>(new Date(2026, 6, 28)); // 28 Jul 2026
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<string>("todos");
  const [priorityFilter, setPriorityFilter] = useState<string>("todos");
  const [selectedTask, setSelectedTask] = useState<TaskEvent | null>(null);
  const [isNewTaskDialogOpen, setIsNewTaskDialogOpen] = useState<boolean>(false);

  // Automatic Notification Engine State
  const [autoNotificationsEnabled, setAutoNotificationsEnabled] = useState<boolean>(true);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [isNotificationsDrawerOpen, setIsNotificationsDrawerOpen] = useState<boolean>(false);

  // Form State for New / Editing Task
  const [formData, setFormData] = useState<Partial<TaskEvent>>({
    title: "",
    category: "Execução",
    prioridade: "Média",
    status: "Planejado",
    percentual: 0,
    startDate: "2026-07-28",
    endDate: "2026-07-28",
    startTime: "09:00",
    endTime: "10:00",
    responsavel: "",
    equipe: "",
    fornecedor: "",
    notas: "",
    dependencias: [],
    checklist: [],
    fotos: [],
    documentos: [],
  });

  const [newChecklistText, setNewChecklistText] = useState("");
  const [newDependencyText, setNewDependencyText] = useState("");

  // Helpers for Calendar Math
  const monthName = useMemo(() => {
    return currentDate.toLocaleString("pt-BR", { month: "long", year: "numeric" });
  }, [currentDate]);

  const yearNum = currentDate.getFullYear();
  const monthNum = currentDate.getMonth(); // 0-11

  // Filtered tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      const matchesSearch =
        searchQuery === "" ||
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.responsavel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.fornecedor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.equipe.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCat = categoryFilter === "todos" || t.category === categoryFilter;
      const matchesPrio = priorityFilter === "todos" || t.prioridade === priorityFilter;

      return matchesSearch && matchesCat && matchesPrio;
    });
  }, [tasks, searchQuery, categoryFilter, priorityFilter]);

  // Navigate dates
  const handleToday = () => {
    setCurrentDate(new Date(2026, 6, 28));
  };

  const handlePrev = () => {
    const d = new Date(currentDate);
    if (viewMode === "mes" || viewMode === "timeline") {
      d.setMonth(d.getMonth() - 1);
    } else if (viewMode === "semana") {
      d.setDate(d.getDate() - 7);
    } else if (viewMode === "dia") {
      d.setDate(d.getDate() - 1);
    } else {
      d.setMonth(d.getMonth() - 1);
    }
    setCurrentDate(d);
  };

  const handleNext = () => {
    const d = new Date(currentDate);
    if (viewMode === "mes" || viewMode === "timeline") {
      d.setMonth(d.getMonth() + 1);
    } else if (viewMode === "semana") {
      d.setDate(d.getDate() + 7);
    } else if (viewMode === "dia") {
      d.setDate(d.getDate() + 1);
    } else {
      d.setMonth(d.getMonth() + 1);
    }
    setCurrentDate(d);
  };

  // Trigger Automatic Test Notification
  const triggerAutomaticNotification = () => {
    const randomTask = tasks[Math.floor(Math.random() * tasks.length)];
    const title = `🤖 Notificação Automática: ${randomTask.title}`;
    const description = `Lembrete automático para ${randomTask.responsavel} (${randomTask.fornecedor}). Status: ${randomTask.status}`;

    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title,
      description,
      timestamp: "Agora",
      taskId: randomTask.id,
      read: false,
      type: "alert",
    };

    setNotifications((prev) => [newNotif, ...prev]);

    if (autoNotificationsEnabled) {
      toast.info(title, {
        description: description,
        icon: <BellRing className="h-4 w-4 text-amber-500 animate-bounce" />,
      });
    }
  };

  // Toggle Checklist Item and auto update task percentage
  const toggleChecklistItem = (taskId: string, itemId: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id !== taskId) return task;

        const updatedChecklist = task.checklist.map((item) =>
          item.id === itemId ? { ...item, done: !item.done } : item,
        );

        const total = updatedChecklist.length;
        const doneCount = updatedChecklist.filter((i) => i.done).length;
        const autoPercent = total > 0 ? Math.round((doneCount / total) * 100) : task.percentual;

        let autoStatus: TaskStatus = task.status;
        if (autoPercent === 100) autoStatus = "Concluído";
        else if (autoPercent > 0 && task.status === "Planejado") autoStatus = "Em Andamento";

        const updatedTask = {
          ...task,
          checklist: updatedChecklist,
          percentual: autoPercent,
          status: autoStatus,
        };

        if (selectedTask?.id === taskId) {
          setSelectedTask(updatedTask);
        }

        // Trigger automatic notification if enabled
        if (autoNotificationsEnabled) {
          toast.success("Checklist Atualizado", {
            description: `Progresso de "${task.title}" recalculado para ${autoPercent}%.`,
          });
        }

        return updatedTask;
      }),
    );
  };

  // Add checklist item in modal
  const handleAddChecklistItem = () => {
    if (!newChecklistText.trim()) return;
    if (selectedTask) {
      const newItem: ChecklistItem = {
        id: `c-${Date.now()}`,
        text: newChecklistText.trim(),
        done: false,
      };

      const updatedChecklist = [...selectedTask.checklist, newItem];
      const total = updatedChecklist.length;
      const doneCount = updatedChecklist.filter((i) => i.done).length;
      const autoPercent = Math.round((doneCount / total) * 100);

      const updatedTask = {
        ...selectedTask,
        checklist: updatedChecklist,
        percentual: autoPercent,
      };

      setSelectedTask(updatedTask);
      setTasks((prev) => prev.map((t) => (t.id === selectedTask.id ? updatedTask : t)));
      setNewChecklistText("");
      toast.success("Item de checklist adicionado!");
    } else {
      setFormData((prev) => ({
        ...prev,
        checklist: [
          ...(prev.checklist || []),
          { id: `c-${Date.now()}`, text: newChecklistText.trim(), done: false },
        ],
      }));
      setNewChecklistText("");
    }
  };

  // Add dependency
  const handleAddDependency = () => {
    if (!newDependencyText.trim()) return;
    if (selectedTask) {
      const updatedTask = {
        ...selectedTask,
        dependencias: [...selectedTask.dependencias, newDependencyText.trim()],
      };
      setSelectedTask(updatedTask);
      setTasks((prev) => prev.map((t) => (t.id === selectedTask.id ? updatedTask : t)));
      setNewDependencyText("");
      toast.success("Dependência vinculada!");
    } else {
      setFormData((prev) => ({
        ...prev,
        dependencias: [...(prev.dependencias || []), newDependencyText.trim()],
      }));
      setNewDependencyText("");
    }
  };

  // Upload photo mock
  const handleUploadPhotoMock = () => {
    const mockPhoto: TaskAttachment = {
      id: `photo-${Date.now()}`,
      name: `registro_foto_obra_${Math.floor(Math.random() * 900 + 100)}.jpg`,
      type: "image",
      size: "2.8 MB",
      url: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?w=500&auto=format&fit=crop&q=60",
    };

    if (selectedTask) {
      const updatedTask = {
        ...selectedTask,
        fotos: [...selectedTask.fotos, mockPhoto],
      };
      setSelectedTask(updatedTask);
      setTasks((prev) => prev.map((t) => (t.id === selectedTask.id ? updatedTask : t)));
      toast.success("Nova foto anexada com sucesso ao evento!");
    }
  };

  // Upload doc mock
  const handleUploadDocMock = () => {
    const mockDoc: TaskAttachment = {
      id: `doc-${Date.now()}`,
      name: `Documento_Anexo_Projeto_0${Math.floor(Math.random() * 9 + 1)}.pdf`,
      type: "doc",
      size: "1.9 MB",
    };

    if (selectedTask) {
      const updatedTask = {
        ...selectedTask,
        documentos: [...selectedTask.documentos, mockDoc],
      };
      setSelectedTask(updatedTask);
      setTasks((prev) => prev.map((t) => (t.id === selectedTask.id ? updatedTask : t)));
      toast.success("Documento técnico anexado!");
    }
  };

  // Save new task
  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) {
      toast.error("Por favor, preencha o título do evento.");
      return;
    }

    const newTask: TaskEvent = {
      id: `task-${Date.now()}`,
      title: formData.title || "Nova Tarefa",
      category: (formData.category as TaskCategory) || "Execução",
      prioridade: (formData.prioridade as TaskPriority) || "Média",
      status: (formData.status as TaskStatus) || "Planejado",
      percentual: Number(formData.percentual) || 0,
      startDate: formData.startDate || "2026-07-28",
      endDate: formData.endDate || formData.startDate || "2026-07-28",
      startTime: formData.startTime || "08:00",
      endTime: formData.endTime || "12:00",
      responsavel: formData.responsavel || "Engenharia Obralux",
      equipe: formData.equipe || "Equipe Geral",
      fornecedor: formData.fornecedor || "Fornecedor Direto",
      dependencias: formData.dependencias || [],
      checklist: formData.checklist || [],
      fotos: formData.fotos || [],
      documentos: formData.documentos || [],
      notas: formData.notas || "",
    };

    setTasks((prev) => [newTask, ...prev]);
    setIsNewTaskDialogOpen(false);
    toast.success("Evento adicionado ao Calendário!", {
      description: `Agendado para ${newTask.startDate} às ${newTask.startTime}.`,
    });

    if (autoNotificationsEnabled) {
      const alertNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        title: `📌 Novo Evento Agendado`,
        description: `"${newTask.title}" adicionado por ${newTask.responsavel}`,
        timestamp: "Agora",
        taskId: newTask.id,
        read: false,
        type: "success",
      };
      setNotifications((prev) => [alertNotif, ...prev]);
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <PageShell
      title="Calendário da Obra"
      subtitle="Gerenciamento completo no estilo Google Calendar: alterne entre Mês, Semana, Dia, Agenda e Timeline Gantt. Acompanhe responsáveis, equipes, fornecedores, documentos, fotos e checklists."
      actions={
        <div className="flex items-center gap-2 flex-wrap">
          {/* Notifications Trigger Bell */}
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsNotificationsDrawerOpen(!isNotificationsDrawerOpen)}
              className="rounded-xl h-9 px-3 gap-2 border-border/60 hover:bg-muted/40 cursor-pointer relative"
            >
              <Bell className="h-4 w-4 text-amber-500" />
              <span className="hidden sm:inline text-xs font-semibold">Notificações</span>
              {unreadCount > 0 && (
                <span className="h-5 min-w-5 px-1 rounded-full bg-amber-500 text-slate-950 font-bold text-[10px] flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </Button>

            {/* Notifications Popover Dropdown */}
            {isNotificationsDrawerOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-card border border-border/80 shadow-2xl p-4 z-50 backdrop-blur-2xl space-y-3">
                <div className="flex items-center justify-between border-b border-border/40 pb-2">
                  <div className="flex items-center gap-2">
                    <BellRing className="h-4 w-4 text-amber-500" />
                    <span className="font-bold text-sm">Notificações Automáticas</span>
                  </div>
                  <button
                    onClick={() =>
                      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
                    }
                    className="text-[10px] text-amber-500 hover:underline font-medium"
                  >
                    Marcar todas como lidas
                  </button>
                </div>

                <div className="flex items-center justify-between p-2 rounded-xl bg-muted/20 border border-border/40 text-xs">
                  <span className="text-muted-foreground">Alertas Automáticos</span>
                  <button
                    onClick={() => {
                      setAutoNotificationsEnabled(!autoNotificationsEnabled);
                      toast.info(
                        autoNotificationsEnabled
                          ? "Notificações Automáticas Pausadas"
                          : "Notificações Automáticas Ativadas!",
                      );
                    }}
                    className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                      autoNotificationsEnabled
                        ? "bg-amber-500 text-slate-950"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {autoNotificationsEnabled ? "Ativo 🔔" : "Inativo 🔕"}
                  </button>
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {notifications.length === 0 ? (
                    <p className="text-center text-xs text-muted-foreground py-4">
                      Nenhuma notificação recente.
                    </p>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-2.5 rounded-xl border text-xs space-y-1 transition-all ${
                          n.read
                            ? "bg-muted/10 border-border/20"
                            : "bg-amber-500/10 border-amber-500/30 font-medium"
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold text-foreground">
                          <span className="truncate">{n.title}</span>
                          <span className="text-[10px] text-muted-foreground font-mono shrink-0">
                            {n.timestamp}
                          </span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-relaxed">
                          {n.description}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={triggerAutomaticNotification}
                  className="w-full rounded-xl text-xs gap-1.5 border-amber-500/40 text-amber-500 hover:bg-amber-500/10 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" /> Simular Alerta de Prazo
                </Button>
              </div>
            )}
          </div>

          {/* New Event Button */}
          <Button
            size="sm"
            onClick={() => setIsNewTaskDialogOpen(true)}
            className="rounded-xl h-9 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm gap-1.5 cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Novo Evento / Tarefa
          </Button>
        </div>
      }
    >
      {/* Google Calendar Style Top Toolbar */}
      <GlassCard className="p-3 sm:p-4 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Navigation Controls */}
          <div className="flex items-center gap-3 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={handleToday}
              className="rounded-xl h-8 text-xs font-bold border-amber-500/40 text-amber-500 hover:bg-amber-500/10 cursor-pointer"
            >
              Hoje
            </Button>

            <div className="flex items-center gap-1 bg-muted/20 border border-border/40 rounded-xl p-0.5">
              <Button
                variant="ghost"
                size="icon"
                onClick={handlePrev}
                className="h-7 w-7 rounded-lg cursor-pointer hover:bg-muted/40"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleNext}
                className="h-7 w-7 rounded-lg cursor-pointer hover:bg-muted/40"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-foreground capitalize min-w-[180px]">
              {monthName}
            </h2>
          </div>

          {/* View Mode Switcher Buttons */}
          <div className="flex items-center p-1 rounded-xl bg-muted/20 border border-border/40 overflow-x-auto gap-1">
            {(
              [
                { id: "dia", label: "Dia", icon: Clock },
                { id: "semana", label: "Semana", icon: CalendarIcon },
                { id: "mes", label: "Mês", icon: Kanban },
                { id: "agenda", label: "Agenda", icon: ListTodo },
                { id: "timeline", label: "Timeline", icon: RefreshCw },
              ] as const
            ).map((v) => {
              const Icon = v.icon;
              const isActive = viewMode === v.id;
              return (
                <button
                  key={v.id}
                  onClick={() => setViewMode(v.id as CalendarViewMode)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-amber-500 text-slate-950 font-bold shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{v.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-border/30">
          <div className="md:col-span-5 relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por responsável, fornecedor, equipe ou título..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs rounded-xl bg-muted/10 border-border/50"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="md:col-span-4 flex items-center gap-1 overflow-x-auto">
            {["todos", "Vistoria", "Entrega", "Execução", "Reunião", "Pagamento"].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer shrink-0 ${
                  categoryFilter === cat
                    ? "bg-amber-500/20 text-amber-500 border border-amber-500/40"
                    : "text-muted-foreground hover:text-foreground bg-muted/10 border border-transparent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Priority Filter */}
          <div className="md:col-span-3 flex items-center justify-end gap-1.5">
            <span className="text-[11px] text-muted-foreground font-semibold">Prioridade:</span>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="h-8 text-xs rounded-xl bg-muted/20 border border-border/50 px-2 text-foreground font-medium cursor-pointer"
            >
              <option value="todos">Todas</option>
              <option value="Baixa">Baixa</option>
              <option value="Média">Média</option>
              <option value="Alta">Alta</option>
              <option value="Urgente">Urgente</option>
            </select>
          </div>
        </div>
      </GlassCard>

      {/* RENDER VIEWS ACCORDING TO viewMode */}

      {/* 1. MÊS (MONTH VIEW) */}
      {viewMode === "mes" && (
        <MonthView currentDate={currentDate} tasks={filteredTasks} onSelectTask={setSelectedTask} />
      )}

      {/* 2. SEMANA (WEEK VIEW) */}
      {viewMode === "semana" && (
        <WeekView currentDate={currentDate} tasks={filteredTasks} onSelectTask={setSelectedTask} />
      )}

      {/* 3. DIA (DAY VIEW) */}
      {viewMode === "dia" && (
        <DayView
          currentDate={currentDate}
          tasks={filteredTasks}
          onSelectTask={setSelectedTask}
          onToggleChecklist={toggleChecklistItem}
        />
      )}

      {/* 4. AGENDA (AGENDA / LIST VIEW) */}
      {viewMode === "agenda" && (
        <AgendaView
          tasks={filteredTasks}
          onSelectTask={setSelectedTask}
          onToggleChecklist={toggleChecklistItem}
        />
      )}

      {/* 5. TIMELINE / GANTT VIEW */}
      {viewMode === "timeline" && (
        <TimelineView
          currentDate={currentDate}
          tasks={filteredTasks}
          onSelectTask={setSelectedTask}
        />
      )}

      {/* TASK DETAIL & EDIT MODAL */}
      {selectedTask && (
        <Dialog open={!!selectedTask} onOpenChange={() => setSelectedTask(null)}>
          <DialogContent className="border-border/80 bg-background/95 backdrop-blur-2xl max-w-2xl rounded-2xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
            <DialogHeader className="border-b border-border/40 pb-4 space-y-2">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className="text-[10px] border-amber-500/40 text-amber-500 bg-amber-500/10 uppercase"
                  >
                    {selectedTask.category}
                  </Badge>
                  <PriorityBadge priority={selectedTask.prioridade} />
                </div>
                <StatusBadge status={selectedTask.status} />
              </div>
              <DialogTitle className="font-display text-xl font-bold text-foreground">
                {selectedTask.title}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground flex items-center gap-3">
                <span className="flex items-center gap-1 text-foreground font-mono">
                  <CalendarIcon className="h-3.5 w-3.5 text-amber-500" />
                  {selectedTask.startDate} até {selectedTask.endDate}
                </span>
                <span className="flex items-center gap-1 font-mono text-muted-foreground">
                  <Clock className="h-3.5 w-3.5 text-amber-500" />
                  {selectedTask.startTime} - {selectedTask.endTime}
                </span>
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-5 pt-3">
              {/* Progress Bar & Percentage */}
              <div className="p-3.5 rounded-xl bg-muted/20 border border-border/40 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold flex items-center gap-1.5">
                    <CheckSquare className="h-4 w-4 text-amber-500" /> Progresso da Tarefa
                  </span>
                  <span className="font-mono font-bold text-amber-500 text-sm">
                    {selectedTask.percentual}%
                  </span>
                </div>
                <Progress value={selectedTask.percentual} className="h-2.5 bg-muted/40" />
              </div>

              {/* Responsible, Team, Supplier Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-muted/10 border border-border/40 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
                    <User className="h-3.5 w-3.5 text-amber-500" /> Responsável
                  </div>
                  <p className="text-xs font-medium text-foreground">
                    {selectedTask.responsavel || "—"}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-muted/10 border border-border/40 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
                    <Users className="h-3.5 w-3.5 text-amber-500" /> Equipe
                  </div>
                  <p className="text-xs font-medium text-foreground">
                    {selectedTask.equipe || "—"}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-muted/10 border border-border/40 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
                    <Building2 className="h-3.5 w-3.5 text-amber-500" /> Fornecedor
                  </div>
                  <p className="text-xs font-medium text-foreground">
                    {selectedTask.fornecedor || "—"}
                  </p>
                </div>
              </div>

              {/* Checklist Section */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <ListTodo className="h-4 w-4 text-amber-500" /> Checklist de Verificação (
                    {selectedTask.checklist.filter((c) => c.done).length}/
                    {selectedTask.checklist.length})
                  </h4>
                  <span className="text-[10px] text-muted-foreground">
                    Clique para marcar/desmarcar
                  </span>
                </div>

                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  {selectedTask.checklist.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => toggleChecklistItem(selectedTask.id, item.id)}
                      className={`w-full flex items-center gap-2.5 p-2 rounded-xl text-xs transition-all border text-left cursor-pointer ${
                        item.done
                          ? "bg-amber-500/10 border-amber-500/30 text-muted-foreground line-through"
                          : "bg-muted/20 border-border/40 text-foreground hover:bg-muted/30"
                      }`}
                    >
                      <div
                        className={`h-4 w-4 rounded grid place-items-center shrink-0 ${item.done ? "bg-amber-500 text-slate-950" : "border border-border/80"}`}
                      >
                        {item.done && <Check className="h-3 w-3 stroke-[3]" />}
                      </div>
                      <span>{item.text}</span>
                    </button>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Input
                    placeholder="Adicionar novo item ao checklist..."
                    value={newChecklistText}
                    onChange={(e) => setNewChecklistText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddChecklistItem()}
                    className="h-8 text-xs rounded-xl bg-muted/10 border-border/40"
                  />
                  <Button
                    size="sm"
                    onClick={handleAddChecklistItem}
                    className="h-8 rounded-xl text-xs bg-amber-500 text-slate-950 hover:bg-amber-600 font-semibold cursor-pointer shrink-0"
                  >
                    Adicionar
                  </Button>
                </div>
              </div>

              {/* Dependencies Section */}
              {selectedTask.dependencias.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <LinkIcon className="h-4 w-4 text-amber-500" /> Dependências Técnicas
                  </h4>
                  <div className="space-y-1">
                    {selectedTask.dependencias.map((dep, idx) => (
                      <div
                        key={idx}
                        className="p-2 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs flex items-center gap-2"
                      >
                        <AlertTriangle className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        <span className="text-foreground/90">{dep}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Photos & Documents */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {/* Photos */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <ImageIcon className="h-4 w-4 text-amber-500" /> Fotos da Obra (
                      {selectedTask.fotos.length})
                    </h4>
                    <button
                      onClick={handleUploadPhotoMock}
                      className="text-[11px] text-amber-500 hover:underline font-semibold cursor-pointer"
                    >
                      + Anexar Foto
                    </button>
                  </div>

                  {selectedTask.fotos.length === 0 ? (
                    <p className="text-[11px] text-muted-foreground italic">
                      Nenhuma foto registrada.
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      {selectedTask.fotos.map((photo) => (
                        <div
                          key={photo.id}
                          className="relative rounded-xl overflow-hidden border border-border/40 group bg-muted/20"
                        >
                          {photo.url ? (
                            <img
                              src={photo.url}
                              alt={photo.name}
                              className="h-20 w-full object-cover"
                            />
                          ) : (
                            <div className="h-20 grid place-items-center bg-muted/40 text-xs text-muted-foreground font-mono">
                              [Foto]
                            </div>
                          )}
                          <div className="p-1 text-[9px] bg-background/90 font-mono truncate">
                            {photo.name}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Documents */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <Paperclip className="h-4 w-4 text-amber-500" /> Documentos & NFs (
                      {selectedTask.documentos.length})
                    </h4>
                    <button
                      onClick={handleUploadDocMock}
                      className="text-[11px] text-amber-500 hover:underline font-semibold cursor-pointer"
                    >
                      + Anexar Doc
                    </button>
                  </div>

                  {selectedTask.documentos.length === 0 ? (
                    <p className="text-[11px] text-muted-foreground italic">
                      Nenhum documento anexado.
                    </p>
                  ) : (
                    <div className="space-y-1.5">
                      {selectedTask.documentos.map((doc) => (
                        <div
                          key={doc.id}
                          className="p-2 rounded-xl bg-muted/20 border border-border/40 flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-2 truncate">
                            <FileText className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                            <span className="truncate font-medium">{doc.name}</span>
                          </div>
                          <span className="text-[9px] font-mono text-muted-foreground shrink-0">
                            {doc.size}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Notes */}
              {selectedTask.notas && (
                <div className="p-3 rounded-xl bg-muted/20 border border-border/40 space-y-1">
                  <span className="text-[11px] font-semibold text-muted-foreground">
                    Observações Técnicas:
                  </span>
                  <p className="text-xs text-foreground/90 leading-relaxed">{selectedTask.notas}</p>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* NEW TASK / EVENT DIALOG */}
      <Dialog open={isNewTaskDialogOpen} onOpenChange={setIsNewTaskDialogOpen}>
        <DialogContent className="border-border/80 bg-background/95 backdrop-blur-2xl max-w-xl rounded-2xl p-6 shadow-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold">
              Agendar Novo Evento / Tarefa
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Cadastre todos os detalhes operacionais, fornecedores, equipes e arquivos.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateTask} className="space-y-4 pt-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Título do Evento *</label>
              <Input
                placeholder="Ex: Assentamento de Revestimento na Varanda Gourmet"
                value={formData.title || ""}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="h-9 text-xs rounded-xl bg-muted/10 border-border/50"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Categoria</label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value as TaskCategory })
                  }
                  className="w-full h-9 text-xs rounded-xl bg-muted/20 border border-border/50 px-3 text-foreground font-medium"
                >
                  <option value="Vistoria">Vistoria</option>
                  <option value="Entrega">Entrega</option>
                  <option value="Execução">Execução</option>
                  <option value="Reunião">Reunião</option>
                  <option value="Pagamento">Pagamento</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Prioridade</label>
                <select
                  value={formData.prioridade}
                  onChange={(e) =>
                    setFormData({ ...formData, prioridade: e.target.value as TaskPriority })
                  }
                  className="w-full h-9 text-xs rounded-xl bg-muted/20 border border-border/50 px-3 text-foreground font-medium"
                >
                  <option value="Baixa">Baixa</option>
                  <option value="Média">Média</option>
                  <option value="Alta">Alta</option>
                  <option value="Urgente">Urgente</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Data Início</label>
                <Input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="h-9 text-xs rounded-xl bg-muted/10 border-border/50"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Data Fim</label>
                <Input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  className="h-9 text-xs rounded-xl bg-muted/10 border-border/50"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Hora Início</label>
                <Input
                  type="time"
                  value={formData.startTime}
                  onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  className="h-9 text-xs rounded-xl bg-muted/10 border-border/50"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Hora Fim</label>
                <Input
                  type="time"
                  value={formData.endTime}
                  onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  className="h-9 text-xs rounded-xl bg-muted/10 border-border/50"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Responsável</label>
                <Input
                  placeholder="Ex: Eng. Rodrigo Silva"
                  value={formData.responsavel || ""}
                  onChange={(e) => setFormData({ ...formData, responsavel: e.target.value })}
                  className="h-9 text-xs rounded-xl bg-muted/10 border-border/50"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Equipe</label>
                <Input
                  placeholder="Ex: Equipe de Azulejistas"
                  value={formData.equipe || ""}
                  onChange={(e) => setFormData({ ...formData, equipe: e.target.value })}
                  className="h-9 text-xs rounded-xl bg-muted/10 border-border/50"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Fornecedor</label>
                <Input
                  placeholder="Ex: Portobello Revestimentos"
                  value={formData.fornecedor || ""}
                  onChange={(e) => setFormData({ ...formData, fornecedor: e.target.value })}
                  className="h-9 text-xs rounded-xl bg-muted/10 border-border/50"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Notas e Observações</label>
              <textarea
                rows={3}
                placeholder="Detalhes sobre a entrega, instrução de recebimento ou escopo de trabalho..."
                value={formData.notas || ""}
                onChange={(e) => setFormData({ ...formData, notas: e.target.value })}
                className="w-full text-xs rounded-xl bg-muted/10 border border-border/50 p-2.5 text-foreground"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-border/40">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsNewTaskDialogOpen(false)}
                className="rounded-xl h-9 text-xs font-semibold cursor-pointer"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="rounded-xl h-9 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 cursor-pointer"
              >
                Salvar no Calendário
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}

/* ==================== SUB-COMPONENTS & VIEWS ==================== */

// Priority Badge Helper
function PriorityBadge({ priority }: { priority: TaskPriority }) {
  switch (priority) {
    case "Urgente":
      return (
        <Badge className="bg-red-500/20 text-red-400 border-red-500/40 text-[10px] font-bold">
          🔥 Urgente
        </Badge>
      );
    case "Alta":
      return (
        <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/40 text-[10px] font-bold">
          ⚡ Alta
        </Badge>
      );
    case "Média":
      return (
        <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/40 text-[10px] font-bold">
          • Média
        </Badge>
      );
    default:
      return (
        <Badge className="bg-slate-500/20 text-slate-300 border-slate-500/40 text-[10px] font-bold">
          • Baixa
        </Badge>
      );
  }
}

// Status Badge Helper
function StatusBadge({ status }: { status: TaskStatus }) {
  switch (status) {
    case "Concluído":
      return (
        <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/40 text-[10px] font-bold">
          ✓ Concluído
        </Badge>
      );
    case "Em Andamento":
      return (
        <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/40 text-[10px] font-bold">
          ⏳ Em Andamento
        </Badge>
      );
    case "Em Atraso":
      return (
        <Badge className="bg-red-500/20 text-red-400 border-red-500/40 text-[10px] font-bold">
          ⚠️ Em Atraso
        </Badge>
      );
    default:
      return (
        <Badge className="bg-zinc-500/20 text-zinc-400 border-zinc-500/40 text-[10px] font-bold">
          🗓️ Planejado
        </Badge>
      );
  }
}

/* 1. MONTH VIEW COMPONENT */
function MonthView({
  currentDate,
  tasks,
  onSelectTask,
}: {
  currentDate: Date;
  tasks: TaskEvent[];
  onSelectTask: (t: TaskEvent) => void;
}) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay(); // 0 = Sun

  const diasSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

  // Group tasks by day string YYYY-MM-DD
  const tasksByDay = useMemo(() => {
    const map: Record<string, TaskEvent[]> = {};
    tasks.forEach((t) => {
      if (!map[t.startDate]) map[t.startDate] = [];
      map[t.startDate].push(t);
    });
    return map;
  }, [tasks]);

  return (
    <GlassCard className="p-3 sm:p-5">
      {/* Day of Week Headers */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2 text-center text-xs font-bold text-muted-foreground uppercase tracking-wider">
        {diasSemana.map((d) => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Grid Cells */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {/* Leading Empty Cells */}
        {Array.from({ length: firstDayIndex }).map((_, i) => (
          <div
            key={`empty-${i}`}
            className="min-h-24 rounded-xl bg-muted/10 border border-border/10 opacity-20"
          />
        ))}

        {/* Month Days */}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const dayNum = i + 1;
          const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;
          const dayTasks = tasksByDay[dateStr] || [];
          const isToday = year === 2026 && month === 6 && dayNum === 28;

          return (
            <div
              key={dayNum}
              className={`min-h-28 sm:min-h-32 p-2 rounded-xl border transition-all flex flex-col justify-between ${
                isToday
                  ? "bg-amber-500/10 border-amber-500/50 ring-1 ring-amber-500/40"
                  : "bg-muted/15 border-border/40 hover:bg-muted/25"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-bold font-mono ${
                    isToday
                      ? "h-5 w-5 rounded-full bg-amber-500 text-slate-950 grid place-items-center"
                      : "text-foreground"
                  }`}
                >
                  {dayNum}
                </span>
                {dayTasks.length > 0 && (
                  <span className="text-[10px] font-bold text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded-full border border-amber-500/20">
                    {dayTasks.length}
                  </span>
                )}
              </div>

              {/* Task Chips */}
              <div className="space-y-1 mt-1 flex-1 overflow-y-auto max-h-24">
                {dayTasks.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => onSelectTask(t)}
                    className="w-full text-left p-1.5 rounded-lg bg-card hover:bg-accent border border-border/60 transition-all text-[11px] block cursor-pointer group space-y-0.5"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-semibold text-foreground truncate group-hover:text-amber-500 transition-colors">
                        {t.title}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[9px] text-muted-foreground font-mono">
                      <span>{t.startTime}</span>
                      <span className="text-amber-500 font-bold">{t.percentual}%</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}

/* 2. WEEK VIEW COMPONENT */
function WeekView({
  currentDate,
  tasks,
  onSelectTask,
}: {
  currentDate: Date;
  tasks: TaskEvent[];
  onSelectTask: (t: TaskEvent) => void;
}) {
  // Compute start of week (Sunday)
  const startOfWeek = useMemo(() => {
    const d = new Date(currentDate);
    const day = d.getDay();
    d.setDate(d.getDate() - day);
    return d;
  }, [currentDate]);

  const weekDays = useMemo(() => {
    return Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(startOfWeek);
      d.setDate(d.getDate() + i);
      const str = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const dayName = d.toLocaleString("pt-BR", { weekday: "short" });
      return { date: d, str, dayName, dayNum: d.getDate() };
    });
  }, [startOfWeek]);

  const hours = [
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
  ];

  return (
    <GlassCard className="p-3 sm:p-5 overflow-x-auto">
      <div className="min-w-[700px]">
        {/* Days Header */}
        <div className="grid grid-cols-8 gap-2 border-b border-border/40 pb-3 mb-3">
          <div className="text-xs text-muted-foreground font-bold text-center self-center">
            Hora
          </div>
          {weekDays.map((wd) => {
            const isToday = wd.str === "2026-07-28";
            return (
              <div key={wd.str} className="text-center space-y-0.5">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase">
                  {wd.dayName}
                </span>
                <div
                  className={`text-sm font-mono font-bold ${
                    isToday ? "text-amber-500 bg-amber-500/10 rounded-lg py-0.5" : "text-foreground"
                  }`}
                >
                  {wd.dayNum}
                </div>
              </div>
            );
          })}
        </div>

        {/* Hour Grid Rows */}
        <div className="space-y-2">
          {hours.map((hr) => (
            <div
              key={hr}
              className="grid grid-cols-8 gap-2 min-h-16 items-start border-b border-border/20 pb-2"
            >
              <div className="text-xs font-mono font-bold text-muted-foreground text-center pt-1">
                {hr}
              </div>

              {weekDays.map((wd) => {
                const dayHourTasks = tasks.filter(
                  (t) => t.startDate === wd.str && t.startTime.startsWith(hr.slice(0, 2)),
                );

                return (
                  <div key={wd.str} className="space-y-1">
                    {dayHourTasks.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => onSelectTask(t)}
                        className="w-full text-left p-2 rounded-xl bg-card hover:bg-accent border border-amber-500/40 transition-all text-xs space-y-1 cursor-pointer shadow-sm group"
                      >
                        <div className="font-bold text-foreground text-[11px] leading-tight truncate group-hover:text-amber-500">
                          {t.title}
                        </div>
                        <div className="flex items-center justify-between text-[9px] text-muted-foreground font-mono">
                          <span>
                            {t.startTime} - {t.endTime}
                          </span>
                          <span className="text-amber-500 font-bold">{t.percentual}%</span>
                        </div>
                      </button>
                    ))}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}

/* 3. DAY VIEW COMPONENT */
function DayView({
  currentDate,
  tasks,
  onSelectTask,
  onToggleChecklist,
}: {
  currentDate: Date;
  tasks: TaskEvent[];
  onSelectTask: (t: TaskEvent) => void;
  onToggleChecklist: (taskId: string, itemId: string) => void;
}) {
  const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(
    currentDate.getDate(),
  ).padStart(2, "0")}`;

  const dayTasks = tasks.filter((t) => t.startDate === dateStr);

  return (
    <div className="space-y-4">
      <GlassCard className="p-4 sm:p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-border/40 pb-3">
          <div>
            <h3 className="font-display text-lg font-bold text-foreground">
              Agenda do Dia:{" "}
              {currentDate.toLocaleDateString("pt-BR", {
                weekday: "long",
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </h3>
            <p className="text-xs text-muted-foreground">
              {dayTasks.length} compromissos agendados para este dia.
            </p>
          </div>
          <Badge className="bg-amber-500/10 border-amber-500/40 text-amber-500 font-mono text-xs">
            {dayTasks.length} Tarefas
          </Badge>
        </div>

        {dayTasks.length === 0 ? (
          <div className="p-8 text-center space-y-2 border border-dashed border-border/50 rounded-2xl bg-muted/5">
            <CalendarIcon className="h-8 w-8 text-muted-foreground mx-auto opacity-50" />
            <p className="text-xs font-semibold text-muted-foreground">
              Nenhum evento agendado para esta data.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {dayTasks.map((task) => (
              <div
                key={task.id}
                className="p-4 rounded-2xl bg-muted/20 border border-border/60 hover:border-amber-500/50 transition-all space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <PriorityBadge priority={task.prioridade} />
                      <StatusBadge status={task.status} />
                      <span className="text-xs font-mono font-bold text-amber-500">
                        {task.startTime} - {task.endTime}
                      </span>
                    </div>
                    <h4
                      onClick={() => onSelectTask(task)}
                      className="font-display text-base font-bold text-foreground hover:text-amber-500 cursor-pointer transition-colors"
                    >
                      {task.title}
                    </h4>
                  </div>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onSelectTask(task)}
                    className="rounded-xl text-xs gap-1 border-border/60 cursor-pointer self-start sm:self-center"
                  >
                    <Eye className="h-3.5 w-3.5 text-amber-500" /> Detalhes
                  </Button>
                </div>

                {/* Info Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs pt-1">
                  <span className="text-muted-foreground">
                    Responsável: <strong className="text-foreground">{task.responsavel}</strong>
                  </span>
                  <span className="text-muted-foreground">
                    Equipe: <strong className="text-foreground">{task.equipe}</strong>
                  </span>
                  <span className="text-muted-foreground">
                    Fornecedor: <strong className="text-foreground">{task.fornecedor}</strong>
                  </span>
                </div>

                {/* Progress */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-semibold text-muted-foreground">
                    <span>Progresso</span>
                    <span className="text-amber-500">{task.percentual}%</span>
                  </div>
                  <Progress value={task.percentual} className="h-2 bg-muted/40" />
                </div>

                {/* Quick Checklist Toggle */}
                {task.checklist.length > 0 && (
                  <div className="pt-2 border-t border-border/30 space-y-1.5">
                    <span className="text-[11px] font-bold text-muted-foreground">
                      Checklist Rápido:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {task.checklist.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => onToggleChecklist(task.id, item.id)}
                          className={`flex items-center gap-2 p-1.5 rounded-lg text-xs transition-all text-left cursor-pointer ${
                            item.done
                              ? "bg-amber-500/10 text-muted-foreground line-through"
                              : "bg-card text-foreground hover:bg-accent border border-border/40"
                          }`}
                        >
                          <div
                            className={`h-3.5 w-3.5 rounded grid place-items-center shrink-0 ${
                              item.done ? "bg-amber-500 text-slate-950" : "border border-border/80"
                            }`}
                          >
                            {item.done && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                          </div>
                          <span className="truncate">{item.text}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}

/* 4. AGENDA VIEW COMPONENT */
function AgendaView({
  tasks,
  onSelectTask,
  onToggleChecklist,
}: {
  tasks: TaskEvent[];
  onSelectTask: (t: TaskEvent) => void;
  onToggleChecklist: (taskId: string, itemId: string) => void;
}) {
  // Sort tasks by date
  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => a.startDate.localeCompare(b.startDate));
  }, [tasks]);

  return (
    <GlassCard className="p-4 sm:p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-border/40 pb-3">
        <div>
          <h3 className="font-display text-lg font-bold text-foreground">Visão Geral da Agenda</h3>
          <p className="text-xs text-muted-foreground">
            Lista cronológica detalhada com filtros ativos.
          </p>
        </div>
        <Badge variant="outline" className="text-xs font-mono border-amber-500/30 text-amber-500">
          {sortedTasks.length} Registros
        </Badge>
      </div>

      <div className="space-y-3">
        {sortedTasks.length === 0 ? (
          <p className="text-center text-xs text-muted-foreground py-8">
            Nenhuma tarefa encontrada.
          </p>
        ) : (
          sortedTasks.map((t) => (
            <div
              key={t.id}
              className="p-4 rounded-2xl bg-muted/15 border border-border/40 hover:border-amber-500/40 transition-all space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-lg border border-amber-500/20">
                      📅 {t.startDate}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      {t.startTime} - {t.endTime}
                    </span>
                    <PriorityBadge priority={t.prioridade} />
                    <StatusBadge status={t.status} />
                  </div>
                  <h4
                    onClick={() => onSelectTask(t)}
                    className="font-display text-base font-bold text-foreground hover:text-amber-500 cursor-pointer transition-colors"
                  >
                    {t.title}
                  </h4>
                </div>

                <Button
                  size="sm"
                  onClick={() => onSelectTask(t)}
                  className="rounded-xl text-xs bg-amber-500 text-slate-950 font-semibold hover:bg-amber-600 cursor-pointer self-start sm:self-center"
                >
                  Ver Detalhes Complete
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs pt-1 border-t border-border/20">
                <div className="flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                  <span className="truncate">
                    Responsável: <strong className="text-foreground">{t.responsavel}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                  <span className="truncate">
                    Equipe: <strong className="text-foreground">{t.equipe}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                  <span className="truncate">
                    Fornecedor: <strong className="text-foreground">{t.fornecedor}</strong>
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-bold text-muted-foreground">
                  <span>Conclusão</span>
                  <span className="text-amber-500">{t.percentual}%</span>
                </div>
                <Progress value={t.percentual} className="h-2 bg-muted/40" />
              </div>
            </div>
          ))
        )}
      </div>
    </GlassCard>
  );
}

/* 5. TIMELINE / GANTT VIEW COMPONENT */
function TimelineView({
  currentDate,
  tasks,
  onSelectTask,
}: {
  currentDate: Date;
  tasks: TaskEvent[];
  onSelectTask: (t: TaskEvent) => void;
}) {
  // Timeline dates span from July 26 to August 5
  const timelineDates = [
    "2026-07-26",
    "2026-07-27",
    "2026-07-28",
    "2026-07-29",
    "2026-07-30",
    "2026-07-31",
    "2026-08-01",
    "2026-08-02",
    "2026-08-03",
    "2026-08-04",
  ];

  return (
    <GlassCard className="p-4 sm:p-6 space-y-4 overflow-x-auto">
      <div className="min-w-[850px]">
        <div className="flex items-center justify-between border-b border-border/40 pb-3 mb-4">
          <div>
            <h3 className="font-display text-lg font-bold text-foreground">
              Timeline Gantt de Execução
            </h3>
            <p className="text-xs text-muted-foreground">
              Visualização do fluxo de trabalho, dependências e prazos de entrega.
            </p>
          </div>
          <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/30 text-xs">
            Gantt Chart
          </Badge>
        </div>

        {/* Timeline Header Dates */}
        <div className="grid grid-cols-12 gap-2 border-b border-border/40 pb-2 mb-3 text-center">
          <div className="col-span-4 text-xs font-bold text-muted-foreground text-left pl-2">
            Tarefa / Atividade
          </div>
          <div className="col-span-8 grid grid-cols-10 gap-1 text-[10px] font-bold text-muted-foreground font-mono">
            {timelineDates.map((d) => {
              const dayNum = d.split("-")[2];
              const isToday = d === "2026-07-28";
              return (
                <div
                  key={d}
                  className={`py-1 rounded ${isToday ? "bg-amber-500 text-slate-950 font-bold" : "bg-muted/10"}`}
                >
                  {dayNum}/07
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline Rows */}
        <div className="space-y-3">
          {tasks.map((t) => {
            const startIdx = timelineDates.indexOf(t.startDate);
            const endIdx = timelineDates.indexOf(t.endDate);

            const gridStart = startIdx >= 0 ? startIdx + 1 : 1;
            const gridSpan = endIdx >= startIdx && endIdx >= 0 ? endIdx - startIdx + 1 : 1;

            return (
              <div
                key={t.id}
                className="grid grid-cols-12 gap-2 items-center p-2 rounded-xl bg-muted/15 border border-border/40 hover:bg-muted/30 transition-all"
              >
                <div
                  onClick={() => onSelectTask(t)}
                  className="col-span-4 space-y-0.5 cursor-pointer hover:text-amber-500 transition-colors pl-1"
                >
                  <div className="font-bold text-xs truncate text-foreground">{t.title}</div>
                  <div className="text-[10px] text-muted-foreground flex items-center gap-2">
                    <span>{t.responsavel}</span>
                    <span className="text-amber-500 font-bold">{t.percentual}%</span>
                  </div>
                </div>

                <div className="col-span-8 grid grid-cols-10 gap-1 relative h-8 items-center">
                  <div
                    style={{
                      gridColumnStart: gridStart,
                      gridColumnEnd: `span ${gridSpan}`,
                    }}
                    onClick={() => onSelectTask(t)}
                    className="h-7 rounded-lg bg-amber-500/20 border border-amber-500/60 hover:bg-amber-500/30 transition-all flex items-center justify-between px-2 cursor-pointer shadow-sm"
                  >
                    <span className="text-[10px] font-bold text-amber-400 truncate">{t.title}</span>
                    <span className="text-[9px] font-mono font-bold text-slate-950 bg-amber-500 px-1 rounded">
                      {t.percentual}%
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </GlassCard>
  );
}
