import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
  }
>;

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const variantClass =
    variant === "primary"
      ? "bg-black text-white hover:bg-black/90"
      : variant === "secondary"
        ? "border border-black/20 bg-white hover:bg-black/5"
        : "bg-transparent hover:bg-black/5";

  return (
    <button
      className={`rounded-lg px-4 py-2 text-sm font-medium transition ${variantClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
