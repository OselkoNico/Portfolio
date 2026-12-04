import { Link } from "react-router-dom";
import { PAGE_PATHS } from "../data/routes";
import { useLanguage } from "../hooks/useLanguage";
import { ArrowRight } from "lucide-react";
import { projects } from "../data/projects";
import CtaBanner from "./CtaBanner";
import Eyebrow from "../components/ui/Eyebrow";
import { GITHUB_URL } from "../data/contact";
import { HOME } from "../data/home";
import ProjectCard from "../components/ui/ProjectCard";

export default function FeaturedProjects() {
    const language = useLanguage();
    const copy = HOME[language];

    const { eyebrow, title, linkLabel, banner } = copy.featuredProjects;
    const featuredIds = ["gestion-proveedores", "gestion-suministros-api"];

    const featured = projects[language].filter((p) => featuredIds.includes(p.id));

    return(
        <section className="pb-10">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8 pt-16 pb-8 md:pb-10 max-w-screen-2xl mx-auto">
                <div className="flex flex-col gap-2">
                    <Eyebrow text={eyebrow} />
                    <h2 className="text-2xl font-bold leading-tight text-balance">{title}</h2>
                </div>

                <Link to={PAGE_PATHS[language].projects} className="flex min-h-11 min-w-11 w-fit items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
                    {linkLabel} <ArrowRight size={16} aria-hidden="true" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 sm:px-6 lg:px-8 pb-10 max-w-screen-2xl mx-auto">
                {featured.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
            
            <div className="px-4 sm:px-6 lg:px-8 max-w-screen-2xl mx-auto">
                <CtaBanner
                    {...banner}
                    buttonUrl={GITHUB_URL}
                />
            </div>
            
        </section>
    )
}
