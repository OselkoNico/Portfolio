---
name: Portfolio de Osel F. Nicolás Benitez
description: Portfolio de desarrollador Full Stack junior, oscuro y técnico, con acento cian.
colors:
  cyan-signal: "#22d3ee"
  cyan-soft: "#67e8f9"
  violet-keyword: "#d8b4fe"
  night: "#0a1120"
  night-deep: "#070d18"
  slate-surface: "#0f172a"
  slate-raised: "#1e293b"
  slate-line: "#334155"
  text-strong: "#ffffff"
  text-body: "#cbd5e1"
  text-muted: "#94a3b8"
typography:
  display:
    fontFamily: "ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.25
  headline:
    fontFamily: "ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
  card-title:
    fontFamily: "ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.55
  body:
    fontFamily: "ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: "ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: "0.025em"
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  tag: "4px"
  control: "8px"
  panel: "12px"
  pill: "9999px"
spacing:
  gutter-mobile: "16px"
  gutter-tablet: "24px"
  gutter-desktop: "32px"
  card: "24px"
  grid-gap: "24px"
  section: "64px"
components:
  button-primary:
    textColor: "#000000"
    backgroundColor: "{colors.cyan-signal}"
    rounded: "{rounded.control}"
    padding: "12px 24px"
  button-secondary:
    textColor: "{colors.text-strong}"
    backgroundColor: "{colors.slate-raised}"
    rounded: "{rounded.control}"
    padding: "12px 24px"
  button-secondary-hover:
    backgroundColor: "{colors.slate-line}"
  button-quiet:
    textColor: "{colors.text-body}"
    backgroundColor: "{colors.slate-line}"
    rounded: "{rounded.control}"
    padding: "8px 16px"
  card:
    backgroundColor: "{colors.slate-surface}"
    rounded: "{rounded.panel}"
    padding: "{spacing.card}"
  tag:
    textColor: "{colors.cyan-soft}"
    backgroundColor: "{colors.slate-raised}"
    rounded: "{rounded.tag}"
    padding: "4px 8px"
  status-pill:
    textColor: "{colors.cyan-signal}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  nav-link-active:
    textColor: "#020617"
    backgroundColor: "{colors.cyan-signal}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  nav-link:
    textColor: "{colors.text-muted}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
---

# Design System: Portfolio de Osel F. Nicolás Benitez

## Overview

**Creative North Star: "La consola del oficio"**

Un IDE de noche en el que alguien que viene del oficio enseña su trabajo. El fondo es azul noche casi negro, las superficies son planas y están separadas por bordes finos de pizarra, y una sola luz, el cian, marca lo que importa: la acción principal, el estado «disponible» y los valores dentro del código. La ventana de código del Hero (`developer.config.ts`) es la pieza que resume el tono: técnico, preciso y legible, sin efectos que no informen de nada.

La densidad es media: bloques generosos para que un recruiter escanee rápido y tarjetas con contenido real para que un desarrollador lea a fondo. La estética la fijan los mockups de `../../imagenes/` (1. principal, 2. proyectos, 3. sobre mí, 4. habilidades), que son vinculantes; sus textos y cifras son de relleno y no se copian.

Sistema construido con Tailwind CSS 4 y su paleta `slate` / `cyan`. Los dos únicos colores propios (`night` y `night-deep`) están declarados en `@theme` dentro de `src/index.css` y se usan como `bg-night` y `bg-night-deep`.

**Key Characteristics:**
- Tema oscuro único (`color-scheme: dark`), sin modo claro.
- Un acento cian, con un degradado discreto en la acción principal.
- Superficies planas con bordes `slate-700` / `slate-800` y un halo tenue en piezas destacadas.
- Rótulo pequeño en cian con punto encima de cada título de sección, como en los mockups.
- Todo en `rem`: la base sube a 112,5 % desde 1920 px y a 125 % desde 2560 px.

## Colors

Azul noche y pizarra de base, con una única señal cian que se gasta con cuidado.

### Primary
- **Cian señal** (cyan-400): el acento del sistema. Rótulos de sección, iconos de las tarjetas, subtítulo del Hero, enlace activo de la navegación, foco del teclado y comienzo del degradado del botón principal.
- **Cian suave** (cyan-300): texto de las etiquetas de tecnología, valores dentro de la ventana de código y cifras destacadas.

### Secondary
- **Cian de acción** (cyan-500): final del degradado del botón principal.

### Tertiary
- **Violeta palabra clave** (purple-300): exclusivo de la sintaxis dentro de `CodeWindow` (por ejemplo, `const`). No se usa fuera del código.

