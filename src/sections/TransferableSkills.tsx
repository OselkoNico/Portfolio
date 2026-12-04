import { Link } from "react-router-dom";
import { CONTACT_HASH, PAGE_PATHS } from "../data/routes";
import { useLanguage } from "../hooks/useLanguage";
import SkillFacts from "../components/ui/SkillFacts";
import { SKILLS_PAGE } from "../data/skillsPage";
import { transferableSkills } from "../data/transferableSkills";

export default function TransferableSkills() {
    const language = useLanguage();
    const copy = SKILLS_PAGE[language];
    const { projects, contact } = copy.actions;
    const paths = PAGE_PATHS[language];

    return (
        <section aria-labelledby="skill-work" className="mt-12">
            <h2 id="skill-work" className="section-rule mb-4">{copy.workTitle}</h2>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-end">
                <SkillFacts skills={transferableSkills[language]} />
                <div className="flex flex-wrap gap-2 lg:justify-end">
                    <Link to={paths.projects} className="compact-action secondary-action">{projects}</Link>
                    <Link to={`${paths.about}${CONTACT_HASH}`} className="compact-action primary-action">{contact}</Link>
                </div>
            </div>
        </section>
    );
}
