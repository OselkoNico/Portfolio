import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PAGE_PATHS } from "../data/routes";
import { useLanguage } from "../hooks/useLanguage";
import { SKILLS_PAGE } from "../data/skillsPage";
import { JAVA_PLAN } from "../data/projects";

export default function TransferableSkills() {
    const language = useLanguage();
    const copy = SKILLS_PAGE[language];
    const plan = JAVA_PLAN[language];
    const [repository] = plan.links;

    return (
        <section className="bg-night-deep">
            <div className="inner-page-width inner-page-intro space-y-4">
                <h2 className="section-title">{copy.learningTitle}</h2>
                <p className="copy-text">{plan.listing.description}</p>
                <div className="flex flex-wrap gap-x-6">
                    <a href={repository.url} target="_blank" rel="noopener noreferrer" className="text-action">
                        {repository.listingLabel} <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                    <Link to={PAGE_PATHS[language].projects} className="text-action">
                        {copy.projectsLabel} <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
