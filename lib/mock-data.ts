import type { Transaction } from "@/components/TransactionsTable";

export const mockUser = {
  name: "Taha Shokouhi",
  email: "taho@email.com",
  createdAt: "22 Dec 2024",
};

export const mockCurrencies = [
  { code: "USD", subtext: "1 Account", flag: "🇺🇸" },
  { code: "IRR", subtext: "2 Accounts", flag: "🇮🇷" },
  { code: "INR", subtext: "1 Account", flag: "🇮🇳" },
];

export const mockTransactions: Transaction[] = [
  {
    id: 1,
    referenceNumber: "61651351355468",
    to: "Taha Shokouhi",
    dateTime: "Mon 23 Dec 2024, 3:40 PM",
    paidWith: "ACH (Connected bank Accounts)",
    amount: "3000$",
    amountFlagCode: "US",
    status: "approved",
  },
  {
    id: 2,
    referenceNumber: "61651351355468",
    to: "Taha Shokouhi",
    dateTime: "Thr 18 Dec 2024, 8:20 AM",
    paidWith: "ACH (Connected bank Accounts)",
    amount: "1,191,680 ₹",
    amountFlagCode: "IN",
    status: "pending",
  },
  {
    id: 3,
    referenceNumber: "61651351355468",
    to: "Taha Shokouhi",
    dateTime: "Thr 18 Dec 2024, 8:15 AM",
    paidWith: "ACH (Connected bank Accounts)",
    amount: "1,191,680 ₹",
    amountFlagCode: "IN",
    status: "approved",
  },
];
