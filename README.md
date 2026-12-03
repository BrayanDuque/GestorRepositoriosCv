# RepoGestor

Generador automático de portafolios personales a partir de un usuario de GitHub, con descarga de la hoja de vida en PDF.

Escribes un usuario de GitHub y la app arma un portafolio con sus mejores repositorios. Después puedes completar tus datos y descargar una hoja de vida lista para enviar. No necesita backend, claves de API ni base de datos.

## Características

- **Portafolio automático:** perfil, biografía y los 6 repositorios más destacados (sin forks, ordenados por estrellas).
- **Resúmenes automáticos sin IA:** cada proyecto se describe con la primera frase útil de su `README`. Si no tiene, se genera un resumen con su lenguaje, temas y año de actualización.
- **Hoja de vida en PDF:** formulario con datos de contacto, perfil, experiencia, educación, idiomas y habilidades. Los lenguajes de tus repos se suman solos a las habilidades.
- **PDF real:** texto seleccionable, diseño de dos columnas, enlaces a los proyectos y foto opcional.
- **Siempre actualizado:** los datos se consultan en vivo a GitHub, así que el portafolio se actualiza solo cuando haces un push o cambias un README.
- **Privacidad:** lo que escribes en el formulario se guarda únicamente en tu navegador (`localStorage`).

## Tecnologías

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)
- [TanStack Query](https://tanstack.com/query)
- [@react-pdf/renderer](https://react-pdf.org/)
- API pública de GitHub

## Estructura del proyecto

```
RepoGestor/
├── public/
├── src/
│   ├── components/
│   │   ├── CvDocument.tsx    # Diseño del PDF
│   │   ├── CvForm.tsx        # Formulario de la hoja de vida
│   │   └── RepoCard.tsx      # Tarjeta de cada proyecto
│   ├── hooks/
│   │   ├── useCvData.ts      # Formulario persistido en localStorage
│   │   ├── useCvProjects.ts  # Proyectos y resúmenes para el PDF
│   │   ├── useRepos.ts       # Usuario y repositorios de GitHub
│   │   └── useSummary.ts     # Resumen de cada repositorio
│   ├── lib/
│   │   ├── github.ts         # Cliente de la API de GitHub
│   │   └── summary.ts        # Generador de resúmenes a partir del README
│   ├── pages/
│   │   ├── Home.tsx          # Búsqueda por usuario
│   │   ├── Portfolio.tsx     # Portafolio público
│   │   └── CvPage.tsx        # Editor y descarga de la hoja de vida
│   ├── types/
│   │   ├── index.ts          # Tipos de GitHub
│   │   └── cv.ts             # Tipos de la hoja de vida
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Rutas

| Ruta | Descripción |
| --- | --- |
| `/` | Página de inicio con el buscador de usuario |
| `/:username` | Portafolio del usuario de GitHub |
| `/:username/cv` | Formulario y descarga de la hoja de vida en PDF |

## Requisitos

- [Node.js](https://nodejs.org/) 18 o superior
- npm

## Instalación

```bash
# Clonar el repositorio
https://github.com/BrayanDuque/GestorRepositoriosCv.git
cd RepoGestor

# Instalar dependencias
npm install
```

## Uso

```bash
npm run dev
```

Abre `http://localhost:5173`, escribe un usuario de GitHub y listo.

### Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación para producción |
| `npm run preview` | Vista previa de la compilación |
| `npm run lint` | Revisión del código con ESLint |

## Cómo funciona

1. **Datos del perfil:** `src/lib/github.ts` consulta `users/:username` y `users/:username/repos` de la API pública de GitHub.
2. **Selección de proyectos:** se descartan los forks, se ordenan por estrellas y se toman los primeros 6.
3. **Resúmenes:** `src/lib/summary.ts` descarga el `README.md` de cada repo desde `raw.githubusercontent.com`, toma el primer párrafo con contenido y lo limpia (quita imágenes, enlaces y marcado). Si no hay README, arma un resumen con los datos del repo.
4. **Hoja de vida:** el formulario se guarda en `localStorage`. Al pulsar **Descargar PDF**, `@react-pdf/renderer` genera el documento en el navegador y lo descarga.

## Despliegue

Es una aplicación 100 % frontend y no necesita variables de entorno. Puedes publicarla gratis en Vercel, Netlify o Cloudflare Pages conectando el repositorio (detectan Vite automáticamente). Cada push al repositorio redespliega la aplicación.

Para que rutas como `/tu-usuario` funcionen al recargar la página, agrega la redirección según la plataforma:

**Vercel:** crea `vercel.json` en la raíz.

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**Netlify / Cloudflare Pages:** crea `public/_redirects`.

```
/* /index.html 200
```

## Limitaciones

- La API pública de GitHub permite alrededor de 60 consultas por hora por IP sin autenticación. Cada portafolio usa 2, y los README se descargan desde otro dominio que no cuenta para ese límite, por lo que alcanza de sobra para uso personal.
- Solo se leen repositorios públicos.
- El PDF no puede dibujar emojis; las tildes y la ñ funcionan sin problema.
- La foto en el PDF depende de que el navegador pueda descargar el avatar de GitHub. Si falla, desactiva la opción en el formulario.

## Próximas mejoras

- [ ] Vista previa en vivo del PDF junto al formulario
- [ ] Selector de temas (minimal, oscuro, creativo)
- [ ] Plantillas de color para la hoja de vida
- [ ] Elegir qué repositorios aparecen como destacados
- [ ] Inicio de sesión con GitHub (OAuth)

## Licencia

Distribuido bajo la licencia MIT. Agrega un archivo `LICENSE` si quieres publicarlo con esa licencia.
