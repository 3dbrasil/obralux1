import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { notificationsStore, useNotifications } from "@/lib/notifications";
import { useProject } from "@/lib/project-store";
import { ResetProjectDialog } from "@/components/reset-project-dialog";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Bell, Sparkles, User, Check, AlertTriangle } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { ThemeToggle } from "@/components/theme-toggle";
import { CommandMenu } from "@/components/command-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { TijolinhoWidget } from "@/components/tijolinho-widget";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center space-y-4">
        <h1 className="text-8xl font-black tracking-tighter text-muted-foreground/30 font-display">
          404
        </h1>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">Página não encontrada</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          O caminho solicitado não existe ou foi movido para outro módulo da obra.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
          >
            Voltar ao Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center space-y-4">
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          Falha no carregamento do módulo
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Ocorreu um erro ao inicializar esta visualização. Você pode recarregar a aplicação ou
          voltar ao dashboard.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-all hover:bg-primary/90 cursor-pointer"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-xl border border-input bg-background px-4 py-2 text-xs font-semibold text-foreground transition-all hover:bg-accent"
          >
            Ir ao Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content:
          "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover",
      },
      { name: "theme-color", content: "#0f172a" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { title: "Obralux Mobile App · Gestão Premium de Obras" },
      {
        name: "description",
        content:
          "Obralux é o software SaaS premium para gestão de obras, cronogramas, custos, suprimentos, ambientes e diários de obra de alto padrão.",
      },
      {
        name: "keywords",
        content:
          "gestão de obras, software de engenharia, reformas alto padrão, diario de obra, curva s, orçamentos, cronograma físico financeiro",
      },
      { name: "author", content: "Obralux SaaS Technologies" },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { property: "og:title", content: "Obralux · Gestão Premium de Obras" },
      {
        property: "og:description",
        content:
          "SaaS Premium de gestão de obras com padrão executivo, inteligência e controle financeiro.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Obralux SaaS" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Obralux · Gestão Premium de Obras" },
      {
        name: "twitter:description",
        content: "Plataforma completa de controle executivo, suprimentos e diário de obras.",
      },
    ],
    links: [
      { rel: "canonical", href: "https://obralux.app" },
      { rel: "dns-prefetch", href: "https://fonts.googleapis.com" },
      { rel: "dns-prefetch", href: "https://fonts.gstatic.com" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareApplication",
              name: "Obralux",
              operatingSystem: "All",
              applicationCategory: "BusinessApplication",
              description:
                "Plataforma SaaS Premium para gestão inteligente de obras, cronogramas, suprimentos e orçamentos.",
              offers: {
                "@type": "Offer",
                price: "0.00",
                priceCurrency: "BRL",
              },
            },
            {
              "@type": "Organization",
              name: "Obralux SaaS Technologies",
              url: "https://obralux.app",
              logo: "https://obralux.app/assets/logo.png",
              sameAs: [],
            },
            {
              "@type": "WebSite",
              name: "Obralux",
              url: "https://obralux.app",
              inLanguage: "pt-BR",
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { notifications, unreadCount } = useNotifications();
  const activeProject = useProject();

  return (
    <QueryClientProvider client={queryClient}>
      <SidebarProvider defaultOpen={true}>
        <div className="min-h-screen flex w-full bg-background text-foreground selection:bg-amber-500/20 selection:text-amber-500">
          <AppSidebar />
          <div className="flex-1 flex flex-col min-w-0">
            {/* Top Navbar */}
            <header className="h-14 flex items-center justify-between gap-3 border-b border-border/50 px-4 md:px-6 backdrop-blur-xl bg-background/70 sticky top-0 z-30 transition-all">
              <div className="flex items-center gap-3">
                <SidebarTrigger className="h-8 w-8 rounded-lg hover:bg-muted/50 transition-colors" />
                <div className="h-4 w-px bg-border/60 hidden sm:block" />
                <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <span className="text-foreground font-semibold truncate max-w-[200px]">
                    {activeProject.name}
                  </span>
                  <span className="text-muted-foreground/40">•</span>
                  <span>{activeProject.code}</span>
                </div>
              </div>

              {/* Command Palette Trigger */}
              <div className="flex-1 max-w-sm mx-2">
                <CommandMenu />
              </div>

              {/* Right Controls */}
              <div className="flex items-center gap-2 shrink-0">
                <ResetProjectDialog />
                <ThemeToggle />

                {/* Notifications Popover */}
                <Popover>
                  <PopoverTrigger asChild>
                    <button className="relative h-9 w-9 grid place-items-center rounded-full border border-border/50 bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer text-muted-foreground hover:text-foreground">
                      <Bell className="h-4 w-4" />
                      {unreadCount > 0 && (
                        <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-amber-500 ring-2 ring-background animate-pulse" />
                      )}
                    </button>
                  </PopoverTrigger>
                  <PopoverContent
                    align="end"
                    className="w-80 rounded-2xl border-border/70 p-4 backdrop-blur-xl shadow-xl space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-border/50 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold tracking-tight">
                          Notificações da Obra
                        </span>
                        {unreadCount > 0 && (
                          <Badge
                            variant="secondary"
                            className="text-[10px] px-1.5 py-0 h-4 rounded-full bg-amber-500/20 text-amber-500"
                          >
                            {unreadCount} novas
                          </Badge>
                        )}
                      </div>
                      <Link
                        to="/notificacoes"
                        from="/"
                        className="text-[10px] font-semibold text-amber-500 cursor-pointer hover:underline"
                      >
                        Ver todas
                      </Link>
                    </div>

                    <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                      {notifications.slice(0, 4).map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => notificationsStore.markAsRead(notif.id)}
                          className={`rounded-xl border p-2.5 space-y-1 transition-all cursor-pointer ${
                            notif.status === "unread"
                              ? "border-amber-500/30 bg-amber-500/5"
                              : "border-border/40 bg-muted/20"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-foreground truncate max-w-[180px]">
                              {notif.title}
                            </span>
                            <span className="text-[10px] text-muted-foreground">
                              {new Date(notif.createdAt).toLocaleTimeString("pt-BR", {
                                hour: "2-digit",
                                minute: "2-digit",
                                timeZone: "America/Sao_Paulo",
                              })}
                            </span>
                          </div>
                          <p className="text-[11px] text-muted-foreground line-clamp-2">
                            {notif.message}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-1 text-center border-t border-border/40">
                      <Link
                        to="/notificacoes"
                        from="/"
                        className="text-[11px] font-bold text-amber-500 hover:underline inline-flex items-center gap-1"
                      >
                        Central de Notificações & Automações →
                      </Link>
                    </div>
                  </PopoverContent>
                </Popover>

                {/* User Avatar */}
                <div className="flex items-center gap-2.5 pl-1">
                  <div
                    className="h-8 w-8 rounded-full ring-1 ring-border/80 flex items-center justify-center font-bold text-xs shadow-xs"
                    style={{
                      background: "var(--gradient-primary)",
                      color: "var(--primary-foreground)",
                    }}
                  >
                    RM
                  </div>
                </div>
              </div>
            </header>

            {/* Page Content Outlet */}
            <main className="flex-1 min-w-0 bg-background/50 pb-20 md:pb-6 px-safe">
              <Outlet />
            </main>
          </div>
        </div>
        <Toaster position="top-right" theme="dark" richColors />
        <TijolinhoWidget />
        <MobileBottomNav />
      </SidebarProvider>
    </QueryClientProvider>
  );
}
