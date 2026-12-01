import Card from "./Card";
import Tag from "./Tag";
import { skillBrandIconMap, skillGenericIconMap } from "../../utils/iconMaps";
import type { Skill } from "../../types/skill";

interface SkillCardProps {
    skill: Skill;
}

export default function SkillCard({ skill }: SkillCardProps) {
    const { icon, badge, title, subTitle, subBadge, description, focus, level, subSkills } = skill;
    const Icon = icon.source === "brand" ? skillBrandIconMap[icon.name] : skillGenericIconMap[icon.name];

    return (
        <Card className="h-full flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-slate-800 grid place-items-center">
                    <Icon size={20} className="text-cyan-400" aria-hidden="true" />
                </div>
                {badge && <span className="text-right text-xs font-medium tracking-wide text-cyan-400">{badge}</span>}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
                <div>
                    <h3 className="text-lg font-bold">{title}</h3>
                    {subTitle && <p className="text-xs text-cyan-300">{subTitle}</p>}
                </div>
                {subBadge && (
                    <div className="w-fit bg-slate-800/50 border border-slate-700 rounded-lg p-3">
                        <p className="text-xs text-cyan-400">{subBadge.label}</p>
                        <p className="text-sm text-white font-medium">{subBadge.value}</p>
                    </div>
                )}
            </div>
            <p className="text-sm text-slate-300/90">{description}</p>

            <div className="mt-auto flex flex-col gap-3">
                {(focus || level) && (
                    <div className="flex flex-wrap items-center gap-2">
                        {focus && <span className="text-sm text-cyan-300 font-medium">{focus}</span>}
                        {level && (
                            <span className="text-xs text-slate-300 bg-slate-800 rounded-full px-3 py-1">{level}</span>
                        )}
                    </div>
                )}
                {subSkills && (
                    <div className="flex flex-wrap gap-2">
                        {subSkills.map((subSkill) => <Tag key={subSkill} text={subSkill} />)}
                    </div>
                )}
            </div>
        </Card>
    );
}
