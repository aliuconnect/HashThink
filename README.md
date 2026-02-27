# Hash Think

A Next.js dashboard for managing **receivers** and their **transactions** across multiple currencies (USD, INR, IRR). View receiver details, currency usage, and transaction history in a clean, responsive UI.

---

## Features

- **Receivers list** – List all receivers with “View receiver” to open details
- **Receiver modal** – Name, email, “Send Them Money” link, and edit/close actions
- **Currencies they use** – Currency cards (USD, INR, IRR) with flag images and account counts; select currency to filter transactions
- **Transactions table** – Reference number, to, date/time, creation date, paid with, payment mode, amount (with currency flag), status (Approved/Pending), and actions (View, Download)
- **Search** – Filter transactions by “To” or status
- **Status updates** – Change transaction status (Approved/Pending) from the table
- **Currency-aware flags** – Flags and display driven by backend `currency` / `currencyCode` (no hardcoded USD)
- **Responsive layout** – Works on mobile and desktop; modal width and table layout tuned for readability

---

## Tech Stack

| Category      | Technology                   |
| ------------- | ---------------------------- |
| Framework     | Next.js 16 (App Router)      |
| Language      | TypeScript                   |
| Styling       | Tailwind CSS 4               |
| Data fetching | TanStack Query (React Query) |
| Icons         | Lucide React                 |
| Fonts         | Geist, Geist Mono            |

---

## Prerequisites

- **Node.js** 18.x or 20.x (LTS recommended)
- **npm** or **yarn** or **pnpm**

Optional: a backend API at `http://localhost:5026` for receivers and transactions. If not set, you can use Next.js API routes and local data.

---

## Installation

1. **Clone the repository** (or open the project folder):

   ```bash
   cd hash-think
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Environment variables (optional):**

   Copy the example env file and adjust if you use an external API:

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local`:

   ```env
   # Backend API base URL. When set, API requests use this base.
   # Leave unset to rely on Next.js API routes / local data.
   NEXT_PUBLIC_API_BASE_URL=http://localhost:5026
   ```

---

## Running the App

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start dev server (Turbopack) |
| `npm run build` | Production build             |
| `npm run start` | Start production server      |
| `npm run lint`  | Run ESLint                   |

**Development:**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The home page shows the **Receivers** list; click **View receiver** to open the modal with currencies and transactions.

---

## Project Structure

```
hash-think/
├── app/
│   ├── api/                    # Next.js API routes
│   │   ├── download/sample/    # Sample download
│   │   ├── receiver/           # Single receiver (local JSON)
│   │   └── transactions/       # Transactions list (filter by receiverId, currency, to)
│   ├── dashboard/              # Dashboard page (mock data)
│   ├── layout.tsx
│   ├── page.tsx                # Home: Receivers list + modal
│   └── globals.css
├── components/
│   ├── CurrencyCard.tsx        # Currency card with flag image
│   ├── DashboardBackground.tsx
│   ├── ReceiverModal.tsx       # Modal: receiver info, currencies, transactions
│   ├── ReceiversView.tsx       # Receivers list + modal state
│   ├── TransactionsTable.tsx   # Table + search + status + currency flags
│   ├── providers/
│   │   └── QueryProvider.tsx   # TanStack Query provider
│   └── ui/                     # Card, Button, Badge
├── hooks/
│   ├── index.ts
│   ├── use-receiver.ts         # Receiver by ID (normalized for modal)
│   ├── use-receivers.ts        # Receivers list
│   ├── use-transactions.ts     # Transactions (receiverId, currency)
│   ├── use-transactions-queue.ts
│   └── use-update-transaction-status.ts
├── lib/
│   ├── api/                    # API client, config, endpoints
│   ├── flag.ts                 # Currency → flag (getCurrencyFlagCode, getFlagImageUrl)
│   ├── query-keys.ts
│   ├── transaction-store.ts
│   └── mock-data.ts            # Mock for dashboard page
├── data/                       # JSON: receiver, transactions, queue
├── types/
├── .env.example
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## API & Backend

- **Frontend** calls `NEXT_PUBLIC_API_BASE_URL` (default `http://localhost:5026`) for:
  - `GET /receivers` – list receivers
  - `GET /receivers/:id` – receiver by ID
  - `GET /transactions?receiverId=&currency=` – transactions (filter by receiver and currency)
  - `PATCH /transactions/:id` – update transaction status

- **Next.js API routes** (used when no external base URL or for local data):
  - `GET /api/receiver` – single receiver from `data/receiver.json`
  - `GET /api/transactions?receiverId=&currency=&to=` – filter by receiver (id or name) and currency
  - `GET /api/transactions/queue` – queued transactions
  - `PATCH /api/transactions/[id]` – update status

- **Currency flags** use [flagcdn.com](https://flagcdn.com); mapping is in `lib/flag.ts` (`getCurrencyFlagCode`, `getFlagImageUrl`). Supported: USD (US), INR (IN), IRR (IR); unknown currency shows a fallback icon.

---

## Environment Variables

| Variable                   | Description                                                                      |
| -------------------------- | -------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_API_BASE_URL` | Backend base URL (e.g. `http://localhost:5026`). Omit to use Next.js API routes. |

---

## License

Private project.
