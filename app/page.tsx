import { ReceiversView } from "@/components/ReceiversView";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md text-center">
        <h1 className="mb-8 text-2xl font-bold text-gray-900 sm:text-3xl">
          Receivers
        </h1>
        <ReceiversView />
      </div>
    </main>
  );
}
