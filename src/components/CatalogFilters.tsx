import { Search, X } from 'lucide-react';

type CatalogFiltersProps = {
  query: string;
  selectedTag: string | null;
  tags: string[];
  resultCount: number;
  onQueryChange: (query: string) => void;
  onTagSelect: (tag: string) => void;
  onClear: () => void;
};

export function CatalogFilters({
  query,
  selectedTag,
  tags,
  resultCount,
  onQueryChange,
  onTagSelect,
  onClear,
}: CatalogFiltersProps) {
  const hasActiveFilters = query.trim().length > 0 || selectedTag !== null;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative block min-w-0 flex-1">
          <span className="sr-only">Search apps</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search apps…"
            className="w-full rounded-lg border border-slate-800 bg-slate-900 py-2.5 pr-3 pl-10 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-slate-600 focus:ring-2 focus:ring-slate-600"
          />
        </label>

        {hasActiveFilters ? (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-slate-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            Clear filters
          </button>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => {
          const isSelected = selectedTag === tag;

          return (
            <button
              key={tag}
              type="button"
              onClick={() => onTagSelect(tag)}
              aria-pressed={isSelected}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                isSelected
                  ? 'border-slate-400 bg-slate-200 text-slate-900'
                  : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-600 hover:text-slate-100'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      <p className="text-xs text-slate-500">
        {resultCount} {resultCount === 1 ? 'app' : 'apps'}
      </p>
    </div>
  );
}
