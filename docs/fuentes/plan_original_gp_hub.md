# Godben + Pasto Sur — ERP / CRM / AI Hub (MVP)

Build an internal ERP/CRM dashboard that unifies two businesses — **Godben** (real estate brokerage) and **Pasto Sur** (land maintenance) — with an AI assistant hub, deployed-ready for Vercel.

## User Review Required

> [!IMPORTANT]
> **Tailwind CSS version**: The prompt requests Tailwind CSS. I will use **Tailwind CSS v4** (the latest) via `@tailwindcss/postcss`. If you prefer v3 style (`tailwind.config.js`), let me know.

> [!IMPORTANT]
> **shadcn/ui**: I will install shadcn/ui and use its components for cards, tables, buttons, tabs, dialogs, icons (Lucide), and the sidebar. This keeps the UI consistent and production-quality.

> [!IMPORTANT]
> **No real API keys in this iteration**: All service files (`trelloService.ts`, `gmailService.ts`, etc.) will be stubs with typed interfaces, mock data, and clear comments showing where to plug in real credentials later. The UI modules will operate on in-memory mock data so every page is fully interactive from day one.

---

## Proposed Changes

### 1 — Project Scaffolding

#### [NEW] Next.js project (`c:\Users\USER\GODBEN_PASTO_SUR`)

- `npx -y create-next-app@latest ./` with App Router, TypeScript, Tailwind CSS, ESLint, `src/` directory, no import alias customisation.
- Install shadcn/ui CLI and init, then add components: `button`, `card`, `table`, `tabs`, `dialog`, `input`, `textarea`, `badge`, `avatar`, `separator`, `dropdown-menu`, `sheet`, `tooltip`.
- Install `lucide-react` for icons.

---

### 2 — App Shell & Layout

#### [NEW] `src/components/layout/sidebar.tsx`

Collapsible sidebar with nav links:
| Icon | Label | Route |
|------|-------|-------|
| LayoutDashboard | Dashboard | `/` |
| Building2 | Godben | `/godben` |
| Trees | Pasto Sur | `/pasto-sur` |
| Wallet | Finanzas | `/finanzas` |
| Brain | Cerebro IA | `/cerebro-ia` |

Includes company logos at the top and a dark/light mode toggle at the bottom.

#### [NEW] `src/components/layout/header.tsx`

Top header bar with breadcrumbs, search placeholder, user avatar, and notification bell.

#### [MODIFY] `src/app/layout.tsx`

Wrap children in the sidebar + header shell. Apply global font (Inter from Google Fonts) and dark mode class strategy (`class` toggle on `<html>`).

#### [NEW] `src/lib/theme-provider.tsx`

`next-themes` provider for dark/light mode.

---

### 3 — Dashboard General (`/`)

#### [NEW] `src/app/page.tsx`

- 4 KPI cards (Ingresos Godben, Ingresos Pasto Sur, Tareas Trello pendientes, Leads nuevos).
- Mini charts placeholders (sparklines via CSS gradients or simple bars).
- Recent activity feed (mock data).
- Quick-action buttons ("Nueva cotización", "Nuevo lead", "Agendar mantención").

---

### 4 — Módulo Godben (`/godben`)

#### [NEW] `src/app/godben/page.tsx`

- Data table (shadcn DataTable) with columns: Nombre Cliente, Lote de Interés, Etapa Embudo (badge color-coded), Teléfono, Email, Link a Carpeta Drive (opens in new tab), Fecha de Contacto.
- Mock data: 8-10 leads with Chaignal parcels (Etapa 1 / Etapa 2).
- Inline filters by etapa and search by nombre.
- "Nuevo Lead" button → dialog form.

#### [NEW] `src/lib/data/godben-mock.ts`

Mock leads + lotes data.

---

### 5 — Módulo Pasto Sur (`/pasto-sur`)

#### [NEW] `src/app/pasto-sur/page.tsx`

- **Tabs**: "Agenda" (Kanban board) | "Maquinaria".
- **Kanban** (3 columns: Pendiente → En Progreso → Completado) with draggable cards (CSS-only drag simulation or native HTML drag-and-drop).
  - Each card: Cliente, Ubicación (Panguipulli / Lanco / Malalhue), Tipo de servicio, Fecha programada.
