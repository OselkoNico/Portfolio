import { MapPin, ArrowUp, Copyright, Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { CONTACT_EMAIL, GITHUB_URL, LOCATION, SITE_NAME } from "../../data/contact";
import { NAVIGATION } from "../../data/navigation";
import { SITE_ROLE } from "../../data/metadata";
import { useLanguage } from "../../hooks/useLanguage";

const footerLinkClass = "flex min-h-11 min-w-11 items-center gap-2 px-3 py-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors";

export default function Footer() {
    const language = useLanguage();
    const copy = NAVIGATION[language];

    function scrollToTop() {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    }

    return(
        <footer className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 px-4 sm:px-6 lg:px-8 py-6 bg-night-deep text-sm text-slate-300">
            <div className="flex flex-col gap-1">
                <p className="flex items-center gap-2">
                    <MapPin size={14} className="shrink-0 text-cyan-300" aria-hidden="true" />
                    {LOCATION} • {SITE_ROLE[language]}
                </p>
                <p className="flex items-center gap-2">
                    <Copyright size={14} className="shrink-0" aria-hidden="true" />
                    2026 {SITE_NAME}. {copy.builtWith}
                </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 -ml-3 md:ml-0">
                <a href={`mailto:${CONTACT_EMAIL}`} className={footerLinkClass}>
                    <Mail size={20} aria-hidden="true" /> Email
                </a>

                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={footerLinkClass}>
                    <SiGithub size={20} aria-hidden="true" /> GitHub
                </a>

                <button type="button" onClick={scrollToTop} className={`${footerLinkClass} cursor-pointer`}>
                    <ArrowUp size={20} aria-hidden="true" /> {copy.backToTop}
                </button>
            </div>
        </footer>
    )
}
