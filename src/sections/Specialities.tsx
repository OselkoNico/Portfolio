import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { specialties } from "../data/specialties";
import { useLanguage } from "../hooks/useLanguage";
import { SKILLS_PAGE } from "../data/skillsPage";
import { PAGE_PATHS } from "../data/routes";

export default function Specialities() {
    const language = useLanguage();
    const copy = SKILLS_PAGE[language].summary;

    return (
        <section className="bg-night-deep">
            <div className="inner-page-width split-section">
                <div className="space-y-3">
                    <h2 className="section-title">{copy.title}</h2>
                    <Link to={PAGE_PATHS[language].skills} className="text-action">
                        {copy.linkLabel} <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                </div>
                <dl className="grid grid-cols-2 gap-5">
                    {specialties[language].map(({ title, tech }) => (
                        <div key={title}>
                            <dt className="mb-1 font-medium">{title}</dt>
                            <dd className="text-sm leading-relaxed text-slate-300">{tech.join(" · ")}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
