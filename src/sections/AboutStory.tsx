import { Compass } from "lucide-react";
import Card from "../components/ui/Card";
import { ABOUT_PAGE } from "../data/aboutPage";

export default function AboutStory() {
    const { story, stats } = ABOUT_PAGE;

    return (
        <section aria-labelledby="about-story">
            <Card>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <p className="rounded bg-slate-800 px-2 py-1 text-xs font-medium tracking-wide text-cyan-300">{story.label}</p>
                    <h2 id="about-story" className="flex items-center gap-2 text-sm font-semibold text-balance text-slate-300">
                        <Compass size={16} className="shrink-0 text-cyan-400" aria-hidden="true" />
                        {story.side}
                    </h2>
                </div>
                <div className="space-y-4">
                    {story.paragraphs.map((paragraph) => (
                        <p key={paragraph.map(({ text }) => text).join("")} className="max-w-prose text-slate-300">
                            {paragraph.map(({ text, isHighlighted }) => (
                                isHighlighted
                                    ? <strong key={text} className="font-bold text-white">{text}</strong>
                                    : <span key={text}>{text}</span>
                            ))}
                        </p>
                    ))}
                </div>
                <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-800 pt-5">
                    {stats.map(({ value, label }) => (
                        <div key={label} className="flex min-w-0 flex-col gap-1">
                            <dt className="order-last text-xs tracking-wide wrap-break-word text-slate-400">{label}</dt>
                            <dd className="text-lg font-bold text-cyan-300 sm:text-2xl">{value}</dd>
                        </div>
                    ))}
                </dl>
            </Card>
        </section>
    );
}