- **Maquinaria tab**: table of equipment — Nombre, Modelo, Horas de Uso, Próximo Servicio, Estado (badge).
  - Mock data includes Tractor Husqvarna TS142, Desbrozadora Stihl, etc.

#### [NEW] `src/lib/data/pasto-sur-mock.ts`

Mock mantenciones + maquinaria data.

---

### 6 — Módulo Finanzas (`/finanzas`)

#### [NEW] `src/app/finanzas/page.tsx`

- **Toggle Godben / Pasto Sur / Consolidado** for filtering.
- Summary cards: Total Ingresos, Total Egresos, Saldo, Cotizaciones pendientes.
- Transactions table: Fecha, Tipo (Ingreso / Egreso), Concepto, Empresa, Monto.
- "Nueva Cotización" button → dialog.

#### [NEW] `src/lib/data/finanzas-mock.ts`

Mock transactions + cotizaciones.

---

### 7 — Cerebro IA (`/cerebro-ia`)

#### [NEW] `src/app/cerebro-ia/page.tsx`

- Chat interface: scrollable message area + input bar.
- Messages render as bubbles (user = right, assistant = left).
- Quick-action buttons above input:
  - ✉️ "Redactar email para cliente en Gmail"
  - 📄 "Resumir documento de Google Drive"
  - 📊 "Analizar flujo de caja"
  - ✅ "Crear tarea en Trello"
- On send, display a mock "typing…" animation then a canned AI reply.
- Placeholder banner: "Conecta tu API Key de Gemini / OpenAI para activar respuestas inteligentes."

---

### 8 — API Service Stubs

#### [NEW] `src/lib/services/trelloService.ts`

```ts
// Trello API integration stub
// Docs: https://developer.atlassian.com/cloud/trello/rest/
export async function getBoards() { /* TODO */ }
export async function getCards(boardId: string) { /* TODO */ }
export async function createCard(listId: string, card: TrelloCard) { /* TODO */ }
```

#### [NEW] `src/lib/services/gmailService.ts`

```ts
// Gmail API integration stub
// Docs: https://developers.google.com/gmail/api
export async function sendEmail(to: string, subject: string, body: string) { /* TODO */ }
export async function getThreads(query?: string) { /* TODO */ }
```

#### [NEW] `src/lib/services/driveService.ts`

```ts
// Google Drive API integration stub
// Docs: https://developers.google.com/drive/api
export async function listFiles(folderId: string) { /* TODO */ }
export async function getFileContent(fileId: string) { /* TODO */ }
```

#### [NEW] `src/lib/services/aiKnowledgeService.ts`

```ts
// RAG-based knowledge service stub (replaces NotebookLM)
// Will use Gemini/OpenAI API + vector DB (Supabase pgvector or Pinecone)
export async function queryKnowledgeBase(question: string) { /* TODO */ }
export async function indexDocument(content: string, metadata: DocMeta) { /* TODO */ }
```

---

### 9 — Styling & Theming

#### [MODIFY] `src/app/globals.css`

- Custom CSS variables for brand colours:
  - Godben: slate/indigo tones (professional).
  - Pasto Sur: emerald/amber tones (nature).
- Dark-mode palette tuned for OLED readability.
- Smooth transitions on all interactive elements.

---

## Verification Plan

### Automated Tests

Since this is a greenfield MVP with no existing tests, I will verify by running dev builds:

```bash
cd c:\Users\USER\GODBEN_PASTO_SUR
npm run dev
```

The dev server should start without TypeScript or build errors on `http://localhost:3000`.

### Browser Verification

Using the browser tool I will:

1. Navigate to `http://localhost:3000` — verify Dashboard loads with KPI cards.
2. Click each sidebar link — verify `/godben`, `/pasto-sur`, `/finanzas`, `/cerebro-ia` all render correctly.
3. Test dark/light mode toggle.
4. Interact with the data table on `/godben` (search, filter).
5. Send a message in the Cerebro IA chat and confirm mock response.
6. Verify responsive layout by resizing the browser to mobile width.

### Manual Verification

After deployment I recommend you:
- Deploy to Vercel (`vercel --prod`) and test on mobile.
- Verify all navigation links, dialogs, and forms render correctly on your devices.
