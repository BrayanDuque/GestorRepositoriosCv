import { useGithubUser, useRepos } from "../hooks/useRepos";
import { RepoCard } from "../components/RepoCard";
import { Link, useParams } from "react-router-dom";

export default function Portfolio() {
  const { username = "" } = useParams();
  const user = useGithubUser(username);
  const repos = useRepos(username);

  if (user.isLoading || repos.isLoading)
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-5xl animate-pulse space-y-8">
          <div className="h-48 rounded-3xl bg-white shadow-sm" />
          <div className="h-8 w-56 rounded-lg bg-slate-200" />
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="h-40 rounded-2xl bg-white shadow-sm" />
            <div className="h-40 rounded-2xl bg-white shadow-sm" />
          </div>
        </div>
      </main>
    );
  if (user.isError || repos.isError)
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50 px-4 py-12">
        <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-rose-50 text-2xl text-rose-600" aria-hidden="true">!</span>
          <h1 className="mt-5 text-xl font-bold text-slate-900">No encontramos este perfil</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Revisa el nombre de usuario de GitHub e inténtalo de nuevo.
          </p>
          <Link to="/" className="mt-6 inline-flex rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600">
            Volver al inicio
          </Link>
        </section>
      </main>
    );

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
          <div aria-hidden="true" className="absolute -right-16 -top-24 size-64 rounded-full bg-sky-100 blur-3xl" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
            <img
              src={user.data!.avatar_url}
              alt={`${user.data!.login} avatar`}
              className="size-20 rounded-2xl object-cover ring-4 ring-slate-100 sm:size-24 sm:rounded-3xl"
            />
            <div className="min-w-0 flex-1">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">Portafolio GitHub</span>
              <h1 className="mt-1 wrap-break-word text-2xl font-black tracking-tight sm:text-3xl">
                {user.data!.name ?? user.data!.login}
              </h1>
              <p className="mt-1 text-sm font-medium text-slate-500">@{user.data!.login}</p>
              {user.data!.bio && (
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">{user.data!.bio}</p>
              )}
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:items-end">
              <Link
                to={`/${username}/cv`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-700 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 active:translate-y-0"
              >
                <span aria-hidden="true">↗</span>
                Crear hoja de vida
              </Link>
              <a
                href={user.data!.html_url}
                target="_blank"
                rel="noreferrer"
                className="text-center text-xs font-semibold text-slate-500 transition hover:text-sky-700 sm:text-right"
              >
                Ver perfil en GitHub
              </a>
            </div>
          </div>
        </header>

        <section className="mt-10 sm:mt-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">Lo que has construido</p>
              <h2 className="mt-1 text-2xl font-black tracking-tight">Proyectos destacados</h2>
            </div>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600">
              {repos.data!.length} {repos.data!.length === 1 ? "repositorio" : "repositorios"}
            </span>
          </div>
          {repos.data!.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
              {repos.data!.map((repo) => (
                <RepoCard key={repo.id} repo={repo} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
              <p className="font-semibold text-slate-800">Todavía no hay proyectos públicos para mostrar.</p>
              <p className="mt-2 text-sm text-slate-500">Cuando agregues repositorios públicos, aparecerán aquí.</p>
            </div>
          )}
        </section>
        <footer className="py-10 text-center text-xs text-slate-400">Generado con Gitfolio</footer>
      </div>
    </main>
  );
}