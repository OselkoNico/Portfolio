# AGENTS.md — Guía de arquitectura y código limpio (Portfolio)

Reglas para cualquier persona o IA (Claude Code, Codex…) que modifique este repositorio.

- **Parte A — Principios generales.** Web con React y TypeScript; el único servidor es la función `api/contact.ts` (Vercel) del formulario.
- **Parte B — Este proyecto.** Stack, carpetas, nombres reales, decisiones y deuda conocida del portfolio.

Palabras clave: **DEBE** = obligatorio · **EVITA** = solo con justificación escrita en el PR · **PREFIERE** = opción por defecto.

Si una tarea choca con estas reglas, la IA **se para y pregunta** antes de saltárselas.

## Antes de empezar (comandos de este proyecto)

```bash
npm install                                        # dependencias
npm run dev                                        # servidor de desarrollo (Vite, http://localhost:5173)
npx tsc -b                                         # tipos: 0 errores (§B7)
npm run lint                                       # oxlint: 0 errores y 0 avisos (§B7)
npm run build                                      # tsc + build de producción; tiene que terminar sin errores
```

Lee **§A16 (reglas para IA)** y **§A18 (flujo de trabajo)** antes de empezar, y **§A17 (definición de terminado)** antes de dar una tarea por acabada. El contexto de producto y de diseño está en `PRODUCT.md` (y en `DESIGN.md` cuando exista).

---

# PARTE A — PRINCIPIOS GENERALES

## A1. Principios base

- Se aplican siempre SRP, DRY (con el matiz de A4), KISS, YAGNI y composición antes que configuración; las capas están en A2.
- **Regla del boy scout:** deja mejor el código que tocas, **solo en la función que tocas**, sin refactorizar ficheros enteros ajenos a la tarea.

## A2. Arquitectura en capas

```
[ pages ]  →  [ sections ]  →  [ components/ui · components/layout ]
     ↘              ↓                    ↑
       [ hooks ]  →  [ data ]  →  [ types ]          utils/ (funciones puras, mapas de iconos)
```

**Regla de dependencia:** cada capa solo conoce las de debajo.
- Una página **compone secciones**; no pinta tarjetas ni listas por su cuenta.
- Una sección lee de `data/` (o de un hook) y reparte por props a los componentes.
- Un componente de `components/ui/` **no importa** nada de `data/` ni conoce el dominio del portfolio: recibe todo por props.
- `types/` no depende de nadie.

| Capa | Responsabilidad | Prohibido |
|---|---|---|
| `types/` | Interfaces y tipos (Project, Skill, Milestone, iconos…) | Lógica, datos |
| `data/` | Contenido tipado: proyectos, aptitudes, hitos, estadísticas… | JSX, lógica, estilos |
| `hooks/` | Lógica con estado reutilizable (filtro de proyectos, idioma…) | Pintar UI |
| `utils/` | Funciones puras y mapas (`iconMaps.ts`) | React con estado, contenido |
| `components/ui/` | Primitivas sin dominio: `Button`, `Badge`, `Card`, `CodeWindow`, `ProjectCard` | Importar `data/`, textos fijos |
| `components/layout/` | `Layout`, `Navbar`, `Footer` | Contenido de una sola página |
| `sections/` | Bloques grandes de una página (Hero, ProjectsGrid…) | Lógica que no sea de presentación |
| `pages/` | Componer una ruta con secciones | Pintar datos directamente |

- Para escalar, **añadir un proyecto debe significar añadir una entrada en `data/projects.ts`**, no tocar componentes. Añadir una página = un fichero en `pages/`, sus secciones y una ruta en `App.tsx`.
- Cambiar la organización de carpetas es una decisión que se registra (B8), no algo que haga un agente por su cuenta.

## A3. Modularización y tamaños

oxlint **no impone estos límites**: se comprueban al revisar. Superar el objetivo obliga a preguntarse si hay más de una responsabilidad.

