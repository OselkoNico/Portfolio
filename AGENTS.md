# AGENTS.md — Reglas del portfolio

Para cualquier persona o IA (Claude Code, Codex…) que modifique este repositorio. **Parte A**: principios (React + TypeScript; el único servidor es `api/contact.ts`, función de Vercel). **Parte B**: este proyecto.

**DEBE** = obligatorio · **EVITA** = solo con justificación escrita en el PR · **PREFIERE** = opción por defecto. Si una tarea choca con estas reglas, la IA **se para y pregunta**.

Comandos: `npm install`, `npm run dev` (Vite, :5173), `npx tsc -b` (0 errores), `npm run lint` (oxlint: 0 errores y 0 avisos), `npm run build`. Lee **§A16** y **§A18** (y **§B9** si orquestas) antes de empezar y **§A17** antes de dar algo por acabado. Producto y diseño: `PRODUCT.md` (y `DESIGN.md` cuando exista).

---

# PARTE A — PRINCIPIOS GENERALES

## A1. Principios base

SRP, DRY (matiz en A4), KISS, YAGNI, composición antes que configuración. **Boy scout:** deja mejor el código que tocas, solo en la función que tocas; no refactorices ficheros ajenos a la tarea.

## A2. Arquitectura en capas

`pages → sections → components/ui · components/layout`; `sections → hooks → data → types`; `utils/` aparte. Cada capa solo conoce las de debajo.

| Capa | Responsabilidad | Prohibido |
|---|---|---|
| `types/` | Interfaces y tipos (no depende de nadie) | Lógica, datos |
| `data/` | Contenido tipado | JSX, lógica, estilos |
| `hooks/` | Lógica con estado reutilizable | Pintar UI |
| `utils/` | Funciones puras y mapas (`iconMaps.ts`) | React con estado, contenido |
| `components/ui/` | Primitivas sin dominio, todo por props | Importar `data/`, textos fijos |
| `components/layout/` | `Layout`, `Navbar`, `Footer` | Contenido de una sola página |
| `sections/` | Bloques de página; leen de `data/` o un hook y reparten por props | Lógica que no sea de presentación |
| `pages/` | Componer una ruta con secciones | Pintar datos directamente |

- Añadir un proyecto = una entrada en `data/projects.ts`, sin tocar componentes. Añadir una página = fichero en `pages/`, sus secciones y una ruta en `App.tsx`.
- Cambiar la organización de carpetas se registra (B8); un agente no lo hace por su cuenta.

## A3. Modularización y tamaños

oxlint **no impone** estos límites: se comprueban al revisar. Superar el objetivo obliga a preguntarse si hay más de una responsabilidad.

| Elemento | Objetivo | Si se supera |
|---|---|---|
| Función / hook | ≤ 30–40 líneas | Extraer subfunciones |
| Componente | ≤ 100 líneas | Extraer subcomponentes |
| Fichero | ≤ 200–250 líneas (`data/` puede más) | Partir por responsabilidad |
| Parámetros | ≤ 3 | Un objeto con nombre |
| Anidamiento | ≤ 3 niveles | Early return, extraer función |

**DEBE extraerse un componente** si: (1) el mismo JSX (o casi) está en 2 o más sitios; (2) tiene estado propio; (3) se puede nombrar con un sustantivo claro; (4) el padre supera los objetivos. Las primitivas de `ui/` usan variantes como props tipadas (`variant: "primary" | "secondary"`); antes de crear una, mira si una existente admite otra variante.

## A4. Duplicación

- **Regla de tres:** la segunda vez que copias lógica, apúntalo; la tercera, extrae. La UI repetida se extrae a la segunda.
- **Nunca se duplica:** contenido, tipos, mapas de iconos, colores del sistema de diseño.
- Si dos bloques se parecen pero cambian por motivos distintos, **no se unen**.
- Antes de crear un helper o componente, **busca si ya existe**.

## A5. Tipado estricto

1. `noUnusedLocals` y `noUnusedParameters` activos: **prohibido desactivarlos**. (`strict` pendiente, B5.)
2. **No se añade `any`:** usa `unknown` + estrechamiento, genéricos, `Record<UnionLiteral, T>`, tipos de evento de React, `Pick`/`Omit`/`Partial`.
3. **EVITA `as`** salvo en fronteras con comentario. `as unknown as X` prohibido.
4. **EVITA `!`**: comprueba y early return. Única excepción: `document.getElementById('root')!` en `main.tsx`.
5. Uniones literales para categorías, variantes e iconos, no `string`.
6. Una entidad = un tipo, en `types/`; no se redefine en un componente.
7. `@ts-ignore` prohibido; `oxlint-disable` o `@ts-expect-error` solo con comentario del porqué.
8. `import type` para tipos (`verbatimModuleSyntax`).

