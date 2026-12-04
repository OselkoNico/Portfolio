import type { Skill } from "../../types/skill";

export default function SkillFacts({ skills }: { skills: Skill[] }) {
    return (
        <dl>
            {skills.map(({ title, description, link }) => (
                <div key={title} className="grid gap-x-3 gap-y-1 border-b border-slate-800 py-2.5 min-[31rem]:grid-cols-[minmax(0,10.5rem)_minmax(0,1fr)]">
                    <dt className="font-semibold">{title}</dt>
                    <dd className="text-sm text-slate-300">
                        {description}
                        {link?.url && (
                            <> <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-cyan-300 underline underline-offset-3 hover:text-white">{link.label}</a>.</>
                        )}
                    </dd>
                </div>
            ))}
        </dl>
    );
}
