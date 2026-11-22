export function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div
      role="status"
      className="fixed inset-x-4 bottom-20 rounded-xl border border-line bg-card2 px-4 py-3 text-sm text-fore"
    >
      {message}
    </div>
  );
}
