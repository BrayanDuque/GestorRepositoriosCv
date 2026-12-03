import type { CvData, Education, Experience } from "../types/cv";

interface Props {
  cv: CvData;
  onChange: (cv: CvData) => void;
  defaultName: string;
  defaultBio: string;
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10";

function Field({
  label,
  value,
  onChange,
  multiline = false,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-sm font-semibold text-slate-700">{label}</span>
      {multiline ? (
        <textarea
          rows={3}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClass} resize-y`}
        />
      ) : (
        <input
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      )}
    </label>
  );
}

export function CvForm({ cv, onChange, defaultName, defaultBio }: Props) {
  const set = <K extends keyof CvData>(key: K, value: CvData[K]) =>
    onChange({ ...cv, [key]: value });

  const addExperience = () =>
    set("experience", [
      ...cv.experience,
      { id: crypto.randomUUID(), role: "", company: "", period: "", description: "" },
    ]);
  const updateExperience = (id: string, patch: Partial<Experience>) =>
    set("experience", cv.experience.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  const removeExperience = (id: string) =>
    set("experience", cv.experience.filter((e) => e.id !== id));

  const addEducation = () =>
    set("education", [
      ...cv.education,
      { id: crypto.randomUUID(), title: "", institution: "", period: "" },
    ]);
  const updateEducation = (id: string, patch: Partial<Education>) =>
    set("education", cv.education.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  const removeEducation = (id: string) =>
    set("education", cv.education.filter((e) => e.id !== id));

  return (
    <div className="space-y-5">
      <section className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="border-b border-slate-100 pb-4">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-700">01 · Tu perfil</p>
          <h2 className="mt-1 text-lg font-bold text-slate-900">Datos personales</h2>
        </div>
        <Field label="Nombre completo" value={cv.fullName} placeholder={defaultName} onChange={(v) => set("fullName", v)} />
        <Field label="Título profesional" value={cv.headline} placeholder="Desarrolladora Frontend" onChange={(v) => set("headline", v)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Correo" value={cv.email} onChange={(v) => set("email", v)} />
          <Field label="Teléfono" value={cv.phone} onChange={(v) => set("phone", v)} />
          <Field label="Ciudad / País" value={cv.location} onChange={(v) => set("location", v)} />
          <Field label="LinkedIn" value={cv.linkedin} placeholder="linkedin.com/in/tu-usuario" onChange={(v) => set("linkedin", v)} />
        </div>
        <Field label="Perfil profesional" multiline value={cv.profile} placeholder={defaultBio || "Cuéntanos quién eres en 2-3 frases"} onChange={(v) => set("profile", v)} />
        <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-slate-50 p-4 text-sm font-medium text-slate-700 transition hover:bg-sky-50">
          <input type="checkbox" checked={cv.showPhoto} onChange={(e) => set("showPhoto", e.target.checked)} className="size-4 accent-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600" />
          Incluir mi foto de GitHub
        </label>
      </section>

      <section className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-700">02 · Tu trayectoria</p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">Experiencia laboral</h2>
          </div>
          <button type="button" onClick={addExperience} className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm font-semibold text-sky-800 transition hover:border-sky-300 hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 active:scale-95">
            <span aria-hidden="true">+</span> Agregar
          </button>
        </div>
        {cv.experience.map((exp) => (
          <div key={exp.id} className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-sky-200 sm:p-5">
            <Field label="Cargo" value={exp.role} onChange={(v) => updateExperience(exp.id, { role: v })} />
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Empresa" value={exp.company} onChange={(v) => updateExperience(exp.id, { company: v })} />
              <Field label="Periodo" value={exp.period} placeholder="2023 - Actualidad" onChange={(v) => updateExperience(exp.id, { period: v })} />
            </div>
            <Field label="Funciones (una por línea)" multiline value={exp.description} onChange={(v) => updateExperience(exp.id, { description: v })} />
            <button type="button" onClick={() => removeExperience(exp.id)} className="rounded-lg px-2 py-1 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
              Eliminar
            </button>
          </div>
        ))}
        {cv.experience.length === 0 && <p className="rounded-xl border border-dashed border-slate-200 px-4 py-6 text-center text-sm text-slate-500">Agrega tu experiencia para destacar tu recorrido profesional.</p>}
      </section>

      <section className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-700">03 · Tu formación</p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">Educación</h2>
          </div>
          <button type="button" onClick={addEducation} className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm font-semibold text-sky-800 transition hover:border-sky-300 hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 active:scale-95">
            <span aria-hidden="true">+</span> Agregar
          </button>
        </div>
        {cv.education.map((edu) => (
          <div key={edu.id} className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-sky-200 sm:p-5">
            <Field label="Título" value={edu.title} onChange={(v) => updateEducation(edu.id, { title: v })} />
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Institución" value={edu.institution} onChange={(v) => updateEducation(edu.id, { institution: v })} />
              <Field label="Periodo" value={edu.period} onChange={(v) => updateEducation(edu.id, { period: v })} />
            </div>
            <button type="button" onClick={() => removeEducation(edu.id)} className="rounded-lg px-2 py-1 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
              Eliminar
            </button>
          </div>
        ))}
        {cv.education.length === 0 && <p className="rounded-xl border border-dashed border-slate-200 px-4 py-6 text-center text-sm text-slate-500">Agrega tus estudios, certificaciones o formación relevante.</p>}
      </section>

      <section className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="border-b border-slate-100 pb-4">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-700">04 · Un poco más</p>
          <h2 className="mt-1 text-lg font-bold text-slate-900">Habilidades e idiomas</h2>
        </div>
        <Field label="Habilidades extra (separadas por coma)" value={cv.extraSkills} placeholder="Trabajo en equipo, Git, Figma" onChange={(v) => set("extraSkills", v)} />
        <Field label="Idiomas (separados por coma)" value={cv.languages} placeholder="Español (nativo), Inglés (B1)" onChange={(v) => set("languages", v)} />
        <p className="text-xs text-slate-500">
          Los lenguajes de tus repositorios se agregan automáticamente a las habilidades.
        </p>
      </section>
    </div>
  );
}