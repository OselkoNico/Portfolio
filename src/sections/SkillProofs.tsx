import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";
import { skillProofs } from "../data/skills";

export default function SkillProofs() {
    const proofs = skillProofs[useLanguage()];

    return (
        <div className="inner-page-width divide-y divide-slate-700">
            {proofs.map(({ title, description, link }) => (
                <section key={title} className="split-section">
                    <h2 className="section-subtitle">{title}</h2>
                    <div className="space-y-2">
                        <p className="copy-text">{description}</p>
                        <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-action">
                            {link.label} <ArrowUpRight size={17} aria-hidden="true" />
                        </a>
                    </div>
                </section>
            ))}
        </div>
    );
}
