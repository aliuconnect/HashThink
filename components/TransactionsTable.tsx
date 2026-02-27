"use client";

import Image from "next/image";
import { Search, ExternalLink } from "lucide-react";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { getCurrencyFlagCode, getFlagImageUrl } from "@/lib/flag";

export interface Transaction {
  id: number;
  referenceNumber: string;
  to: string;
  dateTime: string;
  paidWith: string;
  amount: string;
  amountFlagCode: "US" | "IR" | "IN";
  status: "approved" | "pending";
  /** Currency from backend (e.g. USD, INR, IRR). Prefer over currencyCode. */
  currency?: string;
  currencyCode?: string;
  /** Creation date from backend (e.g. ISO string or formatted date) */
  createdAt?: string;
  created_at?: string;
  /** Payment mode from backend */
  paymentMode?: string;
  payment_mode?: string;
}

interface TransactionsTableProps {
  transactions: Transaction[];
  isLoading?: boolean;
  onStatusChange?: (id: number, status: "approved" | "pending") => void;
  downloadUrl?: string;
}

function TableSkeleton() {
  return (
    <div className="animate-pulse space-y-3">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="flex gap-4 border-b border-gray-100 py-4">
          <div className="h-4 w-6 rounded bg-gray-200" />
          <div className="h-4 flex-1 rounded bg-gray-200" />
          <div className="h-4 w-24 rounded bg-gray-200" />
          <div className="h-4 w-32 rounded bg-gray-200" />
          <div className="h-4 w-20 rounded bg-gray-200" />
        </div>
      ))}
    </div>
  );
}

/** Resolve currency from transaction (backend may send currency or currencyCode). */
function getTransactionCurrency(tx: Transaction): string | undefined {
  return tx.currency ?? tx.currencyCode;
}

