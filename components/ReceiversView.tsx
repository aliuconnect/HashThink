"use client";

import { useState } from "react";
import { ReceiverModal } from "./ReceiverModal";
import { useReceivers } from "@/hooks";

export function ReceiversView() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedReceiverId, setSelectedReceiverId] = useState<
    string | number | null
  >(null);

  const { data: receivers = [], isLoading } = useReceivers();

  const openModal = (id: string | number) => {
    setSelectedReceiverId(id);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedReceiverId(null);
  };

  return (
    <>
      {isLoading ? (
        <div className="w-full space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-14 w-full animate-pulse rounded-xl bg-gray-200"
            />
          ))}
        </div>
      ) : receivers.length === 0 ? (
        <p className="text-sm text-gray-500">No receivers found.</p>
      ) : (
        <ul className="w-full space-y-3">
          {receivers.map((receiver) => (
            <li
              key={receiver.id}
              className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm"
            >
              <span className="font-medium text-gray-900">
                {(receiver as { name?: string }).name ??
                  (receiver as { email?: string }).email ??
                  `Receiver #${receiver.id}`}
              </span>
              <button
                type="button"
                onClick={() => openModal(receiver.id)}
                className="rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              >
                View receiver
              </button>
            </li>
          ))}
        </ul>
      )}
      <ReceiverModal
        open={modalOpen}
        onClose={closeModal}
        receiverId={selectedReceiverId}
      />
    </>
  );
}