## A6. Contenido y datos

1. Todo el contenido vive en `data/`, tipado con `types/`; nada de proyectos, aptitudes, hitos o contacto a mano en un componente.
2. **Nada inventado:** cada afirmación debe poder comprobarse en un repositorio, el CV o el código. No se añaden cifras de cobertura, latencias, demos, enlaces a Swagger/Postman ni Docker que no existan (lista en `PRODUCT.md`, «Evidence on Hand»).
3. Fuentes de verdad: el **CV de IA** y los repos de github.com/OselkoNico. Los mockups de `../../imagenes/` mandan en lo visual; su texto es relleno.
4. Enlaces externos con `target="_blank"` y `rel="noopener noreferrer"`.
5. **Ningún secreto en el front:** las `VITE_*` acaban en el bundle.

## A7. Hooks y estado

1. Estado local → `useState`; lógica con estado reutilizable o que ensucia la sección → hook en `hooks/`.
2. **EVITA** Context o librerías de estado sin necesidad real (candidato: el idioma).
3. Limpia temporizadores y listeners en el retorno del efecto; dependencias completas y primitivas.
4. Prohibido `promise.then()` sin manejar el error (p. ej. `navigator.clipboard.writeText`).
5. Hooks antes de cualquier `return` temprano.
6. **EVITA** prop drilling de más de 2–3 niveles.
7. React Compiler activo: **no** añadas `useMemo`/`useCallback`/`memo` salvo problema medido.

## A8. Componentes

1. Presentacionales por defecto: datos por props, eventos por callbacks (`onSelect`, `onClick`).
2. Contempla estados vacíos (mensaje en un filtro sin resultados); nunca los rellenes con datos inventados.
3. `key` estable (`item.id`), no el índice si la lista puede cambiar.
4. Sin lógica en el JSX: calcula antes del `return` o en un hook.
5. Accesibilidad: `type="button"` en botones que no envían, `aria-label` en botones de icono, `alt` en imágenes, foco visible, teclado y `prefers-reduced-motion` respetado.
6. Semántica: un `h1` por página, encabezados en orden, `nav`, `main`, `section`, `footer`.
7. Textos visibles en `data/` o en constante con nombre; con el selector ES/EN (B8), todo texto visible pasa por las traducciones, en **los dos idiomas**.

## A9. Convenciones

| Tema | Regla |
|---|---|
| Idioma | Contenido en español (y en inglés con i18n); comentarios en **español**; identificadores en inglés (`camelCase`) |
| Nombres | Booleanos `is/has/can…`; handlers `handle…`; props de evento `on…` |
| Ficheros | Componentes `PascalCase.tsx` con `export default`; hooks `useAlgo.ts`; tipos en `types/` en minúscula; constantes `UPPER_SNAKE_CASE` |
| Rutas | En español: `/`, `/proyectos`, `/aptitudes`, `/sobre-mi` |
| Funciones | Verbo + objeto, una responsabilidad, early return, sin efectos ocultos |
| Mágicos | Números y cadenas a constantes con nombre |
| Comentarios | Explican el **porqué**; nada de código comentado |
| Imports | Sin imports ni variables sin usar |
| Logs | Sin `console.*` en lo que se publica |
| Estilos | Tailwind 4; reutiliza colores y tamaños del sistema de diseño (`DESIGN.md`), sin tonos sueltos; variantes con objetos de clases tipados, como en `Button` |
| Formato | **Respeta el estilo del fichero** (4 espacios, comillas dobles, punto y coma); no reformatees ficheros enteros |

## A10. Errores

- Las acciones que pueden fallar (copiar, enviar el formulario) muestran un mensaje claro; nunca fallan en silencio.
- `catch (e: unknown)` y se estrecha; prohibido `catch {}` vacío.
- Una ruta desconocida no deja la pantalla en blanco (404 pendiente, B5).

## A11. Seguridad y privacidad

