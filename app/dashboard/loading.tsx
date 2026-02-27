import { Card } from "@/components/ui/Card";
import { DashboardBackground } from "@/components/DashboardBackground";
import { TransactionsTable } from "@/components/TransactionsTable";

export default function DashboardLoading() {
  return (
    <div className="relative min-h-screen">
      <DashboardBackground />
      <div className="relative z-10 flex min-h-screen items-center justify-center p-4 py-12">
        <Card className="w-full max-w-[900px]">
          <header className="flex flex-col gap-4 border-b border-gray-100 pb-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="animate-pulse">
              <div className="h-7 w-48 rounded bg-gray-200" />
              <div className="mt-2 h-4 w-36 rounded bg-gray-100" />
            </div>
            <div className="flex gap-2">
              <div className="h-9 w-9 rounded-full bg-gray-100" />
              <div className="h-9 w-9 rounded-full bg-gray-100" />
            </div>
          </header>

          <section className="mt-6">
            <div className="mb-4 h-4 w-40 rounded bg-gray-100" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-28 rounded-xl border border-gray-200 bg-gray-50/50"
                />
              ))}
            </div>
          </section>

          <section className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <div className="h-4 w-56 rounded bg-gray-100" />
              <div className="flex gap-2">
                <div className="h-8 w-8 rounded-full bg-gray-100" />
                <div className="h-8 w-8 rounded-full bg-gray-100" />
              </div>
            </div>
            <TransactionsTable transactions={[]} isLoading />
          </section>

          <div className="mt-8 h-3 w-56 rounded bg-gray-100" />
        </Card>
      </div>
    </div>
  );
}
