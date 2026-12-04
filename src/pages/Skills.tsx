import SkillsHeader from "../sections/SkillsHeader";
import SkillProofs from "../sections/SkillProofs";
import SkillCategorySection from "../sections/SkillCategorySection";
import TransferableSkills from "../sections/TransferableSkills";

export default function Skills() {
    return (
        <>
            <SkillsHeader />
            <div className="inner-page-width pb-16">
                <SkillProofs />
                <SkillCategorySection />
                <TransferableSkills />
            </div>
        </>
    );
}
