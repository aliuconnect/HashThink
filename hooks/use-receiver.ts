"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { queryKeys } from "@/lib/query-keys";
import { endpoints } from "@/lib/api/endpoints";
import type { ReceiverData } from "@/types/receiver";

export type ReceiverForModal = {
  name: string;
  email: string;
  createdAt: string;
  currencies: Array<{ code: string; subtext: string; flag: string }>;
};

const DEFAULT_CURRENCIES: ReceiverForModal["currencies"] = [
  { code: "USD", subtext: "1 Account", flag: "🇺🇸" },
  { code: "IRR", subtext: "2 Accounts", flag: "🇮🇷" },
  { code: "INR", subtext: "1 Account", flag: "🇮🇳" },
];

function normalizeReceiver(data: unknown): ReceiverForModal {
  const raw = data as Record<string, unknown> | null;
  if (!raw || typeof raw !== "object") {
    return {
      name: "",
      email: "",
      createdAt: "",
      currencies: DEFAULT_CURRENCIES,
    };
  }
  const user = (raw.user as Record<string, unknown> | undefined) ?? raw;
  const name = (user?.name as string) ?? (raw.name as string) ?? "";
  const email = (user?.email as string) ?? (raw.email as string) ?? "";
  const createdAt =
    (user?.createdAt as string) ?? (raw.createdAt as string) ?? "";
  const currencies = Array.isArray(raw.currencies)
    ? (raw.currencies as ReceiverForModal["currencies"])
    : DEFAULT_CURRENCIES;
  return { name, email, createdAt, currencies };
}

/** Single receiver by ID (for modal) */
export function useReceiverById(id: string | number | null, enabled = true) {
  return useQuery({
    queryKey: queryKeys.receivers.detail(id ?? ""),
    queryFn: async () => {
      const data = await api.get<ReceiverData>(endpoints.receiverById(id!));
      return normalizeReceiver(data);
    },
    enabled: enabled && id != null,
    staleTime: 60 * 1000,
  });
}
