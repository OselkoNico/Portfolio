import { BadgeCheck } from "lucide-react";
import Eyebrow from "../components/ui/Eyebrow";
import { TRANSFERABLE_SKILLS } from "../data/skillsPage";
import { transferableSkills } from "../data/transferableSkills";
import { transferableIconMap } from "../utils/iconMaps";

export default function TransferableSkills() {
    const { eyebrow, title, description, pill } = TRANSFERABLE_SKILLS;

    return (
        <section className="rounded-xl border border-slate-700 bg-slate-900 p-6 sm:p-10 shadow-[0_0_40px_rgba(34,211,238,0.15)]">
            <div className="flex flex-col gap-6 pb-8 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex flex-col gap-3">
                    <Eyebrow text={eyebrow} />
                    <h2 className="text-2xl sm:text-3xl font-bold text-balance">{title}</h2>
                    <p className="max-w-prose text-slate-300/90">{description}</p>
                </div>
                <span className="flex w-fit items-center gap-2 rounded-full bg-cyan-400/10 border border-cyan-400/30 px-3 py-1 text-xs font-medium text-cyan-400 lg:shrink-0">
                    <BadgeCheck size={16} className="shrink-0" aria-hidden="true" />
                    {pill}
                </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {transferableSkills.map((skill) => {
                    const Icon = transferableIconMap[skill.icon];
                    return (
                        <div key={skill.icon} className="flex flex-col gap-3 bg-slate-800/50 border border-slate-800 rounded-xl p-5">
                            <Icon size={22} className="text-cyan-400" aria-hidden="true" />
                            <h3 className="text-lg font-bold">{skill.title}</h3>
                            <p className="text-sm text-slate-300/90">{skill.description}</p>
                            <p className="mt-auto text-xs font-medium tracking-wide text-cyan-400">{skill.finalNote}</p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
