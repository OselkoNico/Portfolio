import PipeDivider from "../components/ui/PipeDivider";
import SkillsHeader from "../sections/SkillsHeader";
import SkillProofs from "../sections/SkillProofs";
import SkillCategorySection from "../sections/SkillCategorySection";
import TransferableSkills from "../sections/TransferableSkills";

export default function Skills() {
    return (
        <>
            <SkillsHeader />
            <div className="inner-page-width">
                <SkillProofs />
            </div>
            <PipeDivider />
            <div className="inner-page-width">
                <SkillCategorySection />
            </div>
            <PipeDivider isFlipped />
            <div className="inner-page-width pb-12">
                <TransferableSkills />
            </div>
        </>
    );
}
