import { useLanguage } from "../hooks/useLanguage";
import { FILTER_LABELS, PROJECT_FILTERS, PROJECTS_PAGE } from "../data/projectsPage";
import type { ProjectFilter } from "../types/project";

interface ProjectsHeaderProps {
    activeFilter: ProjectFilter;
    onFilterChange: (filter: ProjectFilter) => void;
}

export default function ProjectsHeader({ activeFilter, onFilterChange }: ProjectsHeaderProps) {
    const language = useLanguage();
    const copy = PROJECTS_PAGE[language];

    return (
        <header className="bg-night-deep">
            <div className="inner-page-width inner-page-intro space-y-4">
                <h1 className="inner-page-title">{copy.title}</h1>
                <p className="copy-text">{copy.description}</p>
                <div role="group" aria-label={copy.filterLabel} className="flex flex-wrap gap-x-5">
                    {PROJECT_FILTERS.map((filter) => {
                        const label = filter === "all" || filter === "AI" ? FILTER_LABELS[language][filter] : filter;
                        return (
                            <button key={filter} type="button" aria-pressed={filter === activeFilter} onClick={() => onFilterChange(filter)}
                                className="min-h-11 min-w-11 text-sm font-medium underline-offset-8 hover:text-cyan-300 aria-pressed:text-cyan-400 aria-pressed:underline">
                                {label}
                            </button>
                        );
                    })}
                </div>
            </div>
        </header>
    );
}
