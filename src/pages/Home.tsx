import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedUsername = username.trim();
    if (trimmedUsername) navigate(`/${trimmedUsername}`);
  };

  return (
    <main className="relative isolate flex min-h-screen items-center overflow-hidden bg-slate-950 px-4 py-8 text-white sm:px-6 lg:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute -right-24 -bottom-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(15,23,42,0.2),rgba(2,6,23,0.9))]" />
      </div>

      <div className="mx-auto w-full max-w-6xl">
        <header className="mb-16 flex items-center gap-3 sm:mb-20">
          <div className="grid size-10 place-items-center rounded-xl bg-sky-400 text-lg font-black text-slate-950 shadow-lg shadow-sky-500/20">
            G
          </div>
          <span className="text-sm font-bold tracking-wide text-white">Gitfolio</span>
        </header>

        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <section className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/10 px-3 py-1.5 text-xs font-semibold text-sky-200">
              <span className="size-1.5 rounded-full bg-sky-300" />
              Tu trabajo merece ser visto
            </div>
            <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Convierte tu GitHub en un{" "}
              <span className="bg-linear-to-br from-sky-300 to-indigo-300 bg-clip-text text-transparent">
                portafolio
              </span>{" "}
              profesional.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Explora tus proyectos, comparte tu perfil y prepara una hoja de vida lista para descargar.
              Solo necesitas tu usuario de GitHub.
            </p>

            <form onSubmit={handleSubmit} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <label className="sr-only" htmlFor="github-username">Usuario de GitHub</label>
              <div className="flex min-w-0 flex-1 items-center rounded-xl border border-white/15 bg-white/[0.07] px-4 transition focus-within:border-sky-300/70 focus-within:ring-4 focus-within:ring-sky-300/10">
                <span aria-hidden="true" className="mr-2 text-slate-400">@</span>
                <input
                  id="github-username"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="tu-usuario"
                  autoComplete="username"
                  className="min-w-0 flex-1 bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-slate-500"
                />
              </div>
              <button
                type="submit"
                disabled={!username.trim()}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-sky-300 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-sky-200 hover:shadow-lg hover:shadow-sky-400/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:shadow-none"
              >
                Crear mi portafolio
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </form>
            <p className="mt-3 text-xs text-slate-500">Sin registro. Tu perfil se genera al instante.</p>
          </section>

          <aside aria-label="Vista previa del portafolio" className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-4 rounded-4xl bg-linear-to-br from-sky-400/20 to-indigo-500/20 blur-2xl" />
            <div className="relative rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-2xl shadow-black/30 backdrop-blur sm:p-7">
              <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="grid size-12 place-items-center rounded-full bg-linear-to-br from-sky-300 to-indigo-400 text-lg font-bold text-slate-950">G</div>
                  <div>
                    <p className="font-bold text-white">Tu perfil</p>
                    <p className="text-xs text-slate-400">github.com/tu-usuario</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">EN LÍNEA</span>
              </div>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Proyectos destacados</h2>
                <span className="text-xs text-slate-500">03 proyectos</span>
              </div>
              <div className="space-y-3">
                {[
                  { name: "mi-proyecto-web", language: "TypeScript", color: "bg-sky-300" },
                  { name: "app-creativa", language: "JavaScript", color: "bg-amber-300" },
                  { name: "componentes-ui", language: "CSS", color: "bg-indigo-300" },
                ].map((project) => (
                  <div key={project.name} className="group rounded-xl border border-white/8 bg-white/3 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-sky-300/30 hover:bg-white/6">
                    <div className="flex items-center justify-between gap-3">
                      <p className="truncate text-sm font-semibold text-slate-100">{project.name}</p>
                      <span className="text-xs text-slate-500">☆ 24</span>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <span className={`size-2 rounded-full ${project.color}`} />
                      <span className="text-xs text-slate-400">{project.language}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between rounded-xl bg-sky-300/10 px-4 py-3 text-xs text-sky-100">
                <span>Tu experiencia, lista para compartir</span>
                <span aria-hidden="true">↗</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
