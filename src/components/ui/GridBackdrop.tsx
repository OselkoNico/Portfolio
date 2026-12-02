import "./GridBackdrop.css";

/**
 * Fondo decorativo de plano técnico: cuadrícula, halo cian, un barrido al cargar
 * y una zona iluminada que sigue al puntero (lee --glow-x/--glow-y y data-glow del padre).
 * El padre debe ser `relative isolate`; el fondo no recibe eventos ni lo leen los lectores de pantalla.
 */
export default function GridBackdrop() {
    return (
        <div className="grid-backdrop" aria-hidden="true">
            <div className="grid-backdrop__lines" />
            <div className="grid-backdrop__halo" />
            <div className="grid-backdrop__focus" />
            <div className="grid-backdrop__sweep" />
        </div>
    );
}
