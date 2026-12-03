import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { pdf } from "@react-pdf/renderer";
import { useGithubUser, useRepos } from "../hooks/useRepos";
import { useCvData } from "../hooks/useCvData";
import { useCvProjects } from "../hooks/useCvProjects";
import { CvForm } from "../components/CvForm";
import { CvDocument } from "../components/CvDocument";

export default function CvPage() {
  const { username = "" } = useParams();
  // el key reinicia el formulario si cambia el usuario
  return <CvEditor key={username} username={username} />;
}

function CvEditor({ username }: { username: string }) {
  const user = useGithubUser(username);
  const repos = useRepos(username);
  const projects = useCvProjects(repos.data);
  const [cv, setCv] = useCvData(username);
  const [generating, setGenerating] = useState(false);

  const skills = useMemo(
    () => [
      ...new Set(
        (repos.data ?? []).map((r) => r.language).filter((l): l is string => !!l)
      ),
    ],
    [repos.data]
  );

  if (user.isLoading || repos.isLoading)
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-3xl animate-pulse space-y-5">
          <div className="h-10 w-48 rounded-lg bg-slate-200" />
          <div className="h-40 rounded-3xl bg-white shadow-sm" />
          <div className="h-72 rounded-3xl bg-white shadow-sm" />
        </div>
      </main>
    );
  if (user.isError || repos.isError || !user.data)
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50 px-4 py-12">
        <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold text-slate-900">No pudimos cargar el perfil</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">Confirma el usuario de GitHub e inténtalo otra vez.</p>
          <Link to={`/${username}`} className="mt-6 inline-flex rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600">
            Volver al portafolio
          </Link>
        </section>
      </main>
    );

  const defaultName = user.data.name ?? user.data.login;
  const defaultBio = user.data.bio ?? "";

  const handleDownload = async () => {
    setGenerating(true);
    try {
      const finalCv = {
        ...cv,
        fullName: cv.fullName || defaultName,
        profile: cv.profile || defaultBio,
      };

      const blob = await pdf(
        <CvDocument
          cv={finalCv}
          user={user.data}
          skills={skills}
          projects={projects.data ?? []}
        />
      ).toBlob();

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `CV-${username}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      alert("No se pudo generar el PDF. Revisa la consola para ver el detalle.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link to={`/${username}`} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-sky-700 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-sky-600">
            <span aria-hidden="true">←</span> Volver al portafolio
          </Link>
          <button
            onClick={handleDownload}
            disabled={generating || projects.isLoading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-700 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none sm:w-auto"
          >
            {generating ? (
              <>
                <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                Generando PDF…
              </>
            ) : projects.isLoading ? "Cargando proyectos…" : "Descargar PDF"}
          </button>
        </div>

        <header className="mb-6 rounded-3xl bg-linear-to-br from-slate-900 to-slate-800 p-6 text-white shadow-lg shadow-slate-900/10 sm:p-8">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">Personaliza tu perfil</span>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Tu hoja de vida</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
            Completa lo que quieras. Se guarda solo en tu navegador. Si dejas el nombre o el perfil vacíos, se usan los de tu GitHub.
          </p>
        </header>

        <CvForm cv={cv} onChange={setCv} defaultName={defaultName} defaultBio={defaultBio} />
      </div>
    </main>
  );
}