| Elemento | Objetivo | Si se supera |
|---|---|---|
| Función / hook (`.ts`) | ≤ 30–40 líneas | Extraer subfunciones con nombre |
| Componente (función en `.tsx`) | ≤ 100 líneas | Extraer subcomponentes |
| Fichero cualquiera | ≤ 200–250 líneas (los de `data/` pueden ser más largos) | Partir por responsabilidad |
| Parámetros / props sueltas | ≤ 3 parámetros por función | Un objeto con nombre |
| Anidamiento (`if`/bucles) | ≤ 3 niveles | Early return, extraer función |

### Cuándo extraer un componente
DEBE extraerse cuando se cumple **cualquiera** de estas:
1. El mismo JSX (o casi) aparece en **2 o más sitios** (ya pasó con `CtaBanner` y `ProjectCard`).
2. Un bloque tiene **estado propio** (copiar email, filtro activo, formulario).
3. Un bloque se puede **nombrar** con un sustantivo claro (`SectionEyebrow`, `StatItem`).
4. El componente padre supera los objetivos de la tabla.

### Primitivas de UI
Las primitivas de `components/ui/` no conocen el dominio y sus variantes son props tipadas (`variant: "primary" | "secondary"`). Antes de crear una nueva, mira si una existente admite una variante más.

## A4. Duplicación: DRY con criterio

- **Regla de tres:** la segunda vez que copias lógica, apúntalo; la **tercera, extrae**. La UI repetida se extrae ya a la segunda.
- **Nunca se duplica:** contenido (un proyecto, un dato de contacto, el email), tipos, mapas de iconos, colores del sistema de diseño.
- **Matiz:** la duplicación es más barata que una abstracción equivocada. Si dos bloques se parecen pero cambian por motivos distintos, **no se unen**.
- Antes de crear un helper o componente, **busca si ya existe**.

## A5. Tipado estricto

1. `noUnusedLocals` y `noUnusedParameters` están activos en `tsconfig.app.json`. **Prohibido desactivarlos.** (`strict` está pendiente de activar, ver B5.)
2. **No se añade `any`.** Alternativas:

| Situación | Usa |
|---|---|
| No sabes la forma (`JSON.parse`, `catch (e)`) | `unknown` + estrechamiento (`typeof`, `in`, `instanceof`) |
| Función genérica | Genéricos `<T>` |
| Objeto con claves fijas conocidas | `Record<UnionLiteral, T>` (como `iconNameMap`) |
| Evento de React | `React.ChangeEvent<HTMLInputElement>`, `React.MouseEvent`… |
| Subconjunto de un tipo | `Pick<T, ...>`, `Omit<T, ...>`, `Partial<T>` |

3. **EVITA `as`** salvo en fronteras justificadas con comentario. `as unknown as X` está prohibido.
4. **EVITA `!`** (non-null assertion): comprueba y haz early return. Única excepción existente: `document.getElementById('root')!` en `main.tsx`.
5. Uniones literales para categorías, variantes e iconos, no `string` (ver `types/icon.ts` y `Project["category"]`).
6. **Una entidad = un tipo, en un sitio** (`types/`). No se redefine `Project` en un componente.
7. `@ts-ignore` está prohibido; `oxlint-disable` o `@ts-expect-error` solo con comentario que explique por qué.
8. `import type` para importar solo tipos (`verbatimModuleSyntax` está activo).

## A6. Contenido y datos

1. **Todo el contenido vive en `data/`**, tipado con su interfaz de `types/`. Ningún proyecto, aptitud, hito o dato de contacto se escribe a mano dentro de un componente.
2. **Nada inventado:** cada afirmación tiene que poder comprobarse en un repositorio, en el CV o en el código. No se añaden cifras de cobertura, latencias, demos, enlaces a Swagger/Postman ni Docker que no existan (lista completa en `PRODUCT.md`, «Evidence on Hand»).
3. Las fuentes de verdad son el **CV de IA** y los repositorios de github.com/OselkoNico. Los mockups de `../../imagenes/` mandan en lo visual; su texto es de relleno.
4. Los enlaces externos llevan `target="_blank"` y `rel="noopener noreferrer"`.
5. **Ningún secreto en el front.** Las variables `VITE_*` acaban en el bundle.

## A7. Hooks y estado

