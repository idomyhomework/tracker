import { cn } from "./cn";

export type BottomNavItem<T extends string> = { id: T; label: string };

type BottomNavProps<T extends string> = {
  items: readonly BottomNavItem<T>[];
  activeId: T;
  onSelect: (id: T) => void;
};

export function BottomNav<T extends string>({
  items,
  activeId,
  onSelect,
}: BottomNavProps<T>) {
  return (
    <nav className="border-t border-line bg-surface2 pb-safe-bottom">
      <ul className="flex">
        {items.map((item) => (
          <li key={item.id} className="flex-1">
            <button
              type="button"
              aria-current={item.id === activeId ? "page" : undefined}
              onClick={() => onSelect(item.id)}
              className={cn(
                "w-full py-3 font-mono text-xs uppercase tracking-wider",
                item.id === activeId ? "text-acid" : "text-muted",
              )}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
