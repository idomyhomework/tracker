import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "w-full rounded-xl border border-line bg-card px-4 py-3 text-fore placeholder:text-muted focus:border-acid focus:outline-none",
        className,
      )}
      {...props}
    />
  );
}
