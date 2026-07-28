import { Link, useRouterState } from "@tanstack/react-router";
import { useProject } from "@/lib/project-store";
import { ResetProjectDialog } from "@/components/reset-project-dialog";
import {
  LayoutDashboard,
  CalendarClock,
  Wallet,
  ShoppingCart,
  Truck,
  BookOpen,
  CalendarDays,
  Home,
  Building2,
  ChevronDown,
  Sparkles,
  CheckCircle2,
  Boxes,
  Layers,
  Camera,
  FileText,
  Cpu,
  Bot,
  Bell,
  PlusCircle,
  RotateCcw,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const items = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard, badge: "Live" },
  { title: "Notificações", url: "/notificacoes", icon: Bell, badge: "Push/WA" },
  { title: "Relatórios", url: "/relatorios", icon: FileText, badge: "PDF/XLS" },
  { title: "IA Tijolinho", url: "/tijolinho", icon: Bot, badge: "IA 2.0" },
  { title: "Planta Baixa", url: "/planta-baixa", icon: Layers, badge: "BIM" },
  { title: "Central de Projetos", url: "/projetos", icon: FileText, badge: "BIM 3D" },
  { title: "Módulos Específicos", url: "/modulos", icon: Cpu, badge: "10 Mód" },
  { title: "Galeria Premium", url: "/galeria", icon: Camera, badge: "4K" },
  { title: "Cronograma", url: "/cronograma", icon: CalendarClock, badge: "S9" },
  { title: "Calendário", url: "/calendario", icon: CalendarDays },
  { title: "Financeiro", url: "/financeiro", icon: Wallet, badge: "R$ 1.4M" },
  { title: "Compras", url: "/compras", icon: ShoppingCart },
  { title: "Estoque", url: "/estoque", icon: Boxes, badge: "Novo" },
  { title: "Fornecedores", url: "/fornecedores", icon: Truck },
  { title: "Ambientes", url: "/ambientes", icon: Home, badge: "9 Rms" },
  { title: "Diário de Obra", url: "/diario", icon: BookOpen },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const activeProject = useProject();

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-border/50 bg-sidebar/80 backdrop-blur-xl"
    >
      <SidebarHeader className="border-b border-sidebar-border/50 px-3 py-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex w-full items-center justify-between gap-2.5 rounded-xl p-2 text-left hover:bg-sidebar-accent/50 transition-all group">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg shadow-sm"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <Building2 className="h-4.5 w-4.5 text-primary-foreground" />
                </div>
                {!collapsed && (
                  <div className="flex flex-col min-w-0 leading-tight">
                    <span className="text-sm font-semibold tracking-tight text-sidebar-foreground truncate">
                      {activeProject.name}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-1.5 mt-0.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {activeProject.code}
                    </span>
                  </div>
                )}
              </div>
              {!collapsed && (
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="w-64 rounded-xl border-border/70 backdrop-blur-xl p-2 space-y-1"
          >
            <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Obra Ativa
            </div>
            <DropdownMenuItem className="flex items-center justify-between font-medium text-xs cursor-pointer rounded-lg bg-amber-500/10 text-amber-500">
              <span className="truncate">{activeProject.name}</span>
              <CheckCircle2 className="h-3.5 w-3.5 text-amber-500 shrink-0" />
            </DropdownMenuItem>
            <div className="my-1 border-t border-border/50" />
            <ResetProjectDialog
              trigger={
                <button className="flex w-full items-center gap-2 px-2 py-1.5 text-xs font-semibold text-amber-500 hover:bg-amber-500/10 rounded-lg transition-colors cursor-pointer text-left">
                  <PlusCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>Começar Nova Obra do Zero</span>
                </button>
              }
            />
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarHeader>

      <SidebarContent className="px-2 py-3">
        <SidebarGroup>
          {!collapsed && (
            <SidebarGroupLabel className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground/70 px-2 mb-1">
              Operação & Gestão
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const active = item.url === "/" ? pathname === "/" : pathname.startsWith(item.url);
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      tooltip={item.title}
                      className={`relative rounded-xl transition-all duration-200 ${
                        active
                          ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold shadow-xs"
                          : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/40"
                      }`}
                    >
                      <Link
                        to={item.url}
                        from="/"
                        className="flex items-center justify-between w-full gap-2.5 px-2.5 py-2"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <item.icon
                            className={`h-4 w-4 shrink-0 ${active ? "text-amber-500" : ""}`}
                          />
                          <span className="truncate text-xs">{item.title}</span>
                        </div>
                        {!collapsed && item.badge && (
                          <span
                            className={`text-[9px] font-medium px-1.5 py-0.5 rounded-full uppercase tracking-wider shrink-0 ${
                              active
                                ? "bg-amber-500/15 text-amber-500 border border-amber-500/30"
                                : "bg-muted/40 text-muted-foreground"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {!collapsed && (
        <SidebarFooter className="border-t border-sidebar-border/50 p-3 space-y-2">
          <div className="rounded-xl border border-border/50 bg-muted/20 p-3">
            <div className="flex items-center justify-between text-xs font-semibold text-foreground">
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                <span className="truncate max-w-[130px]">{activeProject.name}</span>
              </div>
              <span className="text-[10px] text-amber-500 font-bold">
                {activeProject.progress}%
              </span>
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground leading-relaxed truncate">
              {activeProject.client}
            </p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-muted/60 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${activeProject.progress}%`, background: "var(--gradient-gold)" }}
              />
            </div>
          </div>

          <ResetProjectDialog
            trigger={
              <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 py-2 text-xs font-semibold text-amber-500 hover:bg-amber-500/20 transition-all cursor-pointer">
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Limpar & Iniciar do Zero</span>
              </button>
            }
          />
        </SidebarFooter>
      )}
    </Sidebar>
  );
}
