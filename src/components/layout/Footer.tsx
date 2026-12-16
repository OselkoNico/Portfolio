import { ArrowUp, ArrowUpRight } from "lucide-react";
import { GITHUB_URL, LINKEDIN_URL, LOCATION, SITE_MOBILE_NAME } from "../../data/contact";
import { NAVIGATION } from "../../data/navigation";
import { useLanguage } from "../../hooks/useLanguage";

const YEAR = 2026;
const PROFILES = [
    { label: "GitHub", url: GITHUB_URL },
    { label: "LinkedIn", url: LINKEDIN_URL }
];

export default function Footer() {
    const copy = NAVIGATION[useLanguage()];

    function handleBackToTop() {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        document.querySelector<HTMLElement>("main")?.focus({ preventScroll: true });
    }

    return (
        <footer className="inner-page-width flex flex-wrap items-center justify-between gap-x-5 gap-y-2 py-6 text-sm text-slate-300">
            <p>© {YEAR} {SITE_MOBILE_NAME} · {LOCATION}</p>
            <div className="flex flex-wrap gap-x-5">
                {PROFILES.map(({ label, url }) => (
                    <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 hover:text-cyan-400">
                        {label} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                ))}
                <button type="button" onClick={handleBackToTop} className="text-action">
                    {copy.backToTop}<ArrowUp size={16} aria-hidden="true" />
                </button>
            </div>
        </footer>
    );
}