- Ningún secreto ni clave en el repo ni en el bundle; no commitear `.env` ni ficheros con datos personales que no vayan a la web.
- Solo se publican los datos personales que Osel decidió mostrar (email, GitHub, LinkedIn, ubicación). El teléfono no se publica.

## A12. Pruebas

- Sin tests automáticos: prueba a mano en `npm run dev` (escritorio, móvil 375 px, teclado, rutas afectadas) y apunta cómo en el PR.
- Lógica en funciones puras exportadas, fuera de los componentes.
- Cuando haya tests, **PREFIERE** test primero (§A18.6).

## A13. Rendimiento

- Imágenes optimizadas antes de añadirlas (WebP o AVIF, al tamaño mostrado).
- Componentes animados de terceros (React Bits…): uno a uno, mirando el peso en el bundle y que respeten `prefers-reduced-motion`.

## A14. Robustez

- Formulario de contacto: una función de validación que devuelve errores por campo, reutilizada en el `onSubmit`.
- No se enlaza a demos ni páginas que no existen.

## A15. Git, PRs y decisiones

- **Ramas:** `feature/<tema>`, `fix/<tema>`, `refactor/<tema>`, desde `main` actualizado; nunca desde otra rama sin fusionar.
- **Commits:** Conventional Commits en español e infinitivo (`feat: añadir…`, `fix:`, `refactor:`, `style:`, `chore:`, `docs:`); un commit = un cambio coherente; archivos por su nombre, nunca `git add .`.
- **PR contra `main`:** línea inicial con lo que resuelve, apartados con viñetas de lo que cambia y `Comprobaciones:` con viñetas. Revisión y fusión: Osel.
- Las decisiones de arquitectura se registran con fecha y motivo (B8); un agente no las toma.

## A16. Reglas para agentes IA

1. **Alcance:** cambia solo lo que pide la tarea; mejoras fuera de alcance se **proponen** en el resumen.
2. **No añadas dependencias** sin aprobación explícita.
3. **No inventes** contenido, cifras, enlaces, rutas ni props: verifícalos en el código, el CV o los repos.
4. Antes de crear algo, **busca si ya existe** (componente, hook, tipo, dato, mapa de iconos).
5. **No desactives reglas** de lint ni de TypeScript para que algo pase.
6. Si la tarea obliga a romper una regla, **para y pregunta**.
7. **Nunca hagas push.** Ningún comando de git que cambie algo (rama, stash, reset…) sin permiso; para leer: `git --no-optional-locks`. **Excepción (commits):** con varios, lista todos (mensaje y archivos) y, con el permiso de Osel para esa lista, hazlos y comprueba con `git log --stat` que cada uno lleva lo suyo. El permiso vale solo para esa lista.
8. **No modifiques archivos ni crees carpetas o archivos sin que Osel acepte antes el plan.** Primero explica qué vas a cambiar (archivo con ruta, qué y por qué), sin pegar el código entero. La aceptación vale solo para ese plan. **Excepción:** traducciones siguiendo un texto ya aprobado.
9. Tras aplicar, **explica cada cambio en dos líneas** (archivo y líneas, qué y por qué). Es un proyecto de aprendizaje: ante un concepto nuevo de React o TypeScript, explica brevemente el porqué.
10. Tras aplicar, **revisa el diff**, pasa las comprobaciones y **mira el navegador** (escritorio y móvil) antes de darlo por bueno.
11. Si una verificación falla, **dilo con la salida**; no lo ocultes.
12. **Reparto Claude/Codex:** Claude orquesta (plan, diseño y arquitectura) y reparte el trabajo según §B9.

## A17. Definición de terminado

- [ ] `npx tsc -b`, `npm run lint` (0 avisos) y `npm run build` sin errores.
- [ ] Textos nuevos en `data/` (y en los dos idiomas con i18n).
- [ ] Nada inventado; los enlaces apuntan a sitios que existen.
- [ ] Sin `any`, `console.*`, código comentado ni tipos duplicados nuevos.
- [ ] Probado en el navegador: escritorio y móvil, teclado y rutas afectadas.
- [ ] Coherente con los mockups y `DESIGN.md`.
- [ ] Cierre según §A18.7.
- [ ] El diff solo contiene lo que pedía la tarea.

## A18. Flujo de trabajo (adaptado de ODD)

Adaptado de Organic Driven Development (gentle-shell). Se aplica en cada petición sin que Osel lo pida.