1. Estado local → `useState`. Lógica con estado que se reutiliza o que ensucia la sección → un hook en `hooks/` (`useProjectFilter`).
2. No hay estado global ni servidor: **EVITA** añadir Context o librerías de estado sin una necesidad real (el idioma, cuando llegue, es el candidato natural a Context).
3. Limpieza siempre: temporizadores y listeners se limpian en el retorno del efecto.
4. Dependencias de efectos completas y **primitivas**.
5. Prohibido `promise.then()` sin manejar el error (por ejemplo `navigator.clipboard.writeText`).
6. Los hooks se llaman siempre antes de cualquier `return` temprano.
7. **EVITA el prop drilling de más de 2–3 niveles.**
8. El React Compiler está activo (`babel-plugin-react-compiler`): **no** se añaden `useMemo`/`useCallback`/`memo` a mano salvo problema medido.

## A8. Componentes

1. **Presentacionales por defecto:** datos por props, eventos por callbacks (`onSelect`, `onClick`).
2. Estados vacíos contemplados (un filtro sin resultados muestra un mensaje). **Nunca** se rellenan con datos inventados.
3. `key` estable (`item.id`), nunca el índice si la lista puede cambiar.
4. Sin lógica en el JSX: se calcula antes del `return` o en un hook.
5. Accesibilidad: `type="button"` en botones que no envían formularios, `aria-label` en botones de icono, imágenes con `alt`, foco visible, navegación con teclado y `prefers-reduced-motion` respetado en animaciones.
6. Semántica: un `h1` por página, encabezados en orden, `nav`, `main`, `section`, `footer`.
7. **Textos visibles:** mientras no haya i18n, en `data/` o como constante con nombre. Cuando llegue el selector ES/EN (B8), todo texto visible pasa por las traducciones, en **los dos idiomas**.

## A9. Convenciones de código limpio

| Tema | Regla |
|---|---|
| Idioma | Contenido en español (y en inglés cuando haya i18n); comentarios en **español**; identificadores en inglés (`camelCase`). |
| Nombres | Descriptivos. Booleanos `is/has/can…`; handlers `handle…`; props de evento `on…`. |
| Ficheros | Componentes `PascalCase.tsx` con `export default`; hooks `useAlgo.ts`; tipos en `types/` en minúscula (`project.ts`); constantes `UPPER_SNAKE_CASE`. |
| Rutas | En español: `/`, `/proyectos`, `/aptitudes`, `/sobre-mi`. |
| Funciones | Verbo + objeto, una responsabilidad, early return, sin efectos ocultos. |
| Números y cadenas mágicas | A constantes con nombre (el email de contacto, la URL de GitHub). |
| Comentarios | Explican el **porqué**. **Nada de código comentado.** |
| Imports | Sin imports ni variables sin usar (es error de `tsc`). |
| Logs | Sin `console.*` en el código que se publica. |
| Estilos | Clases de Tailwind 4; los colores y tamaños del sistema de diseño se reutilizan (ver `DESIGN.md` cuando exista), no se inventan tonos sueltos. Variantes con objetos de clases tipados, como en `Button`. |
| Formato | **Respeta el estilo del fichero** (4 espacios, comillas dobles, punto y coma). **No reformatees ficheros enteros.** |

## A10. Errores

- Acciones que pueden fallar (copiar al portapapeles, enviar el formulario) muestran un mensaje claro al usuario; nunca fallan en silencio.
- `catch (e: unknown)` y se estrecha. Prohibido `catch {}` vacío.
- Una ruta desconocida no debe dejar la pantalla en blanco (página 404 pendiente, ver B5).

## A11. Seguridad y privacidad

- Ningún secreto ni clave en el repositorio ni en el bundle.
- Datos personales: solo se publican los que el usuario ha decidido mostrar (email, GitHub, LinkedIn, ubicación). El teléfono no se publica (decidido el 2026-12-01).
- No commitear `.env`, claves ni ficheros con datos personales que no vayan a la web.

## A12. Pruebas

