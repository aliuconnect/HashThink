"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { queryKeys } from "@/lib/query-keys";
import { endpoints } from "@/lib/api/endpoints";
import type { Transaction } from "@/components/TransactionsTable";

type TransactionsParams = {
  receiverId?: string | number | null;
  currency?: string;
  receiverName?: string | null;
};

/** Fetch from http://localhost:5026/transactions with receiverId and currency query params. */
async function fetchTransactions(
  params: TransactionsParams,
): Promise<Transaction[]> {
  const searchParams: Record<string, string> = {};
  if (params.receiverId != null)
    searchParams.receiverId = String(params.receiverId);
  if (params.currency) searchParams.currency = params.currency;

  const data = await api.get<
    Transaction[] | { data?: Transaction[]; transactions?: Transaction[] }
  >(
    endpoints.transactions,
    Object.keys(searchParams).length ? searchParams : undefined,
  );

  const list = Array.isArray(data)
    ? data
    : (data?.data ?? data?.transactions ?? []);
  return Array.isArray(list) ? list : [];
}

export function useTransactions(params: TransactionsParams, enabled = true) {
  const { receiverId, currency, receiverName } = params;
  const enabledQuery =
    enabled && (receiverId != null || (currency != null && currency !== ""));

  return useQuery({
    queryKey: queryKeys.transactions.list(
      String(receiverId ?? ""),
      currency ?? "",
      receiverName ?? undefined,
    ),
    queryFn: () => fetchTransactions({ receiverId, currency, receiverName }),
    enabled: enabledQuery,
    staleTime: 30 * 1000,
  });
}
