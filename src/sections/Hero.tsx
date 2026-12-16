import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GITHUB_URL, LINKEDIN_URL, SITE_MOBILE_NAME, SITE_NAME } from "../data/contact";
import { HERO } from "../data/hero";
import { PAGE_PATHS } from "../data/routes";
import { useLanguage } from "../hooks/useLanguage";

const PROFILES = [
    { label: "GitHub", url: GITHUB_URL },
    { label: "LinkedIn", url: LINKEDIN_URL }
];
const PORTRAIT = "/avatar-social.jpg";

function Portrait() {
    return (
        <div className="relative col-start-2 row-start-2 w-full self-center justify-self-center sm:row-span-3 sm:row-start-1 sm:w-[94%]">
            <img className="w-full rounded-full" src={PORTRAIT} alt={SITE_NAME} width="600" height="600" fetchPriority="high" />
        </div>
    );
}

function HeroActions() {
    const language = useLanguage();
    const copy = HERO[language];
    const paths = PAGE_PATHS[language];

    return (
        <div className="space-y-3 text-sm font-medium">
            <div className="flex flex-wrap items-center gap-x-6">
                <Link to={paths.projects} className="compact-action primary-action gap-2">
                    {copy.projectsLabel} <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link to={paths.contact} className="text-action text-white">{copy.contactLabel}</Link>
            </div>
            <div className="flex gap-5 text-slate-300">
                {PROFILES.map(({ label, url }) => (
                    <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-cyan-400">
                        {label} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                ))}
            </div>
        </div>
    );
}

export default function Hero() {
    const copy = HERO[useLanguage()];

    return (
        <section className="profile-hero">
            <div className="inner-page-width relative grid grid-cols-[59%_35%] items-center justify-between gap-y-5 py-10 sm:grid-cols-[55%_38%] sm:py-[min(7vw,7rem)]">
                <p className="col-span-full flex items-center gap-2 self-end text-xs text-slate-300 sm:col-span-1 sm:text-sm">
                    <span className="size-2 shrink-0 rounded-full bg-cyan-400 ring-4 ring-cyan-400/10" />{copy.locationAndAvailability}
                </p>
                <div>
                    <h1 className="inner-page-title max-sm:max-w-[7ch] max-sm:text-[clamp(2.4rem,10.8vw,4rem)]">{SITE_MOBILE_NAME}</h1>
                    <p className="font-display mt-2 text-[clamp(1.0625rem,3vw,2.5rem)] leading-tight font-medium tracking-tight text-cyan-400 max-sm:max-w-[18ch]">{copy.subtitle}</p>
                </div>
                <Portrait />
                <div className="col-span-full self-start space-y-6 sm:col-span-1">
                    <p className="copy-text max-w-[45ch]">{copy.description}</p>
                    <HeroActions />
                </div>
            </div>
        </section>
    );
}
