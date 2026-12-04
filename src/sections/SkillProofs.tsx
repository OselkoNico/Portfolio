import SkillCard from "../components/ui/SkillCard";
import { useLanguage } from "../hooks/useLanguage";
import { skillProofs } from "../data/skills";
import { SKILLS_PAGE } from "../data/skillsPage";

export default function SkillProofs() {
    const language = useLanguage();
    return (
        <section aria-labelledby="skill-proofs">
            <h2 id="skill-proofs" className="section-rule mb-4">{SKILLS_PAGE[language].projectsTitle}</h2>
            <div className="grid gap-4 md:grid-cols-3">
                {skillProofs[language].map((proof) => <SkillCard key={proof.title} {...proof} />)}
            </div>
        </section>
    );
}
