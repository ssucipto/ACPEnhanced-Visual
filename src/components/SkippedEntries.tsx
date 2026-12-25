/** Names the milestones and tasks that were left out because they are not valid */
export function SkippedEntries({ items }: { items?: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <details className="bg-amber-50 border border-amber-300 rounded-lg p-3 text-xs text-amber-900">
      <summary className="cursor-pointer font-medium">
        ⚠️ {items.length} {items.length === 1 ? 'entry' : 'entries'} in progress.yaml could not be shown
      </summary>
      <ul className="mt-2 list-disc pl-5 space-y-0.5 font-mono">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </details>
  );
}
