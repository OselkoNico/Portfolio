import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ABOUT_PAGE } from "../data/aboutPage";
import { HOME } from "../data/home";
import { NAVIGATION } from "../data/navigation";
import { PAGE_PATHS } from "../data/routes";
import { useLanguage } from "../hooks/useLanguage";

export default function CtaBanner() {
    const language = useLanguage();
    const { title, description } = ABOUT_PAGE[language].header;
    const about = HOME[language].about;

    return (
        <section className="inner-page-width split-section">
            <h2 className="section-title">{NAVIGATION[language].pages.about}</h2>
            <div className="space-y-4">
                <p className="font-display text-[clamp(1.7rem,3.8vw,3rem)] leading-tight font-medium tracking-tight">
                    {title} <span className="text-cyan-400">{description}</span>
                </p>
                <p className="copy-text">{about.description}</p>
                <Link to={PAGE_PATHS[language].about} className="text-action">
                    {about.linkLabel} <ArrowRight size={17} aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}
