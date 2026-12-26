# TaskOps — Full-Stack Task Tracker with Automated DevSecOps CI/CD

**TaskOps** is a 3-tier task and project management web application built with **React**, **Go**, and **PostgreSQL**, powered by an end-to-end **GitHub Actions DevSecOps CI/CD pipeline** that enforces automated code quality, security scanning, container hardening, and zero-touch deployment to **AWS EC2**.

```
Browser  ──▶  Frontend (React + Vite)  ──/api──▶  Backend (Go + Gin)  ──▶  PostgreSQL 16
```

---

## Key Highlights

- **3-Tier Containerized Architecture:** React frontend, Go REST API backend (multi-stage Alpine build), and PostgreSQL 16 with automatic schema/seed initialization.
- **Automated DevSecOps Pipeline (GitHub Actions):** Every push runs 6 parallel security and quality gates before building, pushing, and deploying.
- **Multi-Stage Docker Builds:** Minimal, non-root runtime images to reduce attack surface and image size.
- **Self-Hosted Continuous Deployment:** Automated `docker compose pull` & `docker compose up -d` on an AWS EC2 self-hosted runner.

---

## DevSecOps CI/CD Architecture

All workflows are modularized using GitHub Actions reusable workflows (`workflow_call`) orchestrated by `.github/workflows/devsecops.yml`:

```
git push
   │
   ▼
DevSecOps Orchestrator (.github/workflows/devsecops.yml)
   ├── 1. Code Quality        (ESLint + go vet)
   ├── 2. Secret Scanning     (Gitleaks + SARIF report)
   ├── 3. Unit Tests          (Vitest + go test)
   ├── 4. Dependency Audit    (npm audit + govulncheck → Artifacts)
   ├── 5. Container Security  (Hadolint + Trivy → Artifacts)
   └── 6. Static Analysis     (SonarQube SAST)
   │
   ▼ (all 6 gates must pass)
CI Pipeline (.github/workflows/ci.yml)
   └── Build & Push Docker images to Docker Hub
   │
   ▼ (workflow_call)
CD Pipeline (.github/workflows/cd.yml)
   └── Self-Hosted Runner (AWS EC2) → docker compose pull && docker compose up -d
```

---

## Tech Stack

| Layer        | Technology                                              |
| ------------ | ------------------------------------------------------- |
| Frontend     | React 18, Vite, Tailwind CSS, TanStack Query, Vitest    |
| Backend      | Go 1.22, Gin, `lib/pq` (Multi-stage Alpine Docker build)|
| Database     | PostgreSQL 16 Alpine                                    |
| CI/CD        | GitHub Actions (Reusable Workflows, Matrix Builds)      |
| DevSecOps    | ESLint, Gitleaks, `npm audit`, `govulncheck`, Hadolint, Trivy, SonarQube |
| Deployment   | Docker, Docker Compose, AWS EC2 (Self-Hosted Runner)    |

---

## Quick Start (Local Development)

### Prerequisites
- **Docker** and **Docker Compose** (no local Node, Go, or Postgres required)

### 1. Clone the repository
```bash
git clone https://github.com/FazalHamzaKhan12/taskops.git
cd taskops
```

### 2. Configure environment variables
```bash
cp .env.example .env
```

### 3. Build and run the stack
```bash
docker compose up --build
```

Or using `Makefile`:
```bash
make up      # creates .env if missing, builds, and starts all services
make logs    # follow container logs
make down    # stop containers
make reset   # wipe database volume and restart fresh
```

### Services

| Service    | URL / Port                    | Description                             |
| ---------- | ----------------------------- | --------------------------------------- |
| Frontend   | `http://localhost:8080`       | React UI (proxies `/api` to backend)    |
| Backend    | `http://localhost:8081/health`| Go REST API                             |
| PostgreSQL | `localhost:5432`              | Database (initialized via `init/postgres`) |

---

## API Reference

The frontend proxies requests under `/api/*` directly to the Go backend:

| Method | Endpoint                  | Description                     |
| ------ | ------------------------- | ------------------------------- |
| `GET`  | `/projects`               | List all projects               |
| `POST` | `/projects`               | Create a new project            |
| `GET`  | `/tasks?project_id=N`     | List tasks for a project        |
| `POST` | `/tasks`                  | Create a new task               |
| `PATCH`| `/tasks/:id`              | Update task status / details    |
| `GET`  | `/search?q=&project_id=N` | Search tasks by title           |
| `GET`  | `/health`                 | Service health check            |

---

## Repository Structure

```text
.
├── .github/workflows/     # Modular DevSecOps, CI, and CD GitHub Actions workflows
├── backend/               # Go API + multi-stage Dockerfile
├── frontend/              # React + Vite UI, Tailwind theme, Vitest unit tests
├── init/postgres/         # Initial SQL schema and seed data
├── docker-compose.yml     # Full-stack container orchestration
├── sonar-project.properties # SonarQube SAST configuration
├── Makefile               # Local dev shortcuts
└── .env.example           # Environment variable template
```

---

## Author

**Fazal Hamza Khan** — [GitHub](https://github.com/FazalHamzaKhan12)
