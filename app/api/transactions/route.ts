import { NextRequest, NextResponse } from "next/server";
import transactionsData from "@/data/transactions.json";
import { statusOverrides } from "@/lib/transaction-store";

const CURRENCY_MAP: Record<string, string> = {
  USD: "US",
  INR: "IN",
  IRR: "IR",
};

type TransactionRow = {
  id: number;
  referenceNumber: string;
  to: string;
  dateTime: string;
  paidWith: string;
  amount: string;
  currencyCode: string;
  status: "approved" | "pending";
};

/** Map receiver id to name for filtering when "to" is not provided (e.g. from list click). */
const RECEIVER_ID_TO_NAME: Record<string, string> = {
  "1": "Taha Shokouhi",
  "2": "John Doe",
  "3": "Jane Smith",
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const currency = searchParams.get("currency");
  const receiverId = searchParams.get("receiverId");
  const toName = searchParams.get("to");

  let list = [...(transactionsData as TransactionRow[])];

  // Prefer receiverId mapping so we always return data for known ids (1,2,3)
  const receiverName =
    (receiverId && RECEIVER_ID_TO_NAME[String(receiverId)]) ??
    toName ??
    undefined;
  if (receiverName) {
    list = list.filter((t) => t.to === receiverName);
  }

  if (currency) {
    list = list.filter((t) => t.currencyCode === currency);
  }

  list = list.map((t) => ({
    ...t,
    status: statusOverrides.get(t.id) ?? t.status,
    amountFlagCode: CURRENCY_MAP[t.currencyCode] ?? "US",
  }));

  return NextResponse.json(list);
}
