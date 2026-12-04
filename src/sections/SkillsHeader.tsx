import GridZone from "../components/ui/GridZone";
import { useLanguage } from "../hooks/useLanguage";
import { SKILLS_PAGE } from "../data/skillsPage";

export default function SkillsHeader() {
    const { title, description } = SKILLS_PAGE[useLanguage()];

    return (
        <div className="inner-page-width">
            <GridZone variant="intro">
                <header className="inner-page-intro">
                    <h1 className="inner-page-title">{title}</h1>
                    <p className="mt-2 max-w-[65ch] text-slate-300">{description}</p>
                </header>
            </GridZone>
        </div>
    );
}
