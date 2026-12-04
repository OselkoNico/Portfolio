import { useLanguage } from "../hooks/useLanguage";
import { skillProofs } from "../data/skills";
import { SKILLS_PAGE } from "../data/skillsPage";
import type { SkillProof } from "../types/skill";

// En móvil, ramales de un montante (así ninguna toma queda suelta al apilarse).
// Desde md, tomas de un colector horizontal: bajada de tubería rematada con una brida.
const TAP_STYLE = [
    "flex flex-col items-start gap-3 pb-6 max-md:pipe-branch",
    "md:relative md:pt-13 md:pb-3",
    "md:before:absolute md:before:top-0 md:before:left-1.5 md:before:h-[30px] md:before:border-l-8 md:before:border-double md:before:border-pipe",
    "md:after:absolute md:after:top-[30px] md:after:left-0 md:after:h-1.5 md:after:w-5 md:after:border md:after:border-cyan-400 md:after:bg-night"
].join(" ");

function ProofTap({ title, description, link }: SkillProof) {
    return (
        <li className={TAP_STYLE}>
            <h3 className="text-lg leading-tight font-bold">{title}</h3>
            <p className="max-w-[65ch] text-slate-300">{description}</p>
            <a href={link.url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 items-center text-cyan-300 underline underline-offset-3 hover:text-white">
                {link.label}
            </a>
        </li>
    );
}

export default function SkillProofs() {
    const language = useLanguage();
    return (
        <section aria-labelledby="skill-proofs" className="pt-6">
            <h2 id="skill-proofs" className="section-title mb-5">{SKILLS_PAGE[language].projectsTitle}</h2>
            <ul role="list" className="grid gap-x-8 md:grid-cols-3 md:border-t-8 md:border-double md:border-pipe">
                {skillProofs[language].map((proof) => <ProofTap key={proof.title} {...proof} />)}
            </ul>
        </section>
    );
}
