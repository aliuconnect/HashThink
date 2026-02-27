export function DashboardBackground() {
  return (
    <div className="fixed inset-0 bg-gray-100/90 backdrop-blur-sm">
      <aside className="fixed left-0 top-0 z-0 h-full w-56 border-r border-gray-200 bg-white/80 py-6 pl-4 pr-2">
        <div className="mb-8 text-lg font-semibold text-gray-400">Any logo</div>
        <nav className="space-y-1 text-sm text-gray-500">
          <div className="rounded-lg bg-gray-100 px-3 py-2 text-gray-700">
            Wallet
          </div>
          <div className="rounded-lg px-3 py-2">Exchange</div>
          <div className="rounded-lg px-3 py-2">Transactions</div>
          <div className="rounded-lg px-3 py-2">Receivers</div>
        </nav>
        <button
          type="button"
          className="mt-6 w-full rounded-full bg-amber-400 px-4 py-2.5 text-sm font-medium text-gray-900 transition-colors hover:bg-amber-500"
        >
          Send Money
        </button>
      </aside>
      <main className="ml-56 min-h-screen pt-8">
        <div className="px-8">
          <h1 className="mb-2 text-xl font-semibold text-gray-500">
            Receivers
          </h1>
          <div className="h-10 w-64 rounded-lg border border-gray-200 bg-white/80 px-3 py-2 text-sm text-gray-400">
            Search...
          </div>
        </div>
      </main>
    </div>
  );
}
