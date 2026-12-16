import { Link } from "react-router-dom";
import { PAGE_PATHS } from "../data/routes";
import { useLanguage } from "../hooks/useLanguage";
import { NOT_FOUND } from "../data/notFound";

export default function NotFoundMessage() {
    const language = useLanguage();
    const copy = NOT_FOUND[language];

    return (
        <section className="inner-page-width inner-page-intro space-y-5">
            <h1 className="inner-page-title">{copy.title}</h1>
            <p className="copy-text">{copy.description}</p>
            <div className="flex flex-wrap gap-3">
                <Link to={PAGE_PATHS[language].home} className="compact-action primary-action">{copy.homeLabel}</Link>
                <Link to={PAGE_PATHS[language].projects} className="compact-action secondary-action">{copy.projectsLabel}</Link>
            </div>
        </section>
    );
}
