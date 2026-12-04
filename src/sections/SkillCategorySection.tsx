import SkillFacts from "../components/ui/SkillFacts";
import { useLanguage } from "../hooks/useLanguage";
import { skillCategories } from "../data/skills";
import { SKILLS_PAGE } from "../data/skillsPage";

export default function SkillCategorySection() {
    const language = useLanguage();
    return (
        <section aria-labelledby="skill-tools" className="mt-12">
            <h2 id="skill-tools" className="section-rule mb-4">{SKILLS_PAGE[language].toolsTitle}</h2>
            <div className="grid gap-x-12 gap-y-7 md:grid-cols-2">
                {skillCategories[language].map(({ title, skills }) => (
                    <section key={title}>
                        <h3 className="mb-1.5 text-lg leading-tight font-bold">{title}</h3>
                        <SkillFacts skills={skills} />
                    </section>
                ))}
            </div>
        </section>
    );
}