1. **Autorizar.** Una pregunta, revisión o propuesta es **solo lectura**: nada cambia hasta que se pide un cambio y se acepta el plan (A16.8). Si la intención no está clara, **una** pregunta y esperar.
2. **Explorar antes de proponer**, en proporción a la tarea: código implicado, lo que ya existe (A16.4) y el mockup si es visual. Si entenderlo pide más de ~3 búsquedas, se delega (subagente de solo lectura o Codex) y vuelve un resumen con `archivo:línea`.
3. **Resolver dudas.** Solo se pregunta lo que decide Osel (producto, diseño, alcance); el resto, leyendo el código. Separa hechos comprobados de suposiciones. Si un cambio de alto riesgo se apoya en una premisa importante sin comprobar, se contrasta una vez (Codex en solo lectura) antes de construir.
4. **Clasificar.** **Pequeña** si se cumplen las tres: está entendida, no toca alto riesgo y se podría terminar solo con la petición y el `git diff`; plan corto, directo y sin subagentes. **Grande** solo cuando falla esa última prueba (varias sesiones, esperas externas, requisitos que se perderían al resumir): el seguimiento (petición literal, pasos con criterio de aceptación, lo hecho, siguiente paso) va en la memoria de Claude del proyecto, nunca en un archivo del repo. El número de archivos o líneas nunca decide el tamaño.
5. **Alto riesgo** (error difícil de ver o deshacer, o que llega más allá del cambio):
   1. `api/contact.ts`, variables de entorno, secretos o Resend.
   2. Datos personales que se publican (A11).
   3. `vercel.json`, el build, el despliegue o las dependencias.
   4. Algo que usan varias páginas o secciones (primitivas de `ui/`, `data/` compartido, rutas).
   5. Un cambio cuyo fallo no detectaría ninguna comprobación (tsc, lint, build ni navegador).

   Además de las comprobaciones normales, lleva verificación independiente (revisión en solo lectura del otro proveedor, §B9) y va en su propio commit.
6. **Implementar tarea a tarea.** Test primero cuando haya un test ejecutable que cubra el cambio: verlo fallar, arreglar, verlo pasar. Mientras, comprobaciones rápidas de lo tocado; al final, las de A17. Commits revisables: ~400 líneas como referencia, no límite.
7. **Cerrar con pruebas.** El resumen final dice qué se verificó y cómo, qué comprobaciones fallan o quedan pendientes (con la salida, A16.11) y el siguiente paso; termina con `Riesgo: ninguno` o `Riesgo: punto N (motivo)` y 2–3 cosas concretas que Osel debe mirar (navegador o líneas del diff). Nada se da por hecho sin haberlo visto funcionar.

**Delegar por un motivo, no por tamaño:** una búsqueda amplia, dos o más partes grandes e independientes en archivos distintos, verificar algo de alto riesgo o, con Orca, repartir la cuota entre Claude y Codex (§B9). El encargo lleva la petición de Osel literal y lo que haga falta saber (A16.12). Si una revisión encuentra fallos: una ronda que los corrige todos y una recomprobación solo de esos puntos; si siguen, se informan como pendientes sin entrar en bucle.

**Proporcionalidad:** no se añaden comprobaciones, documentos ni pasos sin un criterio de aceptación o un riesgo con nombre.

**Incidentes:** si algo sale mal fuera del cambio (carpeta o rama equivocada, git no previsto, arreglo del entorno), se para, se explica y se diagnostica antes de seguir.

---

# PARTE B — ESTE PROYECTO: PORTFOLIO

## B1. Stack

React 19, TypeScript 6, Vite 8, React Router 7 (`BrowserRouter`), React Compiler, Tailwind 4, `lucide-react` (genéricos) y `react-icons` (marcas) mapeados en `utils/iconMaps.ts`, `tsc` y oxlint. Skills de diseño: Impeccable (`/impeccable`, sin hook) y `/jury` para la crítica final. Despliegue en Vercel: web estática + `api/contact.ts` (envía el formulario con Resend; `vercel.json` reescribe las rutas de la SPA).

## B2. Carpetas (`src/`)

Rutas en `App.tsx`: `/` Home, `/proyectos` Projects, `/aptitudes` Skills, `/sobre-mi` About.

