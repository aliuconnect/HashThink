/**
 * Backend API paths (relative to API_BASE_URL).
 * Docs: http://localhost:5026/api/docs
 */
export const endpoints = {
  /** GET - all receivers */
  receivers: "/receivers",
  /** GET - receiver by ID */
  receiverById: (id: string | number) => `/receivers/${id}`,
  /** GET - all transactions (query: receiverId, currency) */
  transactions: "/transactions",
  /** PATCH - update transaction status */
  transactionById: (id: number) => `/transactions/${id}/status`,
  /** GET - queued transactions (if your backend supports it) */
  transactionsQueue: "/transactions",
} as const;
