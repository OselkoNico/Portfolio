import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ABOUT_PAGE } from "../data/aboutPage";
import { PAGE_PATHS } from "../data/routes";
import { useLanguage } from "../hooks/useLanguage";

export default function AboutStory() {
    const language = useLanguage();
    const { title, paragraphs, linkLabel } = ABOUT_PAGE[language].story;

    return (
        <section className="bg-night-deep">
            <div className="inner-page-width split-section">
                <h2 className="section-title">{title}</h2>
                <div className="space-y-4">
                    {paragraphs.map(text => <p key={text} className="copy-text">{text}</p>)}
                    <Link to={PAGE_PATHS[language].chalkTeacher} className="text-action">
                        {linkLabel} <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
