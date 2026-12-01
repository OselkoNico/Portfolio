import SkillCard from "../components/ui/SkillCard";
import { iconNameMap } from "../utils/iconMaps";
import { getLastCardSpan, getSkillGridColumns, SKILL_GRID_COLUMN_CLASSES, SKILL_GRID_SPAN_CLASSES } from "../utils/skillGrid";
import type { SkillCategory } from "../types/skill";

interface SkillCategorySectionProps {
    category: SkillCategory;
    index: number;
}

const TECHNOLOGIES_LABEL = "tecnologías";

export default function SkillCategorySection({ category, index }: SkillCategorySectionProps) {
    const Icon = iconNameMap[category.icon];
    const count = category.skills.length;
    const columns = getSkillGridColumns(count);
    const lastCardClass = SKILL_GRID_SPAN_CLASSES[getLastCardSpan(count, columns)];
    const sectionNumber = String(index + 1).padStart(2, "0");

    return (
        <section>
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 shrink-0 grid place-items-center rounded-lg bg-slate-800">
                        <Icon size={20} className="text-cyan-400" aria-hidden="true" />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold">{sectionNumber} • {category.title}</h2>
                </div>
                <p className="text-sm text-slate-400">{count} {TECHNOLOGIES_LABEL}</p>
            </div>
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${SKILL_GRID_COLUMN_CLASSES[columns]}`}>
                {category.skills.map((skill, skillIndex) => (
                    <div key={skill.id} className={skillIndex === count - 1 ? lastCardClass : undefined}>
                        <SkillCard skill={skill} />
                    </div>
                ))}
            </div>
        </section>
    );
}