- No hay tests automáticos. Cada cambio se **prueba a mano** en `npm run dev`: escritorio y móvil (375 px), navegación con teclado y las rutas afectadas. Se apunta cómo en el PR.
- El código se escribe **testeable**: lógica en funciones puras exportadas, fuera de los componentes.
- Cuando haya tests, un cambio de comportamiento **PREFIERE** test primero (§A18.6).

## A13. Rendimiento

- Imágenes optimizadas antes de añadirlas (WebP o AVIF, tamaño ajustado al que se muestra). `avatar.png` pesa 1,9 MB y está pendiente (B5).
- Componentes animados de terceros (React Bits…): uno a uno, mirando cuánto añaden al bundle y si respetan `prefers-reduced-motion`.

## A14. Robustez

- **Formulario de contacto:** una función de validación que devuelve errores por campo, reutilizada en el `onSubmit`. El envío está pendiente de decidir (B8).
- Enlaces y rutas: no se enlaza a demos ni páginas que no existen.

## A15. Git, PRs y decisiones

- **Ramas:** `feature/<tema>`, `fix/<tema>`, `refactor/<tema>`, saliendo de `main` actualizado. **Nunca** una rama que salga de otra sin fusionar.
- **Commits:** Conventional Commits en español y en infinitivo: `feat: añadir…`, `fix: corregir…`, `refactor: extraer…`, `style: ajustar…`, `chore: …`, `docs: …`. Un commit = un cambio coherente.
- **Archivos por su nombre**, nunca `git add .`.
- **PR contra `main`**: línea inicial con lo que resuelve, apartados con viñetas de lo que cambia y `Comprobaciones:` con viñetas.
- **Revisión y fusión** las hace Osel.
- **Decisiones de arquitectura** se registran con fecha y motivo (B8). Un agente no las toma por su cuenta.

## A16. Reglas específicas para agentes IA

1. **Alcance:** cambia solo lo que pide la tarea. Mejoras fuera de alcance → se **proponen** en el resumen, no se hacen.
2. **No añadas dependencias** sin aprobación explícita.
3. **No inventes** contenido, cifras, enlaces, rutas ni props: verifícalos en el código, el CV o los repositorios.
4. Antes de crear algo, **busca si ya existe** (componente, hook, tipo, dato, mapa de iconos).
5. **No desactives reglas** de lint ni de TypeScript para que algo pase.
6. Si la tarea obliga a romper una regla, **para y pregunta**.
7. **Nunca hagas push.** Tampoco ejecutes comandos de git que cambien algo (rama, stash, reset…) sin permiso. Para leer: `git --no-optional-locks`. **Excepción (commits):** con varios commits, lista todos (mensaje y archivos) y, con el permiso de Osel para esa lista, hazlos y comprueba con `git log --stat` que cada uno lleva lo suyo. El permiso vale solo para esa lista.
8. **No modifiques archivos del proyecto ni crees carpetas o archivos sin que Osel acepte antes el plan.** Primero explica todo lo que vas a cambiar (archivo con su ruta, qué y por qué), sin pegar el código entero. Con su aceptación, aplícalo. La aceptación vale solo para ese plan. **Excepción:** las traducciones siguiendo un texto ya aprobado.
9. Después de aplicar los cambios, **explica cada uno en dos líneas** (archivo y líneas, qué cambia y por qué) para que Osel revise el diff. Es un proyecto de aprendizaje: cuando aparezca un concepto nuevo de React o TypeScript, explica brevemente el porqué.
10. Tras aplicar los cambios, **revisa el diff**, pasa las comprobaciones y **mira el resultado en el navegador** (escritorio y móvil) antes de darlos por buenos.
11. Si una verificación falla, **dilo con la salida**; no lo ocultes ni lo des por bueno.
12. **Reparto entre Claude y Codex:** Claude se encarga del plan, el diseño y la arquitectura. Codex hace tareas mecánicas dentro de un plan ya aceptado (rellenar `data/` desde el CV, traducciones ES→EN, cambios repetidos con un patrón decidido) y la revisión final con `/codex:review` contra `main`. Codex nunca hace push ni cambia de rama. Se delega solo con un motivo (§A18).

## A17. Definición de terminado

