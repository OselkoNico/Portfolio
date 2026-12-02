import { FileDown, Share2, CopyCheck, CircleAlert } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";
import { CV_PATH, GITHUB_URL } from "../../data/contact";

const actionClass = "flex min-h-11 min-w-11 items-center justify-center gap-2 px-3 py-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors";

const shareLabels = {
    idle: { icon: Share2, label: "Copiar enlace de la web" },
    copied: { icon: CopyCheck, label: "Enlace copiado" },
    error: { icon: CircleAlert, label: "No se pudo copiar el enlace" }
};

export default function NavActions() {
    const { status, copy } = useCopyToClipboard();
    const { icon: ShareIcon, label: shareLabel } = shareLabels[status];

    return(
        <div className="flex items-center gap-2">
            <a href={CV_PATH} className={actionClass} download>
                <FileDown size={20} aria-hidden="true" /> CV
            </a>

            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={actionClass} aria-label="GitHub">
                <SiGithub size={20} aria-hidden="true" />
            </a>

            <button
                type="button"
                onClick={() => copy(window.location.origin)}
                className={`${actionClass} cursor-pointer`}
                aria-label={shareLabel}
                title={shareLabel}
            >
                <ShareIcon size={20} aria-hidden="true" />
            </button>
            <span className="sr-only" aria-live="polite">{status === "idle" ? "" : shareLabel}</span>
        </div>
    );
}
