import Link from "next/link";
import { Pencil, X, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CurrencyCard } from "@/components/CurrencyCard";
import { DashboardBackground } from "@/components/DashboardBackground";
import { TransactionsSection } from "@/components/TransactionsTable";
import { mockUser, mockCurrencies, mockTransactions } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <div className="relative min-h-screen">
      <DashboardBackground />

      <div className="relative z-10 flex min-h-screen items-center justify-center p-4 py-12">
        <Card className="w-full max-w-[900px]">
          {/* Header */}
          <header className="flex flex-col gap-4 border-b border-gray-100 pb-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
                {mockUser.name}
              </h1>
              <p className="mt-0.5 text-sm text-gray-500">{mockUser.email}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="#"
                className="inline-flex items-center gap-1 text-sm font-medium text-gray-900 transition-all duration-200 hover:underline underline-offset-2"
              >
                Send Them Money
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <div className="flex items-center gap-2">
                <Button variant="icon" aria-label="Edit">
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button variant="icon" aria-label="Close">
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </header>

          {/* Currencies */}
          <section className="mt-6">
            <h2 className="mb-4 text-base font-semibold text-gray-700">
              Currencies they use:
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {mockCurrencies.map((currency) => (
                <CurrencyCard
                  key={currency.code}
                  flag={<span className="text-2xl">{currency.flag}</span>}
                  code={currency.code}
                  subtext={currency.subtext}
                />
              ))}
            </div>
          </section>

          {/* Transactions */}
          <TransactionsSection transactions={mockTransactions} />

          {/* Footer */}
          <p className="mt-8 text-xs text-gray-500 sm:text-sm">
            You&apos;ve created this customer on {mockUser.createdAt}
          </p>
        </Card>
      </div>
    </div>
  );
}