- [ ] `npx tsc -b` sin errores.
- [ ] `npm run lint` sin errores ni avisos.
- [ ] `npm run build` termina bien.
- [ ] Textos nuevos en `data/` (y en los dos idiomas cuando haya i18n).
- [ ] Ningún dato inventado; los enlaces apuntan a sitios que existen.
- [ ] Sin `any`, `console.*`, código comentado ni tipos duplicados nuevos.
- [ ] Probado en el navegador: escritorio y móvil, teclado y las rutas afectadas.
- [ ] Coherente con los mockups y con `DESIGN.md`.
- [ ] Cierre con lo verificado, lo pendiente, la línea `Riesgo:` y qué revisar (§A18.7).
- [ ] El diff solo contiene lo que pedía la tarea.

## A18. Flujo de trabajo (adaptado de ODD)

Adaptado de Organic Driven Development (repositorio gentle-shell de Gentleman Programming). Complementa A16: A16 dice qué no se hace; esta sección dice en qué orden se trabaja y cuánto proceso lleva cada tarea. Se aplica en cada petición sin que Osel lo pida.

1. **Autorizar.** Una pregunta, una revisión o una propuesta son **solo lectura**: nada cambia hasta que se pide un cambio y se acepta el plan (A16.8). Si la intención no está clara, se hace **una** pregunta y se espera.
2. **Explorar antes de proponer**, en proporción a la tarea: el código implicado, lo que ya existe (A16.4) y el mockup si el cambio es visual. Si entenderlo pide más de unas 3 búsquedas, la exploración se delega (subagente de solo lectura o Codex) y vuelve un resumen con `archivo:línea`.
3. **Resolver dudas.** Solo se pregunta lo que decide Osel (producto, diseño, alcance); el resto se resuelve leyendo el código. Se separan los hechos comprobados de las suposiciones. Si un cambio de alto riesgo se apoya en una premisa importante sin comprobar, se contrasta una vez (Codex en solo lectura) antes de construir sobre ella.
4. **Clasificar.** Una tarea es **pequeña** cuando se cumplen las tres: está entendida, no toca ningún punto de alto riesgo y se podría terminar solo con la petición y el `git diff`. Lleva un plan corto, se hace directamente y sin subagentes. Es **grande** solo cuando falla esa última prueba (varias sesiones, esperas externas, requisitos tan largos que se perderían al resumir la conversación). Entonces el seguimiento (petición literal, pasos con su criterio de aceptación, lo hecho y el siguiente paso) se guarda en la memoria de Claude del proyecto, nunca en un archivo del repositorio. El número de archivos o de líneas nunca decide el tamaño.
5. **Alto riesgo** es un error difícil de ver, difícil de deshacer o que llega más allá del cambio. En este proyecto:
   1. `api/contact.ts`, variables de entorno, secretos o Resend.
   2. Datos personales que se publican (A11).
   3. `vercel.json`, el build, el despliegue o las dependencias.
   4. Algo que ya usan varias páginas o secciones (primitivas de `components/ui/`, `data/` compartido, rutas).
   5. Un cambio cuyo fallo no detectaría ninguna comprobación (tsc, lint, build ni navegador).

   Un cambio de alto riesgo lleva, además de las comprobaciones normales, una verificación independiente (revisión de Codex en solo lectura) y va en su propio commit.
6. **Implementar tarea a tarea.** Test primero cuando haya un test que se pueda ejecutar y cubra el cambio: se ve fallar, se arregla y se ve pasar. Mientras se trabaja, comprobaciones rápidas de lo tocado; al final, las de A17 completas. Commits que se puedan revisar: unas 400 líneas como referencia, no como límite.
7. **Cerrar con pruebas.** El resumen final dice qué se ha verificado y cómo, qué comprobaciones fallan o quedan pendientes (con la salida, A16.11) y el siguiente paso; termina con la línea `Riesgo: ninguno` o `Riesgo: punto N (motivo)` y con 2–3 cosas concretas que Osel debe mirar (en el navegador o en líneas del diff). Nada se da por hecho sin haberlo visto funcionar.

