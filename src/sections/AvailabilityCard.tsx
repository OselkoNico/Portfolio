import { Rocket } from "lucide-react";
import Card from "../components/ui/Card";
import Tag from "../components/ui/Tag";
import { ABOUT_PAGE } from "../data/aboutPage";

export default function AvailabilityCard() {
    const { availability, ecosystem } = ABOUT_PAGE;

    return (
        <section aria-labelledby="about-availability" className="space-y-5">
            <Card className="border-slate-700 bg-slate-800/50">
                <div className="flex items-start gap-4">
                    <span className="shrink-0 rounded-lg bg-slate-800 p-3 text-cyan-400">
                        <Rocket size={22} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                        <h2 id="about-availability" className="text-lg font-bold text-balance">{availability.title}</h2>
                        <p className="mt-1 max-w-prose text-sm text-slate-300">{availability.text}</p>
                    </div>
                </div>
                <p className="mt-4 flex w-fit items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-400 sm:ml-14">
                    <span className="size-2 shrink-0 rounded-full bg-cyan-400" aria-hidden="true" />
                    {availability.pill}
                </p>
            </Card>
            <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-slate-300">{ecosystem.label}</span>
                {ecosystem.tags.map((tag) => <Tag key={tag} text={tag} />)}
            </div>
        </section>
    );
}