### Neutral
- **Noche** (`night`): fondo de la página (`Layout`).
- **Noche profunda** (`night-deep`): navegación, pie, secciones alternas (Especialidades, Contacto) y fondo de la ventana de código. La alternancia `night` / `night-deep` es lo que separa las secciones.
- **Pizarra superficie** (slate-900): fondo de las tarjetas (`Card`).
- **Pizarra elevada** (slate-800): botones secundarios, etiquetas, enlace activo hover y paneles translúcidos (`slate-800/50`).
- **Pizarra línea / control** (slate-700): bordes de paneles y fondo de los botones discretos.
- **Texto fuerte** (white): títulos.
- **Texto de cuerpo** (slate-300, normalmente al 90 %): párrafos.
- **Texto apagado** (slate-400): etiquetas de cifras, enlaces inactivos y metadatos.

### Named Rules
**La regla de la única luz.** El cian es la única señal de color de la interfaz. Si una pantalla tiene cian en más sitios que la acción principal, el estado y los datos técnicos, sobra alguno.

**La regla del cian único.** El cian de rótulos y acentos es `cyan-400`; el de etiquetas y valores de código es `cyan-300`. No se usan hex sueltos (antes había `#55E1FF`: ya está retirado).

## Typography

**Display Font:** pila del sistema (`ui-sans-serif, system-ui`), la `font-sans` de Tailwind.
**Body Font:** la misma.
**Label/Mono Font:** `ui-monospace` (`font-mono`), solo dentro de `CodeWindow`.

**Character:** una sans neutra y grotesca, pesada en los títulos (700) y tranquila en el cuerpo. El monoespaciado se reserva al código de verdad.

> Pendiente de decidir: los mockups usan una grotesca tipo Inter. Hoy se sirve la del sistema. Autoalojar una fuente es una decisión de diseño y de peso del bundle (ver §B8 de `AGENTS.md`).

### Hierarchy
- **Display** (700, `text-4xl` → `sm:text-5xl` → `xl:text-6xl`, 1.25): el nombre en el Hero; único `h1` de Inicio.
- **Headline** (700, `text-3xl` → `sm:text-4xl`, 1.25): `h1` de las páginas interiores (Proyectos, Aptitudes, Sobre mí).
- **Title** (700, `text-2xl`, 1.25): `h2` de cada sección.
- **Card title** (700, `text-lg`): `h3` dentro de las tarjetas.
- **Body** (400, `text-base`): introducciones, con `max-w-prose` (65ch).
- **Body small** (400, `text-sm`): descripciones de tarjetas y banners.
- **Label** (500, `text-xs`, `tracking-wide`, MAYÚSCULAS): rótulos de sección, etiquetas de cifras, chips de categoría.

### Named Rules
**La regla del título equilibrado.** Los títulos de varias líneas llevan `text-balance`.

## Layout

- **Contenedor:** `max-w-screen-2xl mx-auto` (96rem) en todas las secciones.
- **Márgenes laterales:** `px-4` en móvil, `sm:px-6` en tableta, `lg:px-8` en escritorio. Toda sección nueva usa exactamente esa terna.
- **Ritmo vertical:** las secciones abren con `pt-16`; entre la cabecera de sección y su rejilla, `pb-8 md:pb-10`; rejillas con `gap-6`.
- **Rejillas:** una columna en móvil; `md:grid-cols-2`; Especialidades llega a `lg:grid-cols-3`. En Proyectos, el primer proyecto ocupa las dos columnas (`md:col-span-2`).
- **Filas que se apilan:** Hero (`lg:flex-row`), cabeceras de sección (`sm:` o `md:flex-row`), banners (`md:` o `lg:flex-row`), pie (`md:flex-row`).
- **Navegación:** desde `lg` (1024 px), enlaces y acciones en línea. En anchos menores, el botón de menú despliega los enlaces y las acciones.
- **Pantallas grandes:** la base del `html` sube a 112,5 % (≥1920 px) y a 125 % (≥2560 px). Como todo está en `rem`, la web crece entera sin tocar componentes.

## Elevation & Depth

Plano con bordes. Las superficies se separan por tono (`night` → `night-deep` → `slate-900` → `slate-800`) y por bordes `slate-700` / `slate-800`, no por sombras.

### Shadow Vocabulary
- **Halo de pieza** (`shadow-feature`): resplandor de 24 px con cian al 8 % para destacar una pieza por página.

### Named Rules
**La regla del brillo escaso.** Los controles son planos. El halo queda reservado a piezas destacadas como la tarjeta de código del Hero.

## Shapes

Esquinas suaves y en tres escalones, más la píldora:
- **Etiqueta** (4px, `rounded`): chips de tecnología y de categoría de proyecto.
- **Control** (8px, `rounded-lg`): todos los botones y enlaces con forma de botón, la ventana de código y los iconos cuadrados de las tarjetas.
- **Panel** (12px, `rounded-xl`): tarjetas, banners y el grupo de filtros.
- **Píldora** (`rounded-full`): ubicación y disponibilidad del Hero, grupo y enlaces de la navegación, acciones de icono.

## Components

