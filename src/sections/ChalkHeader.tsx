import { ArrowUpRight } from "lucide-react";
import owl from "../assets/projects/buho.webp";
import { CHALK_TEACHER } from "../data/chalkTeacher";
import { CHALK_PROJECT } from "../data/projects";
import { useLanguage } from "../hooks/useLanguage";

export default function ChalkHeader() {
    const language = useLanguage();
    const copy = CHALK_TEACHER[language];
    const project = CHALK_PROJECT[language];
    const [repository] = project.links;

    return (
        <>
            <header className="bg-night-deep">
                <div className="inner-page-width inner-page-intro grid items-center sm:grid-cols-[58%_36%] sm:gap-x-[6%]">
                    <div className="space-y-4">
                        <h1 className="inner-page-title">{project.title}</h1>
                        <p className="text-sm text-cyan-400">{copy.status}</p>
                        <p className="copy-text">{project.listing.description}</p>
                        <a className="compact-action primary-action gap-2" href={repository.url} target="_blank" rel="noopener noreferrer">
                            {repository.label} <ArrowUpRight size={17} aria-hidden="true" />
                        </a>
                    </div>
                    <img className="hidden w-4/5 max-w-72 justify-self-center sm:block" src={owl} alt="" width="256" height="256" />
                </div>
            </header>
            <section className="inner-page-width split-section">
                <h2 className="section-title">{copy.origin}</h2>
                <div>
                    <p className="copy-text">{copy.story}</p>
                    <p className="mt-4 text-sm text-slate-300">{copy.stack}</p>
                </div>
            </section>
        </>
    );
}
