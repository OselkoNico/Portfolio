import { ABOUT_PAGE } from "../data/aboutPage";
import { useLanguage } from "../hooks/useLanguage";

export default function AboutHeader() {
    const { title, description } = ABOUT_PAGE[useLanguage()].header;

    return (
        <header className="inner-page-width inner-page-intro space-y-4">
            <h1 className="inner-page-title max-w-[22ch] text-[clamp(2rem,5.8vw,4.75rem)]">{title}</h1>
            <p className="section-title font-display text-cyan-400">{description}</p>
        </header>
    );
}
