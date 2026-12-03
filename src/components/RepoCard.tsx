import type { Repo } from "../types";
import { useSummary } from "../hooks/useSummary";

export function RepoCard({ repo }: { repo: Repo }) {
  const { data: summary, isLoading } = useSummary(repo);

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl hover:shadow-slate-200/70 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <h3 className="break-all text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-sky-800">{repo.name}</h3>
        <span className="shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">★ {repo.stargazers_count}</span>
      </div>

      <p className="mt-3 min-h-12 flex-1 text-sm leading-6 text-slate-600">
        {isLoading ? (
          <span className="inline-flex items-center gap-2 text-slate-400">
            <span className="size-3 animate-spin rounded-full border-2 border-slate-300 border-t-sky-600" />
            Generando resumen…
          </span>
        ) : summary ?? repo.description ?? "Sin descripción disponible."}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-sm">
        {repo.language && (
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
            <span aria-hidden="true" className="size-2 rounded-full bg-sky-500" />
            {repo.language}
          </span>
        )}
        <div className="ml-auto flex items-center gap-4">
          {repo.homepage && (
            <a href={repo.homepage} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-sky-700 transition hover:text-sky-900 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-sky-600">
              Demo <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">↗</span>
            </a>
          )}
          <a href={repo.html_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-slate-600 transition hover:text-slate-950 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-sky-600">
            Código <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}