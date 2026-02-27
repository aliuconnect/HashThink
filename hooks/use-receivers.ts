"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { queryKeys } from "@/lib/query-keys";
import { endpoints } from "@/lib/api/endpoints";

export type ReceiverListItem = {
  id: string | number;
  name?: string;
  email?: string;
  [key: string]: unknown;
};

export function useReceivers(enabled = true) {
  return useQuery({
    queryKey: queryKeys.receivers.list(),
    queryFn: () => api.get<ReceiverListItem[]>(endpoints.receivers),
    enabled,
    staleTime: 60 * 1000,
  });
}
