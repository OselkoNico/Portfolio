import Card from "./Card";
import Tag from "./Tag";
import { skillBrandIconMap, skillGenericIconMap } from "../../utils/iconMaps";
import type { Skill } from "../../types/skill";

interface SkillCardProps {
    skill: Skill;
}

export default function SkillCard({ skill }: SkillCardProps) {
    const { icon, badge, title, description, focus, subSkills } = skill;
    const Icon = icon.source === "brand" ? skillBrandIconMap[icon.name] : skillGenericIconMap[icon.name];

    return (
        <Card className="h-full flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-slate-800 grid place-items-center">
                    <Icon size={20} className="text-cyan-400" aria-hidden="true" />
                </div>
                {badge && <span className="text-right text-xs font-medium tracking-wide text-cyan-400">{badge}</span>}
            </div>

            <h3 className="text-lg font-bold">{title}</h3>
            <p className="text-sm text-slate-300/90">{description}</p>

            <div className="mt-auto flex flex-col gap-3">
                {focus && <span className="text-sm text-cyan-300 font-medium">{focus}</span>}
                {subSkills && (
                    <div className="flex flex-wrap gap-2">
                        {subSkills.map((subSkill) => <Tag key={subSkill} text={subSkill} />)}
                    </div>
                )}
            </div>
        </Card>
    );
}
