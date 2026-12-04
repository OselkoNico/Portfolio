import "./GridBackdrop.css";

/**
 * Intensidad del plano técnico:
 * - hero: cuadrícula, halo, barrido al cargar y foco que sigue al puntero (punto fuerte del sitio).
 * - page: cabecera de página; cuadrícula que se apaga hacia abajo, halo y foco del puntero, sin barrido.
 * - intro: cuadrícula fija que se desvanece dentro de una cabecera breve.
 * - quiet: solo cuadrícula tenue y fija, para zonas de contenido.
 */
export type GridBackdropVariant = "hero" | "page" | "intro" | "quiet";

interface GridBackdropProps {
    variant?: GridBackdropVariant;
}

/**
 * Fondo decorativo de plano técnico. El foco lee --glow-x/--glow-y y data-glow del padre (ver usePointerGlow).
 * El padre debe ser `relative isolate`; el fondo no recibe eventos ni lo leen los lectores de pantalla.
 */
export default function GridBackdrop({ variant = "hero" }: GridBackdropProps) {
    const hasHalo = variant === "hero" || variant === "page";

    return (
        <div className="grid-backdrop" data-variant={variant} aria-hidden="true">
            <div className="grid-backdrop__lines" />
            {hasHalo && <div className="grid-backdrop__halo" />}
            {hasHalo && <div className="grid-backdrop__focus" />}
            {variant === "hero" && <div className="grid-backdrop__sweep" />}
        </div>
    );
}