function formatCreationDate(
  value: string | undefined,
): { dateLine: string; timeLine: string } | null {
  if (!value) return null;
  try {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return null;
    const weekday = d.toLocaleDateString("en-GB", { weekday: "short" });
    const datePart = d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
    const dateLine = `${weekday} ${datePart},`;
    const timeLine = d.toLocaleTimeString("en-GB", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    return { dateLine, timeLine };
  } catch {
    return null;
  }
}

function getCreationDate(
  tx: Transaction,
): { dateLine: string; timeLine: string } | null {
  const raw =
    tx.createdAt ?? (tx as Transaction & { created_at?: string }).created_at;
  return formatCreationDate(raw);
}

function getPaymentMode(tx: Transaction): string | undefined {
  return (
    tx.paymentMode ??
    (tx as Transaction & { payment_mode?: string }).payment_mode
  );
}

/** Renders flag image for known currency code, or 🌐 for unknown/missing. */
function CurrencyFlag({ currencyCode }: { currencyCode: string | undefined }) {
  const code = getCurrencyFlagCode(currencyCode);
  if (!code) {
    return (
      <span
        className="flex h-5 w-5 items-center justify-center text-base"
        title="Unknown currency"
      >
        🌐
      </span>
    );
  }
  const src = getFlagImageUrl(code, 40);
  if (!src) {
    return (
      <span
        className="flex h-5 w-5 items-center justify-center text-base"
        title="Unknown currency"
      >
        🌐
      </span>
    );
  }
  return (
    <span className="relative inline-flex h-5 w-5 shrink-0 overflow-hidden rounded-full">
      <Image src={src} alt="" width={20} height={20} className="object-cover" />
    </span>
  );
}

export function TransactionsTable({
  transactions,
  isLoading = false,
  onStatusChange,
  downloadUrl = "/api/download/sample",
}: TransactionsTableProps) {
  const list = Array.isArray(transactions) ? transactions : [];

  if (isLoading) {
    return (
      <div className="overflow-x-auto">
        <TableSkeleton />
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[700px] border-collapse">
        <thead>
          <tr className="border-b border-gray-200 text-left text-sm font-medium text-gray-500">
            <th className="pb-3 pr-4">#</th>
            <th className="pb-3 pr-4">Reference number</th>
            <th className="pb-3 pr-4">To</th>
            <th className="pb-3 pr-4">Date & Time</th>
            <th className="pb-3 pr-4">Paid with</th>
            <th className="pb-3 pr-4">Amount</th>
            <th className="pb-3 pr-4">Status</th>
            <th className="pb-3 pl-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {list.map((tx) => (
            <tr
              key={tx.id}
              className="border-b border-gray-100 transition-colors duration-150 hover:bg-gray-50/80"
            >
              <td className="whitespace-nowrap py-4 pr-4 text-sm text-gray-700">
                {tx.id}
              </td>
              <td className="whitespace-nowrap py-4 pr-4 text-sm text-gray-700">
                {tx.referenceNumber}
              </td>
              <td className="py-4 pr-4 text-sm text-gray-700">{tx.to}</td>
              <td className="py-4 pr-4 text-sm text-gray-600">
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="whitespace-nowrap">{tx.dateTime}</span>
                  {(() => {
                    const created = getCreationDate(tx);
                    if (!created) return null;
                    return (
                      <span className="block text-xs text-gray-500">
                        {created.dateLine}
                        <br />
                        {created.timeLine}
                      </span>
                    );
                  })()}
                </div>
              </td>
              <td className="py-4 pr-4 text-sm text-gray-600">
                <div className="flex flex-col gap-0.5 text-left">
                  <span>{tx.paidWith}</span>
                  {getPaymentMode(tx) ? (
                    <span className="text-xs text-gray-500">
                      {getPaymentMode(tx)}
                    </span>
                  ) : null}
                </div>
              </td>
              <td className="py-4 pr-4">
                <span className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
                  <CurrencyFlag currencyCode={getTransactionCurrency(tx)} />
                  {tx.amount}
                </span>
              </td>
              <td className="py-4 pr-4">
                {onStatusChange ? (
                  <select
                    value={tx.status}
                    onChange={(e) =>
                      onStatusChange(
                        tx.id,
                        e.target.value as "approved" | "pending",
                      )
                    }
                    className="rounded-md border border-gray-200 bg-white px-2 py-1 text-xs font-medium focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-300"
                  >
                    <option value="approved">Approved</option>
                    <option value="pending">Pending</option>
                  </select>
                ) : (
                  <Badge variant={tx.status}>
                    {tx.status === "approved" ? "Approved" : "Pending"}
                  </Badge>
                )}
              </td>
              <td className="py-4 pl-4 text-right">
                <div className="flex items-center justify-end gap-4">
                  <a
                    href="#"
                    className="text-sm font-medium text-blue-600 hover:underline"
                  >
                    View
                  </a>
                  <a
                    href={downloadUrl}
                    download="sample.doc"
                    className="text-sm font-medium text-blue-600 hover:underline"
                  >
                    Download
                  </a>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface TransactionsSectionProps {
  transactions: Transaction[];
  isLoading?: boolean;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  onStatusChange?: (id: number, status: "approved" | "pending") => void;
  downloadUrl?: string;
}

export function TransactionsSection({
  transactions,
  isLoading = false,
  searchQuery = "",
  onSearchChange,
  onStatusChange,
  downloadUrl,
}: TransactionsSectionProps) {
  return (
    <section className="mt-8">
      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-base font-semibold text-gray-700">
          Transactions History With Kasra
        </h2>
        <div className="flex items-center gap-2">
          {onSearchChange && (
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                placeholder="Search by To or Status..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-300 sm:w-56"
              />
            </div>
          )}
          <Button variant="icon" aria-label="Open in new window">
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <TransactionsTable
        transactions={transactions}
        isLoading={isLoading}
        onStatusChange={onStatusChange}
        downloadUrl={downloadUrl}
      />
    </section>
  );
}
