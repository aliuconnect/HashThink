import Image from "next/image";
import { getCurrencyFlagCode, getFlagImageUrl } from "@/lib/flag";

interface CurrencyCardProps {
  code: string;
  subtext: string;
  selected?: boolean;
  onClick?: () => void;
}

export function CurrencyCard({
  code,
  subtext,
  selected = false,
  onClick,
}: CurrencyCardProps) {
  const flagCode = getCurrencyFlagCode(code);
  const flagSrc = flagCode ? getFlagImageUrl(flagCode, 160) : "";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full flex-col items-center justify-center gap-2 rounded-xl border px-4 py-4 text-left transition-all duration-200 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 ${
        selected
          ? "border-gray-300 bg-gray-50 shadow-sm"
          : "border-gray-200 bg-white hover:border-gray-200 hover:bg-gray-50/50"
      }`}
    >
      <div className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full border border-gray-100 bg-white shadow-sm">
        {flagSrc ? (
          <Image
            src={flagSrc}
            alt=""
            width={40}
            height={40}
            className="object-cover"
          />
        ) : (
          <span
            className="flex h-full w-full items-center justify-center text-xl"
            title="Unknown currency"
          >
            🌐
          </span>
        )}
      </div>
      <span className="text-sm font-bold text-gray-900">{code}</span>
      <span className="text-xs text-gray-500">{subtext}</span>
    </button>
  );
}
