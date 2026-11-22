import { cn } from "./cn";

type TabsProps<T extends string> = {
  items: readonly { id: T; label: string }[];
  activeId: T;
  onSelect: (id: T) => void;
};

export function Tabs<T extends string>({
  items,
  activeId,
  onSelect,
}: TabsProps<T>) {
  return (
    <div className="flex gap-1 rounded-xl bg-surface2 p-1">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={item.id === activeId}
          onClick={() => onSelect(item.id)}
          className={cn(
            "flex-1 rounded-lg py-2 font-mono text-xs uppercase tracking-wider",
            item.id === activeId ? "bg-acid text-surface" : "text-muted",
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
