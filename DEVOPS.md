# ObraMaster - DevOps, Infrastructure & Reliability Guide

## 1. Architectural Overview
ObraMaster is architected as a high-performance, stateless Cloud Run / Docker containerized application using Node.js 20 ESM SSR runtime with Vite and TanStack Router.

- **Port & Host**: Standardized on `3000` listening on `0.0.0.0`
- **Container Strategy**: Multi-stage Docker build producing an unprivileged (`node` / `apprunner`) lightweight container
- **Health Monitoring**: Dedicated `/api/health` and `/api/ready` endpoints with memory, uptime, and system check telemetry
- **Logging**: Structured JSON logging (`src/lib/logger.ts`) with request IDs, stack traces, and environment context

---

## 2. Containerization (Docker)
The `Dockerfile` employs a 3-stage optimization pattern:
1. **Base**: Node.js 20 Alpine Linux base layer with `libc6-compat`
2. **Builder**: Installs dependencies and compiles SSR bundle via `npm run build`
3. **Runner**: Minimal runtime image running as UID `1001` (`apprunner`), stripped of dev dependencies and tools

### Running Locally with Docker Compose:
```bash
docker-compose up --build -d
```

### Manual Docker Build:
```bash
docker build -t obramaster:1.0.0 .
docker run -p 3000:3000 --env-file .env obramaster:1.0.0
```

---

## 3. Health & Readiness Probes
- **Liveness Probe**: `GET http://localhost:3000/api/health`
  - Returns `200 OK` with status `healthy`, uptime, RSS memory, and version.
- **Readiness Probe**: `GET http://localhost:3000/api/ready`
  - Returns `200 OK` when the SSR entry handler and storage state engines are ready.

---

## 4. CI/CD Pipeline (`.github/workflows/ci-cd.yml`)
The automated workflow triggers on pull requests and pushes to `main`:
1. **Quality & Type Check**: Installs clean npm dependencies, runs ESLint audit, and builds production static & SSR assets.
2. **Docker Container Build**: Multi-stage Docker build verification with buildx layer caching.
3. **Staging Preview**: Automated PR preview environment.
4. **Zero-Downtime Production Deployment**: Rolling update execution with healthcheck confirmation and automatic rollback tagging.

---

## 5. Backup & Disaster Recovery (DR) Protocol
- **Local Storage Strategy**: Core project data uses IndexedDB / LocalStorage persistence (`src/lib/project-store.ts`) with automatic JSON import/export routines.
- **Automated Export Snapshot**: Users can trigger full JSON state backups from the Settings/Projects module.
- **Cloud Recovery Time Objective (RTO)**: < 2 minutes (container redeployment).
- **Recovery Point Objective (RPO)**: Real-time client-side persistence + cloud sync.

---

## 6. Security & Hardening Measures
- **Non-Root Runtime**: Process runs under UID 1001 (`apprunner`), preventing container escape risks.
- **HTTP Security Headers**: Injected via `src/server.ts`:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `X-XSS-Protection: 1; mode=block`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
- **Secrets Management**: Secrets (e.g. `GEMINI_API_KEY`) are read per-request on the server side and never bundled into client assets.
