interface ValveProps {
    /** Rellena: marca lo que está en marcha (puesto actual, disponibilidad). */
    isFilled?: boolean;
    className?: string;
}

/** Símbolo de válvula de plano de fontanería. Es decorativo: lo que indica también está escrito al lado. */
export default function Valve({ isFilled = false, className = "" }: ValveProps) {
    return (
        <svg viewBox="0 0 44 28" aria-hidden="true" className={`stroke-cyan-400 stroke-2 ${className}`}>
            <path d="M4 6 22 16 4 26ZM40 6 22 16 40 26Z" className={isFilled ? "fill-cyan-400" : "fill-night"} />
            <path d="M22 16V4M14 4h16" fill="none" />
        </svg>
    );
}
