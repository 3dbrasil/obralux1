import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, Layers, BookOpen, DollarSign, Menu } from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";

export function MobileBottomNav() {
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const { toggleSidebar } = useSidebar();

  const navItems = [
    {
      title: "Início",
      url: "/",
      icon: LayoutDashboard,
    },
    {
      title: "Módulos",
      url: "/modulos",
      icon: Layers,
    },
    {
      title: "Tijolinho",
      url: "/tijolinho",
      highlight: true,
    },
    {
      title: "Diário",
      url: "/diario",
      icon: BookOpen,
    },
    {
      title: "Finanças",
      url: "/financeiro",
      icon: DollarSign,
    },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background/90 backdrop-blur-2xl border-t border-border/60 pb-safe px-1 pt-1 shadow-2xl transition-all">
      <div className="flex items-center justify-around h-14 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.url;

          if (item.highlight) {
            return (
              <Link
                key={item.url}
                to={item.url}
                from="/"
                className="relative -top-2 flex flex-col items-center justify-center cursor-pointer group shrink-0 px-2"
              >
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 flex items-center justify-center shadow-lg shadow-amber-500/25 ring-4 ring-background group-active:scale-95 transition-all">
                  <span className="text-xl">🧱</span>
                </div>
                <span className="text-[10px] font-extrabold text-amber-500 mt-0.5">Tijolinho</span>
              </Link>
            );
          }

          const Icon = item.icon!;

          return (
            <Link
              key={item.url}
              to={item.url}
              from="/"
              className={`flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-xl transition-all cursor-pointer ${
                isActive
                  ? "text-amber-500 font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <div
                className={`p-1 rounded-full transition-all ${
                  isActive ? "bg-amber-500/15 text-amber-500" : ""
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-[10px] tracking-tight leading-none mt-0.5">{item.title}</span>
            </Link>
          );
        })}

        <button
          onClick={toggleSidebar}
          type="button"
          className="flex flex-col items-center justify-center flex-1 py-1 px-1 text-muted-foreground hover:text-foreground cursor-pointer rounded-xl transition-all"
          title="Abrir Menu Completo"
        >
          <div className="p-1">
            <Menu className="h-5 w-5" />
          </div>
          <span className="text-[10px] tracking-tight leading-none mt-0.5">Mais</span>
        </button>
      </div>
    </nav>
  );
}
