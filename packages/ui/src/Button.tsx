import type { ComponentProps } from "react";
import { cn } from "./cn";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "ghost";
};

export function Button({
  variant = "primary",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "rounded-xl px-4 py-3 font-semibold transition-colors disabled:opacity-50",
        variant === "primary" && "bg-acid text-surface active:bg-acid2",
        variant === "ghost" && "border border-line text-fore active:bg-card",
        className,
      )}
      {...props}
    />
  );
}
