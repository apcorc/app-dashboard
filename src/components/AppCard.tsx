import { Code, Lock } from 'lucide-react';
import { resolveAppLink } from '../lib/navigation';
import type { AppTile } from '../types/catalog';
import { AppIcon } from './AppIcon';

type AppCardProps = {
  app: AppTile;
};

export function AppCard({ app }: AppCardProps) {
  const isLocked = app.requiresAuth;
  const link = resolveAppLink(app.pathOrUrl, { isExternal: app.isExternal });

  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border ${
            isLocked
              ? 'border-slate-800 bg-slate-900/60 text-slate-500'
              : 'border-slate-700 bg-slate-800 text-slate-100'
          }`}
        >
          <AppIcon name={app.iconName} className="h-5 w-5" />
        </div>

        <div className="flex items-center gap-2">
          {isLocked ? (
            <span className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-900 px-2 py-0.5 text-xs font-medium text-slate-400">
              <Lock className="h-3 w-3" aria-hidden="true" />
              Locked
            </span>
          ) : (
            <span className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 text-xs font-medium text-slate-300">
              Open
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 space-y-1">
        <h2
          className={`text-base font-semibold tracking-tight ${
            isLocked ? 'text-slate-400' : 'text-slate-100'
          }`}
        >
          {app.title}
        </h2>
        <p className={`text-sm leading-relaxed ${isLocked ? 'text-slate-600' : 'text-slate-400'}`}>
          {app.description}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {app.tags.map((tag) => (
          <span
            key={tag}
            className={`rounded px-2 py-0.5 text-xs ${
              isLocked
                ? 'bg-slate-900 text-slate-600'
                : 'bg-slate-800 text-slate-300'
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
    </>
  );

  const githubLink = app.githubUrl ? (
    <a
      href={app.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => event.stopPropagation()}
      className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-slate-200"
      aria-label={`${app.title} on GitHub`}
    >
      <Code className="h-3.5 w-3.5" aria-hidden="true" />
      Source
    </a>
  ) : null;

  if (isLocked) {
    return (
      <article
        aria-disabled="true"
        className="flex h-full flex-col rounded-xl border border-slate-800 bg-slate-900/40 p-5 opacity-75"
      >
        {content}
        {githubLink}
      </article>
    );
  }

  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-800 bg-slate-900/70 p-5 transition-colors hover:border-slate-600 hover:bg-slate-900">
      <a
        href={link.href}
        target={link.target}
        rel={link.rel}
        className="flex flex-1 flex-col outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
      >
        {content}
      </a>
      {githubLink}
    </article>
  );
}