### Buttons
Los controles tienen contraste y objetivos táctiles de al menos 44 × 44 px en móvil.
- **Shape:** control (8px).
- **Primary** (`Button variant="primary"`, y los enlaces equivalentes): `primary-action` aplica texto negro y un degradado `cyan-400 → cyan-500`. Almohadillado habitual `px-6 py-3` y texto en `font-semibold`. En hover, el brillo sube un 5 %.
- **Secondary** (`variant="secondary"`, «Ver CV»): texto blanco sobre `slate-800` con borde `slate-600`. Hover: `slate-700`.
- **Quiet** (enlaces de banner, «Copiar email»): `text-sm`, `slate-300` sobre `slate-700`, `px-4 py-2`. Hover: `slate-600`.
- **Icon action** (CV, GitHub, compartir, pie): píldora sin fondo, `slate-400`; hover blanco sobre `slate-800`. Siempre con `aria-label` si solo hay icono.
- **Focus:** contorno global de 2px `cyan-400` con 2px de separación (`:focus-visible` en `index.css`).

### Chips
- **Tag** (`components/ui/Tag.tsx`): `text-xs`, `cyan-300` sobre `slate-800`, 4px, `px-2 py-1`. Única forma de pintar una tecnología.
- **Filtro** (Proyectos): `text-sm`, 8px; activo `slate-700` con texto blanco; inactivo `slate-400` con hover `slate-800`. Botones con `aria-pressed`.
- **Status pill:** `cyan-400` sobre `cyan-400/10` con borde `cyan-400/30` y punto cian.

### Cards / Containers
- **Corner Style:** panel (12px).
- **Background:** `slate-900`; los banners usan `slate-800/50`.
- **Shadow Strategy:** halo tenue reservado a piezas destacadas.
- **Border:** `slate-800` en tarjetas, `slate-700` en banners.
- **Internal Padding:** 24px (`p-6`); banners `p-6 md:px-8`.

### Tubería (signature)
El motivo de fontanería sustituye a las tarjetas en Sobre mí, Aptitudes y Proyectos. Línea doble de 8px en `pipe` (cian al 48 % sobre `night`), declarada en `src/index.css`.
- **Separador** (`components/ui/PipeDivider.tsx`): dos codos, válvula y bridas; se alterna con `isFlipped`.
- **Colector:** cronología (vertical en móvil, horizontal desde `lg`), pruebas de Aptitudes y lista de Proyectos.
- **Válvula** (`components/ui/Valve.tsx`): rellena solo para lo que está en marcha (puesto actual, disponibilidad).
- En esas tres páginas el contenido va sobre el fondo, sin tarjetas, y los separadores ocupan todo el ancho de la página, fuera del contenedor con márgenes.
- `section-title` (sin línea al lado) lo usan solo los `h2` de Trayectoria, los tres de Aptitudes y el de «Más proyectos» / «Resultados». Los demás `h2` (historia, disponibilidad, Contacto y proyecto destacado) llevan sus propias clases.

### Navigation
- Barra `night-deep` con icono y nombre. El nombre se trunca si falta espacio.
- Desde `lg`, los enlaces se agrupan en una píldora `slate-800/50` con borde. El enlace activo usa `cyan-400` con texto `slate-950` y los demás, texto `slate-300`.
- En anchos menores, el botón de menú (`aria-expanded`, `aria-controls`) despliega los enlaces con radio de 8 px y las acciones.

### Code Window (signature)
`components/ui/CodeWindow.tsx`. Barra con los tres puntos (rojo, amarillo, verde) y el nombre del fichero a la derecha; cuerpo `font-mono`, `text-xs` en móvil y `sm:text-sm`, con corte de línea para no desbordar. Colores de sintaxis: valores `cyan-300`, palabras clave `purple-300`, resto blanco.

### Section Eyebrow (signature)
`components/ui/Eyebrow.tsx`. Punto cian de 8px + texto `text-xs` en mayúsculas, `cyan-400`, `tracking-wide`. Va encima del `h2` de cada sección, como en los mockups.

## Do's and Don'ts

### Do:
- **Do** usar `bg-night` / `bg-night-deep` y la paleta `slate` / `cyan` de Tailwind; nada de hex sueltos en `className`.
- **Do** usar la terna de márgenes `px-4 sm:px-6 lg:px-8` y el contenedor `max-w-screen-2xl mx-auto` en cada sección.
- **Do** pintar las tecnologías con `Tag` y los rótulos de sección con `Eyebrow`.
- **Do** dar 8px a los controles y 12px a los paneles.
- **Do** probar cada pantalla a 375 px, 1440 px y en un monitor grande, sin scroll horizontal.
- **Do** poner `aria-hidden="true"` a los iconos decorativos y `aria-label` a los botones que solo tienen icono.

### Don't:
- **Don't** usar texto con degradado (el subtítulo del Hero es cian liso, como en el mockup).
- **Don't** usar emojis como iconos; los iconos salen de `lucide-react` o `react-icons`.
- **Don't** añadir un segundo color de acento ni usar el violeta fuera del código.
- **Don't** añadir sombras a tarjetas o banners para darles importancia.
- **Don't** copiar cifras, métricas o textos de relleno de los mockups (cobertura, latencias, «0 días»…).