**Delegar por un motivo, no por tamaño.** Solo se delega para una búsqueda amplia, para dos o más partes grandes e independientes que tocan archivos distintos, o para verificar algo de alto riesgo. Sin motivo, se trabaja directamente. El encargo lleva la petición de Osel literal, sin parafrasear, y lo que haga falta saber (A16.12). Si una revisión encuentra fallos: una ronda que los corrige todos y una recomprobación solo de esos puntos; si siguen, se informa como pendiente en vez de entrar en bucle.

**Proporcionalidad.** No se añaden comprobaciones, documentos ni pasos sin un motivo concreto (un criterio de aceptación o un riesgo con nombre).

**Incidentes.** Si algo sale mal fuera del cambio (carpeta o rama equivocada, un comando de git no previsto, un arreglo del entorno), se para, se explica y se diagnostica antes de seguir.

---

# PARTE B — ESTE PROYECTO: PORTFOLIO

## B1. Stack

| Pieza | Tecnología |
|---|---|
| Front | React 19 + TypeScript 6 + Vite 8, React Router 7 (`BrowserRouter`) |
| Compilación | `@vitejs/plugin-react` + React Compiler (`babel-plugin-react-compiler`) |
| Estilos | Tailwind CSS 4 (`@tailwindcss/vite`, `@import "tailwindcss"` en `index.css`) |
| Iconos | `lucide-react` (genéricos) y `react-icons` (marcas de tecnologías), mapeados en `utils/iconMaps.ts` |
| Calidad | `tsc` y oxlint (`.oxlintrc.json`: plugins react, typescript, oxc) |
| Tests | Ninguno automático; prueba manual (A12) |
| Skills de diseño | Impeccable (`/impeccable`, sin hook) y `/jury` para la crítica final |
| Despliegue | Vercel: web estática + función `api/contact.ts` que envía el formulario con Resend (`vercel.json` reescribe las rutas de la SPA) |

## B2. Carpetas (`src/`)

| Carpeta | Uso |
|---|---|
| `App.tsx` | Rutas: `/` Home, `/proyectos` Projects, `/aptitudes` Skills, `/sobre-mi` About |
| `components/layout/` | `Layout` (Navbar + `<Outlet/>` + Footer), `Navbar` (con menú móvil por debajo de `xl`), `NavActions`, `Footer` |
| `components/ui/` | `Button`, `Badge` (sin uso), `Card`, `CodeWindow`, `Eyebrow`, `Tag`, `ProjectCard`, `SkillCard`, `GridBackdrop` (plano técnico de fondo: `hero`, `page`, `quiet`), `GridZone` (envuelve una zona con ese fondo) |
| `sections/` | `Hero`, `Specialities`, `FeaturedProjects`, `ContactCTA`, `CtaBanner`, `ProjectsHeader`, `ProjectsGrid`, `SkillsHeader`, `SkillCategorySection`, `TransferableSkills`, `AboutHeader`, `AboutStory`, `AvailabilityCard`, `MilestoneTimeline`, `ContactInfo`, `ContactForm` |
| `pages/` | `Home`, `Projects`, `Skills`, `About` |
| `data/` | `projects`, `skills`, `specialties`, `stats`, `milestones`, `practices`, `transferableSkills`, `contact` (email, GitHub y CV), `navigation` |
| `hooks/` | `useProjectFilter`, `useCopyToClipboard`, `usePointerGlow` |
| `types/` | Una interfaz por entidad (`project.ts`, `skill.ts`, `milestone.ts`…) e `icon.ts` con las uniones de iconos |
| `utils/` | `iconMaps.ts` |
| `assets/` | `avatar.png` |
| `public/` | El CV en PDF que se descarga |
| `api/` (raíz) | `contact.ts`: función de Vercel del formulario. Secretos en variables de entorno de Vercel (ver `.env.example`), nunca `VITE_*` |

## B3. Particularidades del proyecto

