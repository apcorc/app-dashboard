import { useState } from 'react';
import { AppCard } from './components/AppCard';
import { CatalogFilters } from './components/CatalogFilters';
import { EmptyResults } from './components/EmptyResults';
import { catalogManifest } from './data/manifest';
import { filterApps, getUniqueTags } from './lib/catalogFilters';

function App() {
  const [query, setQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const tags = getUniqueTags(catalogManifest.apps);
  const filteredApps = filterApps(catalogManifest.apps, query, selectedTag);

  const clearFilters = () => {
    setQuery('');
    setSelectedTag(null);
  };

  const handleTagSelect = (tag: string) => {
    setSelectedTag((current) => (current === tag ? null : tag));
  };

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <header className="mx-auto max-w-6xl space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          {catalogManifest.siteTitle}
        </h1>
        <p className="text-slate-400">{catalogManifest.siteDescription}</p>
      </header>

      <section className="mx-auto mt-8 max-w-6xl">
        <CatalogFilters
          query={query}
          selectedTag={selectedTag}
          tags={tags}
          resultCount={filteredApps.length}
          onQueryChange={setQuery}
          onTagSelect={handleTagSelect}
          onClear={clearFilters}
        />
      </section>

      <section className="mx-auto mt-8 max-w-6xl">
        {filteredApps.length === 0 ? (
          <EmptyResults onClear={clearFilters} />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredApps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
