"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Pencil, X, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CurrencyCard } from "@/components/CurrencyCard";
import { TransactionsSection } from "@/components/TransactionsTable";
import type { Transaction } from "@/components/TransactionsTable";
import {
  useReceiverById,
  useTransactions,
  useUpdateTransactionStatus,
  useTransactionsQueue,
} from "@/hooks";

const STORAGE_KEY = "receiver-last-currency";

function formatReceiverDate(value: string): string {
  if (!value) return value;
  try {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return value;
  }
}

function filterBySearch(list: Transaction[], query: string): Transaction[] {
  if (!query.trim()) return list;
  const q = query.trim().toLowerCase();
  const statusLabel = (s: "approved" | "pending") =>
    s === "approved" ? "approved" : "pending";
  return list.filter((t) => {
    const toMatch = t.to.toLowerCase().includes(q);
    const statusMatch = statusLabel(t.status).includes(q);
    return toMatch || statusMatch;
  });
}

function mergeTransactionsWithQueue(
  transactions: Transaction[],
  queueData: Transaction[] | undefined,
  currency: string,
): Transaction[] {
  if (!queueData?.length) return transactions;
  const ids = new Set(transactions.map((x) => x.id));
  const forCurrency = queueData.filter(
    (t) =>
      (t as Transaction & { currencyCode?: string }).currencyCode === currency,
  );
  const newOnes = forCurrency.filter((x) => !ids.has(x.id));
  return newOnes.length ? [...transactions, ...newOnes] : transactions;
}

interface ReceiverModalProps {
  open: boolean;
  onClose: () => void;
  receiverId: string | number | null;
}

export function ReceiverModal({
  open,
  onClose,
  receiverId,
}: ReceiverModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCurrency, setSelectedCurrency] = useState<string>("USD");

  // Load saved currency preference from localStorage after hydration
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setSelectedCurrency(saved);
    }
  }, []);

  const receiverQuery = useReceiverById(receiverId, open);
  const transactionsQuery = useTransactions(
    {
      receiverId: receiverId ?? undefined,
      currency: selectedCurrency,
      receiverName: receiverQuery.data?.name ?? undefined,
    },
    open,
  );
  const queueQuery = useTransactionsQueue(open);
  const updateStatusMutation = useUpdateTransactionStatus(
    receiverId ?? "",
    selectedCurrency,
  );

  const receiver = receiverQuery.data ?? null;
  const transactions = useMemo(
    () =>
      mergeTransactionsWithQueue(
        transactionsQuery.data ?? [],
        queueQuery.data,
        selectedCurrency,
      ),
    [transactionsQuery.data, queueQuery.data, selectedCurrency],
  );
  const loading =
    (open && receiverQuery.isLoading) ||
    (open && transactionsQuery.isFetching && !transactionsQuery.data);

  const handleCurrencySelect = useCallback((code: string) => {
    setSelectedCurrency(code);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, code);
    }
  }, []);

  const handleStatusChange = useCallback(
    (id: number, status: "approved" | "pending") => {
      updateStatusMutation.mutate({ id, status });
    },
    [updateStatusMutation],
  );

  const filteredTransactions = useMemo(
    () => filterBySearch(transactions, searchQuery),
    [transactions, searchQuery],
  );

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="receiver-modal-title"
    >
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-[1200px] max-h-[90vh] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <Card className="relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-6 rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-300"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>

          {loading ? (
            <div className="animate-pulse space-y-6 py-4">
              <div className="h-8 w-48 rounded bg-gray-200" />
              <div className="h-4 w-36 rounded bg-gray-100" />
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-28 rounded-xl bg-gray-100" />
                ))}
              </div>
              <div className="h-40 rounded bg-gray-100" />
            </div>
          ) : receiver ? (
            <>
              <header className="flex flex-col gap-4 border-b border-gray-100 pb-6 pr-10 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h1
                    id="receiver-modal-title"
                    className="text-xl font-bold text-gray-900 sm:text-2xl"
                  >
                    {receiver.name}
                  </h1>
                  <p className="mt-0.5 text-sm text-gray-500">
                    {receiver.email}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-start gap-3 text-left">
                  <Link
                    href="#"
                    className="inline-flex items-center gap-1 text-left text-sm font-medium text-amber-700 underline underline-offset-2 transition-colors hover:text-amber-800"
                  >
                    Send Them Money
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <Button variant="icon" aria-label="Edit">
                    <Pencil className="h-4 w-4" />
                  </Button>
                </div>
              </header>

              <section className="mt-6 text-left">
                <h2 className="mb-4 text-left text-base font-bold text-gray-900">
                  Currencies they use:
                </h2>
                <div className="grid w-2/5 min-w-0 grid-cols-1 gap-3 sm:grid-cols-3">
                  {(receiver.currencies ?? []).map((currency) => (
                    <CurrencyCard
                      key={currency.code}
                      code={currency.code}
                      subtext={currency.subtext}
                      selected={selectedCurrency === currency.code}
                      onClick={() => handleCurrencySelect(currency.code)}
                    />
                  ))}
                </div>
              </section>

              <TransactionsSection
                transactions={filteredTransactions}
                isLoading={
                  transactionsQuery.isLoading && !transactionsQuery.data
                }
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onStatusChange={handleStatusChange}
                downloadUrl="/api/download/sample"
              />

              <p className="mt-8 text-xs text-gray-500 sm:text-sm">
                You&apos;ve created this customer on{" "}
                {formatReceiverDate(receiver.createdAt)}
              </p>
            </>
          ) : null}
        </Card>
      </div>
    </div>
  );
}
