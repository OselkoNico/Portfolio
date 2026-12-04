import GridZone from "../components/ui/GridZone";
import { useLanguage } from "../hooks/useLanguage";
import { ALL_PROJECTS_FILTER, ALL_PROJECTS_LABEL, PROJECT_FILTERS, PROJECTS_PAGE } from "../data/projectsPage";
import type { ProjectFilter } from "../types/project";

interface ProjectsHeaderProps {
    activeFilter: ProjectFilter;
    onFilterChange: (filter: ProjectFilter) => void;
}

const FILTER_STYLE = "min-h-11 cursor-pointer rounded-lg px-3.5 text-sm text-slate-400 hover:bg-slate-800 hover:text-white aria-pressed:bg-slate-700 aria-pressed:font-bold aria-pressed:text-white forced-colors:aria-pressed:outline";

export default function ProjectsHeader({ activeFilter, onFilterChange }: ProjectsHeaderProps) {
    const language = useLanguage();
    const copy = PROJECTS_PAGE[language];
    return (
        <div className="inner-page-width">
            <GridZone variant="intro">
                <header className="inner-page-intro grid items-end gap-4 lg:grid-cols-[minmax(0,1fr)_auto]">
                    <div>
                        <h1 className="inner-page-title">
                            {copy.title} <span className="text-cyan-400">{copy.titleAccent}</span>
                        </h1>
                        <p className="mt-2 max-w-[65ch] text-slate-300">{copy.description}</p>
                    </div>
                    <div role="group" aria-label={copy.filterLabel} className="flex w-fit flex-wrap gap-1 rounded-xl border border-slate-800 bg-slate-900 p-1">
                        {PROJECT_FILTERS.map((filter) => (
                            <button key={filter} type="button" aria-pressed={filter === activeFilter} onClick={() => onFilterChange(filter)} className={FILTER_STYLE}>
                                {filter === ALL_PROJECTS_FILTER ? ALL_PROJECTS_LABEL[language] : filter}
                            </button>
                        ))}
                    </div>
                </header>
            </GridZone>
        </div>
    );
}
