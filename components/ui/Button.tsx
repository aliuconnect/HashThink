import { type ButtonHTMLAttributes, type ReactNode } from "react";

type ButtonVariant = "primary" | "ghost" | "icon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "text-gray-900 font-medium hover:underline underline-offset-2 transition-all duration-200",
  ghost:
    "text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors duration-200",
  icon: "flex items-center justify-center rounded-full border border-gray-200 p-2 text-gray-500 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
