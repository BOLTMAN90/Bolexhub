import type { HTMLAttributes, PropsWithChildren } from "react";

type BadgeProps = PropsWithChildren<HTMLAttributes<HTMLSpanElement>>;

export function Badge({ className = "", children, ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full border border-black/15 px-2.5 py-1 text-xs uppercase tracking-[0.15em] text-black/60 ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
