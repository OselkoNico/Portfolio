import SkillFacts from "../components/ui/SkillFacts";
import { useLanguage } from "../hooks/useLanguage";
import { skillCategories } from "../data/skills";
import { SKILLS_PAGE } from "../data/skillsPage";
import { transferableSkills } from "../data/transferableSkills";

export default function SkillCategorySection() {
    const language = useLanguage();
    const copy = SKILLS_PAGE[language];
    const groups = [...skillCategories[language], { title: copy.workTitle, skills: transferableSkills[language] }];

    return (
        <section className="inner-page-width split-section">
            <h2 className="section-title">{copy.toolsTitle}</h2>
            <div>
                {groups.map(({ title, skills }) => (
                    <details key={title} className="disclosure">
                        <summary>{title}</summary>
                        <SkillFacts skills={skills} />
                    </details>
                ))}
            </div>
        </section>
    );
}
