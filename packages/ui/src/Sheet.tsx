import { Modal, type ModalProps } from "./Modal";
import { cn } from "./cn";

export function Sheet({ className, ...props }: ModalProps) {
  return (
    <Modal
      {...props}
      className={cn("mb-0 mt-auto w-full max-w-none rounded-b-none pb-safe-bottom", className)}
    />
  );
}
