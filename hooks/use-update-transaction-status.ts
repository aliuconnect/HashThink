"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { queryKeys } from "@/lib/query-keys";
import { endpoints } from "@/lib/api/endpoints";

type UpdateStatusBody = { status: "approved" | "pending" };

export function useUpdateTransactionStatus(
  receiverId: string | number,
  currency: string,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: number;
      status: "approved" | "pending";
    }) =>
      api.patch<{ id: number; status: string }>(endpoints.transactionById(id), {
        status,
      } as UpdateStatusBody),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.transactions.list(receiverId, currency),
      });
    },
  });
}
