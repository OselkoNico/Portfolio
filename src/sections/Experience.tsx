import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { HERO } from "../data/hero";
import { milestones } from "../data/milestones";
import { PAGE_PATHS } from "../data/routes";
import { useLanguage } from "../hooks/useLanguage";

export default function Experience() {
    const language = useLanguage();
    const current = milestones[language].find(item => item.isCurrent);
    if (!current) return null;

    return (
        <section className="bg-night-deep">
            <div className="inner-page-width split-section">
                <div>
                    <h2 className="section-title mb-3">{current.subTitle}</h2>
                    <p className="text-sm text-slate-300">{current.period}</p>
                </div>
                <div className="space-y-3">
                    <h3 className="section-subtitle">{current.title}</h3>
                    <p className="copy-text">{current.description}</p>
                    <Link to={PAGE_PATHS[language].about} className="text-action">
                        {HERO[language].background} <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