- `components/layout/`: Footer, Layout, NavActions, Navbar
- `components/ui/`: Badge, Button, Card, CodeWindow, Eyebrow, GridBackdrop, GridZone, ProjectCard, SkillCard, Tag
- `sections/`: AboutHeader, AboutStory, AvailabilityCard, ContactCTA, ContactForm, ContactInfo, CtaBanner, DeveloperCode, FeaturedProjects, Hero, MilestoneTimeline, ProjectsGrid, ProjectsHeader, SkillCategorySection, SkillsHeader, Specialities, TransferableSkills
- `pages/`: About, Home, Projects, Skills
- `hooks/`: useContactForm, useCopyToClipboard, usePointerGlow, useProjectFilter, useSkillFilter
- `types/`: aboutPage, contactForm, hero, home, icon, milestone, navLink, practice, project, projectsPage, skill, skillsPage, specialty, stat, transferableSkill
- `utils/`: iconMaps, skillGrid, validateContactForm
- `data/`: aboutPage, contact, hero, home, milestones, navigation, practices, projects, projectsPage, skills, skillsPage, specialties, stats, transferableSkills
- `assets/`: avatar-112.webp, avatar-168.webp, projects/

Particularidades:

- `Navbar` tiene menú móvil por debajo de `xl`; `Layout` = Navbar + `<Outlet/>` + Footer.
- `components/ui/`: `Badge` está sin uso; `GridBackdrop` (plano técnico de fondo: `hero`, `page`, `quiet`) y `GridZone` (envuelve una zona con ese fondo).
- `data/contact` guarda email, GitHub y CV; el CV en PDF descargable está en `public/`.
- `api/contact.ts` (raíz): secretos en variables de entorno de Vercel (`.env.example`), nunca `VITE_*`.

## B3. Particularidades

- **Mockups:** `/Users/oselnicolas/Documents/Formación/Portfolio/imagenes/` (1. principal, 2. proyectos, 3. sobre mí, 4. habilidades). Se respeta su estética; el contenido es real.
- **Gestión de Proveedores** tiene dos repos, y se enlazan los dos: `gestion-proveedores` (frontend Angular) y `Angular-NodeJS-Backend` (API).
- **Disponibilidad:** «abierto a oportunidades», sin «incorporación inmediata» (prácticas en Ddreamers desde octubre de 2026).
- **Idiomas:** español e inglés con selector (pendiente); el español es el texto de origen.
- **Ubicación:** Sopela (Bizkaia).

## B4. Ejemplo de referencia

Para código nuevo, el patrón es la página de Proyectos: `pages/Projects.tsx` compone `ProjectsHeader` y `ProjectsGrid`, que leen de `data/projects.ts` y pintan con `ProjectCard`.

## B5. Deuda conocida (no copiar estos patrones)

- `Skills.tsx` y `About.tsx` solo tienen un `<h1>` (con la clase errónea `text-3x1`).
- `strict` no está activado en `tsconfig.app.json` (activarlo da 0 errores nuevos): pendiente de decidir (B8).
- `avatar.png` pesa 1,9 MB.
- Sin página 404.
- README desactualizado: su esquema de carpetas no coincide con el real.

## B6. Receta para una tarea

1. Osel: `git switch main && git pull` y `git switch -c feature/<tema>`.
2. Mira el mockup y lo que ya existe.
3. Primero `types/` y `data/`, luego `ui/` si hace falta, luego secciones y por último la página.
4. Verifica (A17) y mira el navegador.
5. Commits según A15; el push y el PR los hace Osel.

## B7. Cómo se hacen cumplir las reglas

