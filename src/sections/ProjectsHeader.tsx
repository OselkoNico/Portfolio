import { PROJECT_FILTERS, type ProjectFilter } from "../hooks/useProjectFilter";
import { PROJECTS_PAGE } from "../data/projectsPage";

interface ProjectsHeaderProps {
    activeFilter: ProjectFilter;
    onFilterChange: (filter: ProjectFilter) => void;
}

export default function ProjectsHeader({ activeFilter, onFilterChange }: ProjectsHeaderProps) {
    return(
        <section className="px-4 sm:px-6 lg:px-8 py-6 max-w-screen-2xl mx-auto">
            <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-3">
                    <span className="flex items-center gap-2 text-xs font-medium bg-slate-800 rounded-full px-3 py-1 w-fit text-cyan-400">
                        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" aria-hidden="true"></span>
                        {PROJECTS_PAGE.eyebrow}
                    </span>
                    <span className="text-xs font-medium text-slate-300">
                        {PROJECTS_PAGE.sourcePath}
                    </span>
                </div>

                <div className="flex flex-col lg:flex-row lg:justify-between gap-6 lg:gap-8">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-balance">
                            {PROJECTS_PAGE.title} <span className="text-cyan-400">{PROJECTS_PAGE.titleAccent}</span>
                        </h1>
                        <p className="text-slate-300/90 max-w-prose">
                            {PROJECTS_PAGE.description}
                        </p>
                    </div>

                    <div role="group" aria-label={PROJECTS_PAGE.filterLabel} className="flex flex-wrap content-start gap-2 p-2 bg-slate-800/50 border border-slate-800 rounded-xl lg:max-w-lg">
                        {PROJECT_FILTERS.map((filter) => {
                            const isActive = filter === activeFilter;
                            return(
                                <button
                                    key={filter}
                                    type="button"
                                    aria-pressed={isActive}
                                    onClick={() => onFilterChange(filter)}
                                    className={`min-h-11 min-w-11 text-sm px-4 py-2 rounded-lg cursor-pointer transition-colors ${
                                        isActive
                                            ? "bg-slate-700 text-white hover:bg-slate-600"
                                            : "text-slate-400 hover:text-white hover:bg-slate-800"
                                    }`}
                                >
                                    {filter}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
