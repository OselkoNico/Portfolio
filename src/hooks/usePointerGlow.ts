import { useEffect, useRef } from "react";

// Solo con ratón o trackpad: en táctil no hay cursor que seguir y el foco quedaría fijo donde se tocó
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

/**
 * Publica la posición del puntero dentro del elemento como variables CSS
 * (--glow-x, --glow-y) y marca con data-glow si el puntero está encima.
 * Se agrupa en un requestAnimationFrame para no escribir estilos más de una vez por fotograma.
 */
export function usePointerGlow<T extends HTMLElement>(isEnabled = true) {
    const ref = useRef<T>(null);

    useEffect(() => {
        const element = ref.current;
        if (!isEnabled || !element || !window.matchMedia(FINE_POINTER_QUERY).matches) return;

        let frame = 0;
        let lastEvent: PointerEvent | null = null;

        const paint = () => {
            frame = 0;
            if (!lastEvent) return;
            const rect = element.getBoundingClientRect();
            element.style.setProperty("--glow-x", `${lastEvent.clientX - rect.left}px`);
            element.style.setProperty("--glow-y", `${lastEvent.clientY - rect.top}px`);
        };

        const handleMove = (event: PointerEvent) => {
            lastEvent = event;
            element.dataset.glow = "on";
            if (!frame) frame = requestAnimationFrame(paint);
        };

        const handleLeave = () => {
            delete element.dataset.glow;
        };

        element.addEventListener("pointermove", handleMove);
        element.addEventListener("pointerleave", handleLeave);
        return () => {
            cancelAnimationFrame(frame);
            element.removeEventListener("pointermove", handleMove);
            element.removeEventListener("pointerleave", handleLeave);
        };
    }, [isEnabled]);

    return ref;
}