- **`tsc`** (`noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `erasableSyntaxOnly`): imports o parámetros sin usar son error.
- **oxlint:** `react/rules-of-hooks` (error) y `react/only-export-components` (aviso). **No impone** tamaños, `no-console` ni capas: se revisan a mano.
- **Líneas base** (no pueden subir, 2026-12-01): `tsc` 0 errores · oxlint 0 errores y 0 avisos · `npm run build` correcto.

## B8. Registro de decisiones

| Fecha | Decisión |
|---|---|
| 2026-09 | Contenido en `data/` tipado con `types/`, separado de los componentes |
| 2026-12-01 | El CV de IA es la fuente del contenido; público: recruiters de full stack que valoran la IA |
| 2026-12-01 | Web en español e inglés con selector |
| 2026-12-01 | Skills de diseño: Impeccable (sin hook) y `/jury` |
| 2026-12-01 | Despliegue en Vercel; el formulario envía con `api/contact.ts` y Resend; validación compartida en `utils/validateContactForm.ts` |
| 2026-12-01 | El teléfono no se publica en la web (va en el CV descargable) |
| 2026-12-01 | Excepción a §A15: ramas encadenadas `feature/responsive-design` → `feature/skills-page` → `feature/about-page` → `feature/contact-api`, que salen de `feature/projects-page` sin fusionar; se fusionan en ese orden |
| 2026-12-02 | Flujo de §A18, adaptado de ODD; el seguimiento de tareas grandes va en la memoria de Claude, no en el repo |
| 2026-12-04 | Orquestación con Orca (§B9): Claude orquesta y reparte entre workers de Codex y Claude por nivel, con esfuerzo máximo `medium`, para sumar las dos cuotas |
| — | Pendientes: librería de i18n, activar `strict`, dominio propio para Resend, regla de rate limit en el panel de Vercel |

## B9. Orquestación con Orca

Aplica a proyectos cuyo `AGENTS.md` autorice delegar en Codex mediante workers de Orca. Para el orquestador: la sesión de Claude que planifica y habla con Osel. Lanza workers con la skill `orchestration` (`worker-start --agent … --model … --effort …`); modelos: `orca agent models --agent <claude|codex>`.

| Nivel | Señales | Worker | Esfuerzo |
|---|---|---|---|
| Mecánica | Especificación cerrada, patrón decidido, sin decisiones (datos, traducciones, renombrados) | `codex` · `gpt-6-luna` | low |
| Normal | Especificación cerrada con varias capas, o componente nuevo según §B4 | `codex` · `gpt-6.2-sol` | low o medium |
| Delicada | Alto riesgo (§A18.5), causa desconocida o algo compartido | `codex` · `gpt-6.2-sol` (si falla por diagnóstico o calidad: `gpt-6.2-astra`) | medium |
| Diseño | Necesita `/impeccable` o criterio visual | `claude` · `claude-sonnet-5-5` (rediseño: `claude-opus-5-5`) | medium |
| Revisión | Cierre de una tarea delicada: en una sesión nueva, sobre el diff que se va a entregar, en solo lectura, por el otro proveedor | Si implementó Codex: `claude` · `claude-opus-5-5`; si Claude: `codex` · `gpt-6.2-astra` | medium |

- **Esfuerzo máximo `medium`.** Si no basta, se sube de modelo, no de esfuerzo.
- **Escalado según la causa:** si falta contexto, se corrige el encargo y puede repetir el mismo worker; si falla el entorno, se intenta recuperar o se comprueba si el bloqueo sigue. Solo un fallo de diagnóstico, criterio o calidad sube de modelo, pasando al siguiente lo ya comprobado. Si `gpt-6.2-astra` sigue bloqueado tras aplicar lo anterior, o si hace falta una decisión de Osel, se le consulta. Si una tarea resultó más simple de lo previsto, las parecidas bajan de nivel.
- **Cuota:** la implementación va a Codex por defecto. Si su cuota se agota, lo mecánico pasa a `claude-haiku-5-5` (low) y lo demás a Claude; se avisa a Osel.
- **Encargo autocontenido:** archivos que puede tocar, qué no tocar y criterio de terminado. En UI, incluye las reglas de Impeccable que apliquen: sin texto con degradado, emojis como iconos, barras de relleno ni bordes de un solo lado; contraste ≥ 4,5:1; estados hover, foco y vacío; sin scroll horizontal a 375 px.
- **Informe corto:** qué cambió (`archivo:línea`) y qué comprobaciones pasaron o fallaron.
- **Paralelo:** como mucho 2 workers, cada uno en su worktree, si tocan archivos distintos y pueden implementar y comprobar su parte de forma independiente. Si comparten un contrato, debe quedar fijado en ambos encargos. Si una tarea depende de que la otra esté integrada, van en serie. Al acabar, el orquestador revisa el diff integrado y prueba el flujo conjunto.
- **Revisión:** recibe el encargo original, el criterio de terminado, el diff integrado que se va a entregar y las comprobaciones hechas, para detectar regresiones y requisitos olvidados.
- **Git:** los workers no hacen commit, push ni cambian de rama; el orquestador revisa el diff y el navegador (§A16.10) y propone los commits (§A16.7).
