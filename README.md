# MonoRepo

A monorepo built with [Nx](https://nx.dev), containing a React frontend and a Node.js/Express backend.

---

## Architecture

A **monorepo** keeps multiple applications in a single repository. Nx manages the workspace — it handles running, building, and caching each app independently without them interfering with each other.

```
MonoRepo/
├── apps/
│   ├── web/          # React app (Vite)   — port 4200
│   └── api/          # Express API         — port 3333
├── nx.json           # Nx workspace config
├── tsconfig.json     # Shared TypeScript config
└── package.json      # Shared dependencies
```

### Apps

| App | Tech | Purpose |
|-----|------|---------|
| `web` | React + Vite | Login screen and Dashboard |
| `api` | Node.js + Express | REST API with health check |

---

## Getting Started

### Install dependencies

```bash
npm install
```

### Run both apps together

```bash
npm run dev
```

| App | URL |
|-----|-----|
| Frontend | http://localhost:4200 |
| API | http://localhost:3333 |

### Run individually

```bash
npx nx serve web   # frontend only
npx nx serve api   # backend only
```

### Build for production

```bash
npx nx build web   # output: dist/apps/web
npx nx build api   # output: dist/apps/api
```

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Returns server status |

```bash
curl http://localhost:3333/health
# {"status":"ok","timestamp":"..."}
```

---

## Adding a New App

The workspace is structured to easily add more apps. Example — adding a Next.js app in the future:

```bash
npm install --save-dev @nx/next
npx nx g @nx/next:application apps/next-web
```
