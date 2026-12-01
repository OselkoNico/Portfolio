import { TrendingUp } from "lucide-react";
import Card from "../components/ui/Card";
import CodeWindow from "../components/ui/CodeWindow";
import Tag from "../components/ui/Tag";
import { ABOUT_PAGE } from "../data/aboutPage";
import { milestones } from "../data/milestones";
import type { Milestone } from "../types/milestone";
import { milestoneIconMap } from "../utils/iconMaps";

function MilestoneDetail({ detail }: Pick<Milestone, "detail">) {
    if (detail.type === "tags") {
        return (
            <div className="flex flex-wrap gap-2">
                {detail.items.map((item) => <Tag key={item} text={item} />)}
            </div>
        );
    }

    const Icon = milestoneIconMap[detail.icon];
    return (
        <p className="flex items-start gap-2 text-xs text-slate-300">
            <Icon size={16} className="shrink-0 text-cyan-400" aria-hidden="true" />
            {detail.text}
        </p>
    );
}

function MilestoneItem({ milestone }: { milestone: Milestone }) {
    const { title, period, badge, subTitle, description, detail } = milestone;

    return (
        <li className="relative min-w-0 space-y-3 pl-5">
            <span className="absolute left-0 top-2 size-2 rounded-full bg-cyan-400 ring-4 ring-slate-900" aria-hidden="true" />
            <div>
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <p className="text-xs font-medium text-cyan-400">{period}</p>
                    <span className="rounded bg-slate-800 px-2 py-1 text-xs font-medium tracking-wide text-slate-300">{badge}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold leading-tight text-balance">{title}</h3>
                <p className="mt-1 text-sm text-slate-400">{subTitle}</p>
            </div>
            <p className="max-w-prose text-sm text-slate-300">{description}</p>
            <MilestoneDetail detail={detail} />
        </li>
    );
}

export default function MilestoneTimeline() {
    const { title, range, terminal } = ABOUT_PAGE.timeline;

    return (
        <section aria-labelledby="about-timeline" className="min-w-0">
            <Card className="shadow-[0_0_40px_rgba(34,211,238,0.15)]">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <h2 id="about-timeline" className="flex items-center gap-2 text-xl font-bold text-balance">
                        <TrendingUp size={20} className="shrink-0 text-cyan-400" aria-hidden="true" />
                        {title}
                    </h2>
                    <p className="text-xs text-slate-400">{range}</p>
                </div>
                <ol className="relative my-6 space-y-6 before:absolute before:inset-y-3 before:left-1 before:-translate-x-1/2 before:w-px before:bg-slate-700">
                    {milestones.map((milestone) => <MilestoneItem key={milestone.title} milestone={milestone} />)}
                </ol>
                <CodeWindow fileName={terminal.fileName}>
                    <p>{terminal.command}</p>
                    <p className="mt-1 text-cyan-300">{terminal.output}</p>
                </CodeWindow>
            </Card>
        </section>
    );
}
