export const statusOverrides = new Map<number, "approved" | "pending">();

export type QueuedTransaction = {
  id: number;
  referenceNumber: string;
  to: string;
  dateTime: string;
  paidWith: string;
  amount: string;
  currencyCode: string;
  status: "approved" | "pending";
  amountFlagCode?: string;
};

let queuedTransactions: QueuedTransaction[] = [];

export function getQueued(): QueuedTransaction[] {
  const items = [...queuedTransactions];
  queuedTransactions = [];
  return items;
}

export function initQueue(items: QueuedTransaction[]): void {
  queuedTransactions = items;
}
