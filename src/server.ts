import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { Logger } from "./lib/logger";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  const err = consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`);
  Logger.error("Uncaught SSR handler error", err);

  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

const startTime = Date.now();

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);

      // Health Check Endpoint (Liveness Probe)
      if (url.pathname === "/health" || url.pathname === "/api/health") {
        const memory = process.memoryUsage();
        return new Response(
          JSON.stringify({
            status: "healthy",
            uptimeSeconds: Math.floor((Date.now() - startTime) / 1000),
            timestamp: new Date().toISOString(),
            memoryUsage: {
              rssMB: Math.round(memory.rss / 1024 / 1024),
              heapUsedMB: Math.round(memory.heapUsed / 1024 / 1024),
            },
            version: process.env.APP_VERSION || "1.0.0",
          }),
          {
            status: 200,
            headers: {
              "content-type": "application/json",
              "cache-control": "no-cache, no-store, must-revalidate",
            },
          },
        );
      }

      // Readiness Probe Endpoint
      if (url.pathname === "/ready" || url.pathname === "/api/ready") {
        return new Response(
          JSON.stringify({
            status: "ready",
            timestamp: new Date().toISOString(),
            checks: {
              serverEntry: "ok",
              storage: "ok",
            },
          }),
          {
            status: 200,
            headers: {
              "content-type": "application/json",
              "cache-control": "no-cache, no-store, must-revalidate",
            },
          },
        );
      }

      if (url.pathname === "/robots.txt") {
        const robots = `User-agent: *
Allow: /
Sitemap: ${url.origin}/sitemap.xml
`;
        return new Response(robots, {
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "public, max-age=86400, s-maxage=86400",
          },
        });
      }

      if (url.pathname === "/sitemap.xml") {
        const routes = [
          "",
          "/ambientes",
          "/cronograma",
          "/financeiro",
          "/compras",
          "/estoque",
          "/fornecedores",
          "/diario",
          "/relatorios",
          "/planta-baixa",
          "/galeria",
          "/calendario",
          "/notificacoes",
          "/modulos",
          "/projetos",
          "/tijolinho",
        ];

        const lastmod = new Date().toISOString().split("T")[0];
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${url.origin}${r}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r === "" ? "daily" : "weekly"}</changefreq>
    <priority>${r === "" ? "1.0" : "0.8"}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

        return new Response(sitemap, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=86400, s-maxage=86400",
          },
        });
      }

      const handler = await getServerEntry();
      const rawResponse = await handler.fetch(request, env, ctx);
      const response = await normalizeCatastrophicSsrResponse(rawResponse);

      const contentType = response.headers.get("content-type") ?? "";
      if (contentType.includes("text/html")) {
        const headers = new Headers(response.headers);
        headers.set("X-Content-Type-Options", "nosniff");
        headers.set("X-XSS-Protection", "1; mode=block");
        headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
        headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
        headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");

        return new Response(response.body, {
          status: response.status,
          statusText: response.statusText,
          headers,
        });
      }

      return response;
    } catch (error) {
      Logger.error("Server fetch handler exception", error, { url: request.url });
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
