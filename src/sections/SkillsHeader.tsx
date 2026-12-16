import { useLanguage } from "../hooks/useLanguage";
import { SKILLS_PAGE } from "../data/skillsPage";

export default function SkillsHeader() {
    const { title, description } = SKILLS_PAGE[useLanguage()];

    return (
        <header className="inner-page-width inner-page-intro space-y-4">
            <h1 className="inner-page-title">{title}</h1>
            <p className="copy-text">{description}</p>
        </header>
    );
}
