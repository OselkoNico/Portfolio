import GridZone from "../components/ui/GridZone";
import { skillCategories } from "../data/skills";
import { SKILLS_CTA } from "../data/skillsPage";
import { useSkillFilter } from "../hooks/useSkillFilter";
import CtaBanner from "../sections/CtaBanner";
import SkillCategorySection from "../sections/SkillCategorySection";
import SkillsHeader from "../sections/SkillsHeader";
import TransferableSkills from "../sections/TransferableSkills";

const SKILL_FILTER_CATEGORIES = skillCategories.map(({ id, filterLabel, skills }) => ({
    id,
    filterLabel,
    count: skills.length
}));

const EMPTY_SKILLS_MESSAGE = "No hay tecnologías en esta categoría.";

export default function Skills() {
    const { activeFilter, setActiveFilter, visibleCategories, visibleSkillCount } = useSkillFilter(skillCategories);

    return (
        <>
            <GridZone variant="page">
                <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SkillsHeader
                        activeFilter={activeFilter}
                        onFilterChange={setActiveFilter}
                        categories={SKILL_FILTER_CATEGORIES}
                        visibleSkillCount={visibleSkillCount}
                    />
                    <div className="flex flex-col gap-16 py-8 pb-16">
                        {visibleSkillCount === 0 && <p className="text-slate-400">{EMPTY_SKILLS_MESSAGE}</p>}
                        {visibleCategories.map((category) => (
                            <SkillCategorySection
                                key={category.id}
                                category={category}
                                index={skillCategories.indexOf(category)}
                            />
                        ))}
                    </div>
                </div>
            </GridZone>
            <div className="bg-night-deep">
                <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
                    <TransferableSkills />
                    <div className="pt-8">
                        <CtaBanner {...SKILLS_CTA} buttonVariant="primary" />
                    </div>
                </div>
            </div>
        </>
    );
}
