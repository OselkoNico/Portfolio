import { Layers } from "lucide-react";
import Eyebrow from "../components/ui/Eyebrow";
import { SKILLS_HEADER } from "../data/skillsPage";
import { ALL_SKILLS_FILTER } from "../hooks/useSkillFilter";
import type { SkillCategory } from "../types/skill";

interface SkillsHeaderProps {
    activeFilter: SkillCategory["id"];
    onFilterChange: (filter: SkillCategory["id"]) => void;
    categories: (Pick<SkillCategory, "id" | "filterLabel"> & { count: number })[];
    visibleSkillCount: number;
}

const ALL_FILTER_LABEL = "Todos";
const FILTER_GROUP_LABEL = "Filtrar aptitudes por categoría";
const TECHNOLOGIES_LABEL = "tecnologías";

export default function SkillsHeader({ activeFilter, onFilterChange, categories, visibleSkillCount }: SkillsHeaderProps) {
    const { eyebrow, title, description, info } = SKILLS_HEADER;
    const total = categories.reduce((count, category) => count + category.count, 0);
    const filters = [{ id: ALL_SKILLS_FILTER, filterLabel: ALL_FILTER_LABEL, count: total }, ...categories];

    return (
        <section className="flex flex-col gap-6 py-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="flex flex-col gap-3">
                    <Eyebrow text={eyebrow} />
                    <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-balance">{title}</h1>
                    <p className="max-w-prose text-slate-300/90">{description}</p>
                </div>
                <dl className="grid grid-cols-2 gap-4 bg-slate-800/50 border border-slate-700 rounded-xl p-4 lg:shrink-0">
                    {info.map(({ label, value }) => (
                        <div key={label}>
                            <dt className="text-xs font-medium tracking-wide text-slate-400">{label}</dt>
                            <dd className="text-sm font-semibold text-cyan-300">{value}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div role="group" aria-label={FILTER_GROUP_LABEL} className="flex flex-wrap gap-2 p-2 bg-slate-800/50 border border-slate-800 rounded-xl">
                    {filters.map(({ id, filterLabel, count }) => {
                        const isActive = id === activeFilter;
                        const label = id === ALL_SKILLS_FILTER ? `${filterLabel} (${count})` : filterLabel;
                        return (
                            <button
                                key={id}
                                type="button"
                                aria-pressed={isActive}
                                onClick={() => onFilterChange(id)}
                                className={`min-h-11 min-w-11 text-sm px-4 py-2 rounded-lg cursor-pointer transition-colors motion-reduce:transition-none ${
                                    isActive ? "bg-slate-700 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"
                                }`}
                            >
                                {label}
                            </button>
                        );
                    })}
                </div>
                <p role="status" className="flex shrink-0 items-center gap-2 text-sm text-slate-400">
                    <Layers size={16} className="text-cyan-400" aria-hidden="true" />
                    {visibleSkillCount} {TECHNOLOGIES_LABEL}
                </p>
            </div>
        </section>
    );
}