- **Mockups:** `/Users/oselnicolas/Documents/Formación/Portfolio/imagenes/` (1. principal, 2. proyectos, 3. sobre mí, 4. habilidades). Se respeta su estética; el contenido es real.
- **Proyectos y repositorios:** Gestión de Proveedores tiene dos repos: `gestion-proveedores` (frontend Angular) y `Angular-NodeJS-Backend` (API). Los dos se enlazan.
- **Disponibilidad:** «abierto a oportunidades», sin «incorporación inmediata» (está de prácticas en Ddreamers desde octubre de 2026).
- **Idiomas de la web:** español e inglés con selector (pendiente de implementar). El español es el texto de origen.
- **Ubicación:** Sopela (Bizkaia).

## B4. Ejemplo de referencia

Para código nuevo, el patrón a seguir es la página de Proyectos: `pages/Projects.tsx` compone `ProjectsHeader` y `ProjectsGrid`, que leen de `data/projects.ts` y pintan con `ProjectCard`.

## B5. Deuda conocida (no copiar estos patrones)

Medido el 2026-12-01 en `feature/projects-page` (`b431df1`), actualizado tras el responsive:

- **Páginas sin hacer:** `Skills.tsx` y `About.tsx` solo tienen un `<h1>` (con la clase errónea `text-3x1`).
- **`strict` no está activado** en `tsconfig.app.json`. Activarlo hoy da 0 errores nuevos: pendiente de decidir (B8).
- **`avatar.png` de 1,9 MB.**
- **Sin página 404.**
- **README desactualizado:** su esquema de carpetas no coincide con el real (`Specialities` frente a `Specialties`, `timeline.ts` frente a `milestones.ts`, ficheros que no existen).

## B6. Receta para una tarea

1. Osel: `git switch main && git pull` y `git switch -c feature/<tema>`.
2. Mira el mockup de la página y lo que ya existe (componentes, tipos, datos).
3. Primero tipos y datos (`types/`, `data/`), después componentes de `ui/` si hacen falta, después secciones y por último la página.
4. Verifica (A17) y mira el resultado en el navegador.
5. Commits con Conventional Commits (A15); el push y el PR los hace Osel.

## B7. Cómo se hacen cumplir las reglas

- **`tsc`** (`noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `erasableSyntaxOnly`): cualquier import o parámetro sin usar es un error.
- **oxlint**: `react/rules-of-hooks` (error) y `react/only-export-components` (aviso). **No impone** tamaños, `no-console` ni capas: esas reglas se revisan a mano.
- **Líneas base** (no pueden subir):

| Comprobación | Línea base |
|---|---|
| `tsc` | 0 errores (2026-12-01) |
| oxlint | 0 errores · 0 avisos (2026-12-01) |
| `npm run build` | Correcto (2026-12-01) |

## B8. Registro de decisiones

| Fecha | Decisión | Motivo |
|---|---|---|
| 2026-09 | Contenido en `data/` tipado con `types/`, separado de los componentes | Añadir proyectos sin tocar componentes |
| 2026-12-01 | El CV de IA es la fuente del contenido; público: recruiters de full stack que valoran la IA | El portfolio se construye con IA y lo demuestra |
| 2026-12-01 | Web en español e inglés con selector | Hay CV en los dos idiomas |
| 2026-12-01 | Skills de diseño: Impeccable (sin hook) y `/jury` | Pulir el diseño de los mockups sin rehacerlo |
| 2026-12-01 | Despliegue en Vercel; el formulario envía con una función `api/contact.ts` y Resend; validación compartida en `utils/validateContactForm.ts` | Envío real sin un segundo servidor y sin exponer la clave |
| 2026-12-01 | El teléfono no se publica en la web | Privacidad; va en el CV descargable |
| 2026-12-01 | Excepción a §A15: ramas encadenadas `feature/responsive-design` → `feature/skills-page` → `feature/about-page` → `feature/contact-api`, que salen de `feature/projects-page` sin fusionar | Los cambios dependen unos de otros; se fusionan en ese orden |
| 2026-12-02 | Flujo de trabajo de §A18, adaptado de ODD (gentle-shell); el seguimiento de las tareas grandes va en la memoria de Claude, no en el repositorio | Proceso proporcional al riesgo y cierres con pruebas que Osel pueda revisar sin leer todo el código |
| — | Pendientes: librería de i18n, activar `strict`, dominio propio para Resend, regla de rate limit en el panel de Vercel | — |
