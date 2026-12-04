import { Link } from "react-router-dom";
import SkillFacts from "../components/ui/SkillFacts";
import { SKILLS_PAGE } from "../data/skillsPage";
import { transferableSkills } from "../data/transferableSkills";

export default function TransferableSkills() {
    const { projects, contact } = SKILLS_PAGE.actions;

    return (
        <section aria-labelledby="skill-work" className="mt-12">
            <h2 id="skill-work" className="section-rule mb-4">{SKILLS_PAGE.workTitle}</h2>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-end">
                <SkillFacts skills={transferableSkills} />
                <div className="flex flex-wrap gap-2 lg:justify-end">
                    <Link to={projects.to} className="compact-action secondary-action">{projects.label}</Link>
                    <Link to={contact.to} className="compact-action primary-action">{contact.label}</Link>
                </div>
            </div>
        </section>
    );
}
