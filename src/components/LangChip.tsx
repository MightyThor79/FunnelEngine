const inertAttribute: Record<string, string> = { inert: "" };

export function LangChip({ compact = false }: { compact?: boolean }) {
  return (
    <span
      {...inertAttribute}
      className="langchip"
      aria-disabled="true"
      tabIndex={-1}
      title="Language toggle — later"
    >
      {compact ? "EN | FI" : "EN | FI · DISABLED"}
    </span>
  );
}
