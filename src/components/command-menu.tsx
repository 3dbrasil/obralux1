import { useState, useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  LayoutDashboard,
  CalendarClock,
  CalendarDays,
  Wallet,
  ShoppingCart,
  Truck,
  Home,
  BookOpen,
  Plus,
  Search,
  Bell,
  FileText,
  Bot,
  Layers,
  Cpu,
  Camera,
  Boxes,
} from "lucide-react";

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="w-full flex items-center justify-between gap-3 h-9 px-3.5 rounded-full bg-muted/30 hover:bg-muted/50 border border-border/50 text-xs text-muted-foreground transition-all group"
      >
        <span className="flex items-center gap-2 truncate">
          <Search className="h-3.5 w-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
          <span className="truncate">Buscar em toda a obra…</span>
        </span>
        <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded border border-border/60 bg-muted/40 px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground/80">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Digite um comando ou busque na obra..." />
        <CommandList className="max-h-[360px]">
          <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>

          <CommandGroup heading="Navegação Principal">
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <LayoutDashboard className="h-4 w-4 text-muted-foreground" />
              <span>Dashboard Principal</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/notificacoes" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Bell className="h-4 w-4 text-muted-foreground" />
              <span>Notificações & Central de Alertas</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/relatorios" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <FileText className="h-4 w-4 text-muted-foreground" />
              <span>Central de Relatórios PDF & Excel</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/tijolinho" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Bot className="h-4 w-4 text-muted-foreground" />
              <span>IA Tijolinho · Assistente Virtual</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/planta-baixa" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Layers className="h-4 w-4 text-muted-foreground" />
              <span>Planta Baixa Interativa BIM</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/projetos" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <FileText className="h-4 w-4 text-muted-foreground" />
              <span>Central de Projetos (BIM/DWG/PDF)</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/modulos" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Cpu className="h-4 w-4 text-muted-foreground" />
              <span>10 Módulos Específicos de Engenharia</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/galeria" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Camera className="h-4 w-4 text-muted-foreground" />
              <span>Galeria Premium 4K</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/cronograma" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <CalendarClock className="h-4 w-4 text-muted-foreground" />
              <span>Cronograma Físico (Gantt S9)</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/calendario" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <CalendarDays className="h-4 w-4 text-muted-foreground" />
              <span>Calendário de Acabamentos</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/financeiro" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Wallet className="h-4 w-4 text-muted-foreground" />
              <span>Gestão Financeira & Despesas</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/compras" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              <span>Fluxo de Compras (Kanban)</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/estoque" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Boxes className="h-4 w-4 text-muted-foreground" />
              <span>Gestão de Estoque & Suprimentos</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/fornecedores" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Truck className="h-4 w-4 text-muted-foreground" />
              <span>Fornecedores & Contratos</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/ambientes" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Home className="h-4 w-4 text-muted-foreground" />
              <span>Acompanhamento por Ambientes</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/diario" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="h-4 w-4 text-muted-foreground" />
              <span>Diário de Obra</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Ações Rápidas">
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/cronograma" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Plus className="h-4 w-4 text-amber-500" />
              <span>Nova Tarefa no Cronograma</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/compras" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Plus className="h-4 w-4 text-amber-500" />
              <span>Nova Solicitação de Compra</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate({ to: "/diario" }))}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Plus className="h-4 w-4 text-amber-500" />
              <span>Registrar Diário de Hoje</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
