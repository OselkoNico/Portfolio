import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PAGE_PATHS } from "../data/routes";
import { useLanguage } from "../hooks/useLanguage";
import { CHALK_PROJECT, projects } from "../data/projects";
import { HOME } from "../data/home";
import ProjectListing from "./ProjectListing";

const HOME_PROJECT_LIMIT = 3;

export default function FeaturedProjects() {
    const language = useLanguage();
    const { title, linkLabel } = HOME[language].featuredProjects;
    const featured = projects[language]
        .filter(project => project.id !== CHALK_PROJECT[language].id)
        .slice(0, HOME_PROJECT_LIMIT);

    return (
        <section className="inner-page-width inner-page-intro">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="section-title">{title}</h2>
                <Link to={PAGE_PATHS[language].projects} className="text-action">
                    {linkLabel} <ArrowRight size={17} aria-hidden="true" />
                </Link>
            </div>
            <ProjectListing projects={featured} />
        </section>
    );
}
