import { useEffect, useState } from "react";

type CopyStatus = "idle" | "copied" | "error";

const RESET_DELAY_MS = 2000;

export function useCopyToClipboard() {
    const [status, setStatus] = useState<CopyStatus>("idle");

    // El aviso vuelve a su estado inicial pasado un momento; el temporizador se limpia si cambia antes
    useEffect(() => {
        if (status === "idle") return;
        const timeoutId = setTimeout(() => setStatus("idle"), RESET_DELAY_MS);
        return () => clearTimeout(timeoutId);
    }, [status]);

    async function copy(text: string) {
        try {
            await navigator.clipboard.writeText(text);
            setStatus("copied");
        } catch {
            // Cualquier fallo (sin permiso, sin contexto seguro) se trata igual: se avisa en vez de fallar en silencio
            setStatus("error");
        }
    }

    return { status, copy };
}
