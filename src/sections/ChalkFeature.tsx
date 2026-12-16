import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import owl from "../assets/projects/buho.webp";
import fox from "../assets/projects/zorro.webp";
import capybara from "../assets/projects/capibara.webp";
import { AGENT_NAMES, CHALK_PATHS, CHALK_TEACHER } from "../data/chalkTeacher";
import { CHALK_PROJECT } from "../data/projects";
import { useLanguage } from "../hooks/useLanguage";
import "./ChalkFeature.css";

const TRACKS = [
    "M60 120 H116 C179 120 151 52 214 52 H386 C449 52 421 120 484 120 H540",
    "M60 120 H116 C179 120 151 182 214 182 H386 C449 182 421 120 484 120 H540"
];

function AgentFlow() {
    const copy = CHALK_TEACHER[useLanguage()];
    const stages = [
        { label: copy.teacher, image: owl },
        { label: AGENT_NAMES.claude, image: fox },
        { label: AGENT_NAMES.codex, image: capybara },
        { label: copy.review }
    ];

    return (
        <div className="agent-flow">
            <svg viewBox="0 0 600 240" preserveAspectRatio="none" aria-hidden="true">
                {TRACKS.map(track => (
                    <g key={track}>
                        <path d={track} />
                        <path d={track} pathLength="100" className="task-stream" />
                    </g>
                ))}
            </svg>
            {stages.map(({ label, image }) => (
                <div className="flow-node" key={label}>
                    {image ? <img src={image} alt="" loading="lazy" /> : <Check className="size-1/2 text-cyan-400" aria-hidden="true" />}
                    <span>{label}</span>
                </div>
            ))}
        </div>
    );
}

export default function ChalkFeature() {
    const language = useLanguage();
    const project = CHALK_PROJECT[language];
    const stack = project.tech.join(" · ");

    return (
        <section className="inner-page-width grid items-center gap-8 py-12 md:grid-cols-[43%_minmax(0,1fr)] md:gap-[6%] lg:py-16">
            <div>
                <h2 className="section-title">{project.title}</h2>
                <h3 className="section-subtitle my-4 text-cyan-400">{project.tag}</h3>
                <p className="copy-text">{project.description}</p>
                <p className="mt-4 text-sm text-slate-400">{stack}</p>
                <Link to={CHALK_PATHS[language]} className="compact-action secondary-action mt-5 gap-2">
                    {CHALK_TEACHER[language].explore} <ArrowRight size={18} aria-hidden="true" />
                </Link>
            </div>
            <AgentFlow />
        </section>
    );
}
