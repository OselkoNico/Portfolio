import { Mail, Copy, CopyCheck, CircleAlert } from "lucide-react";
import Eyebrow from "../components/ui/Eyebrow";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import { CONTACT_EMAIL } from "../data/contact";
import { HOME } from "../data/home";

const COPY_ICONS = {
    idle: Copy,
    copied: CopyCheck,
    error: CircleAlert
};

export default function ContactCTA() {
    const { status, copy } = useCopyToClipboard();
    const { eyebrow, title, description, emailLabel, copyLabels } = HOME.contact;
    const CopyIcon = COPY_ICONS[status];

    return(
        <section className="bg-night-deep py-10 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-8 p-6 md:px-8 max-w-screen-2xl mx-auto bg-slate-800/50 border border-slate-700 rounded-xl">
                <div className="flex flex-col gap-2">
                    <Eyebrow text={eyebrow} />
                    <h2 className="text-2xl font-bold leading-tight text-balance">{title}</h2>
                    <p className="text-sm text-slate-300/90 max-w-prose">{description}</p>
                </div>

                <div className="flex flex-wrap gap-3">
                    <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="px-6 py-3 rounded-lg font-semibold cursor-pointer transition-colors text-black bg-linear-to-r from-cyan-400 to-blue-500 shadow-[0_0_10px_rgba(34,211,238,0.5)] hover:brightness-110"
                    >
                        <span className="flex items-center justify-center gap-2">
                            <Mail size={20} aria-hidden="true" /> {emailLabel}
                        </span>
                    </a>

                    <button
                        type="button"
                        onClick={() => copy(CONTACT_EMAIL)}
                        className="text-sm text-slate-300 bg-slate-700 rounded-lg px-4 py-2 hover:bg-slate-600 transition-colors flex min-h-11 min-w-11 items-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                        <CopyIcon size={20} aria-hidden="true" />
                        <span aria-live="polite">{copyLabels[status]}</span>
                    </button>
                </div>
            </div>
        </section>
    );
}
