import { NextResponse } from "next/server";
import queueData from "@/data/transactions-queue.json";
import { getQueued, initQueue } from "@/lib/transaction-store";

const CURRENCY_MAP: Record<string, string> = {
  USD: "US",
  INR: "IN",
  IRR: "IR",
};

type QueuedRow = {
  id: number;
  referenceNumber: string;
  to: string;
  dateTime: string;
  paidWith: string;
  amount: string;
  currencyCode: string;
  status: "approved" | "pending";
};

let queueInitialized = false;

function ensureQueue() {
  if (!queueInitialized) {
    initQueue(
      (queueData as QueuedRow[]).map((t) => ({
        ...t,
        amountFlagCode: (CURRENCY_MAP[t.currencyCode] ?? "US") as
          | "US"
          | "IN"
          | "IR",
      })),
    );
    queueInitialized = true;
  }
}

export async function GET() {
  ensureQueue();
  const items = getQueued();
  return NextResponse.json(items);
}
