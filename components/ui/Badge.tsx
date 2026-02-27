import { type ReactNode } from "react";

type BadgeVariant = "approved" | "pending";

interface BadgeProps {
  children: ReactNode;
  variant: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  approved: "bg-[#EAFAFA] text-[#00A86B]",
  pending: "bg-[#EAFAFA] text-[#E69B00]",
};

export function Badge({ children, variant, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-[20px] px-2.5 py-0.5 text-xs font-medium ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
