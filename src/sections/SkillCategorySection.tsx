import SkillFacts from "../components/ui/SkillFacts";
import { useLanguage } from "../hooks/useLanguage";
import { skillCategories } from "../data/skills";
import { SKILLS_PAGE } from "../data/skillsPage";

export default function SkillCategorySection() {
    const language = useLanguage();
    return (
        <section aria-labelledby="skill-tools">
            <h2 id="skill-tools" className="section-title mb-5">{SKILLS_PAGE[language].toolsTitle}</h2>
            <div className="columns-[2_30rem] gap-x-12">
                {skillCategories[language].map(({ title, skills }) => (
                    <section key={title} className="break-inside-avoid pb-6">
                        <h3 className="mb-1.5 text-lg leading-tight font-bold">{title}</h3>
                        <SkillFacts skills={skills} />
                    </section>
                ))}
            </div>
        </section>
    );
}
