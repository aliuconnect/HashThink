/**
 * Centralized query keys for TanStack Query.
 */
export const queryKeys = {
  receivers: {
    all: ["receivers"] as const,
    list: () => [...queryKeys.receivers.all] as const,
    detail: (id: string | number) => [...queryKeys.receivers.all, id] as const,
  },
  transactions: {
    all: ["transactions"] as const,
    list: (
      receiverId: string | number,
      currency: string,
      receiverName?: string,
    ) =>
      [
        ...queryKeys.transactions.all,
        receiverId,
        currency,
        receiverName ?? "",
      ] as const,
  },
  transactionsQueue: {
    all: ["transactions", "queue"] as const,
  },
} as const;
