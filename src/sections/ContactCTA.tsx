import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CONTACT_PATHS, HOME } from "../data/home";
import { useLanguage } from "../hooks/useLanguage";

export default function ContactCTA() {
    const language = useLanguage();
    const { title, description, label } = HOME[language].contact;

    return (
        <section className="bg-night-deep">
            <div className="inner-page-width inner-page-intro flex flex-wrap items-center justify-between gap-6">
                <div className="space-y-4">
                    <h2 className="section-title">{title}</h2>
                    <p className="copy-text">{description}</p>
                </div>
                <Link to={CONTACT_PATHS[language]} className="compact-action primary-action gap-2">
                    {label} <ArrowRight size={17} aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}
