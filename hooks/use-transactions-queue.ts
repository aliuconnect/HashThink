"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { queryKeys } from "@/lib/query-keys";
import { endpoints } from "@/lib/api/endpoints";

/** Polls queued transactions. Disable if your backend has no queue endpoint. */
import type { Transaction } from "@/components/TransactionsTable";

export function useTransactionsQueue(enabled: boolean = true) {
  return useQuery({
    queryKey: ["transactions", "queue"],
    queryFn: () => api.get<Transaction[]>(endpoints.transactionsQueue),
    enabled,
  });
}
