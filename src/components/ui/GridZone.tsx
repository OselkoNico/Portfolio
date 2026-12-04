import type { ReactNode } from "react";
import { usePointerGlow } from "../../hooks/usePointerGlow";
import GridBackdrop, { type GridBackdropVariant } from "./GridBackdrop";

interface GridZoneProps {
    variant: GridBackdropVariant;
    children: ReactNode;
}

/** Envuelve una zona de la página con el plano técnico detrás; el foco del puntero solo se activa si la variante lo pinta. */
export default function GridZone({ variant, children }: GridZoneProps) {
    const zoneRef = usePointerGlow<HTMLDivElement>(variant === "hero" || variant === "page");

    return (
        <div ref={zoneRef} className="relative isolate">
            <GridBackdrop variant={variant} />
            {children}
        </div>
    );
}
