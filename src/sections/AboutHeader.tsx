import GridZone from "../components/ui/GridZone";
import { useLanguage } from "../hooks/useLanguage";
import { ABOUT_PAGE } from "../data/aboutPage";
import { CONTACT_HASH } from "../data/routes";
import { CV_PATH } from "../data/contact";

export default function AboutHeader() {
    const { title, description, contactLabel, cvLabel } = ABOUT_PAGE[useLanguage()].header;

    return (
        <div className="inner-page-width">
            <GridZone variant="intro">
                <header className="inner-page-intro">
                    <h1 className="inner-page-title">{title}</h1>
                    <p className="mt-2 max-w-[65ch] text-slate-300">{description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                        <a href={CONTACT_HASH} className="compact-action primary-action">{contactLabel}</a>
                        <a href={CV_PATH} className="compact-action secondary-action">{cvLabel}</a>
                    </div>
                </header>
            </GridZone>
        </div>
    );
}
