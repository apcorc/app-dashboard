type EmptyResultsProps = {
  onClear: () => void;
};

export function EmptyResults({ onClear }: EmptyResultsProps) {
  return (
    <div className="rounded-xl border border-dashed border-slate-800 bg-slate-900/40 px-6 py-16 text-center">
      <p className="text-base font-medium text-slate-200">
        No apps match your filters.
      </p>
      <p className="mt-2 text-sm text-slate-500">
        Try a different search term or clear the active filters.
      </p>
      <button
        type="button"
        onClick={onClear}
        className="mt-6 inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
      >
        Clear filters
      </button>
    </div>
  );
}
