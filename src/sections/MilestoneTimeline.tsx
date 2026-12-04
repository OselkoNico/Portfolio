import { ABOUT_PAGE } from "../data/aboutPage";
import { useLanguage } from "../hooks/useLanguage";
import { milestones } from "../data/milestones";

export default function MilestoneTimeline() {
    const language = useLanguage();
    return (
        <section aria-labelledby="about-timeline" className="mt-12">
            <h2 id="about-timeline" className="section-rule mb-4">{ABOUT_PAGE[language].timelineTitle}</h2>
            <ol role="list" className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
                {milestones[language].map(({ title, subTitle, period, description }) => (
                    <li key={title} className="border-t border-slate-700 pt-3.5">
                        <p className="mb-2 text-sm font-semibold text-cyan-300">{period}</p>
                        <h3 className="text-lg leading-tight font-bold">{title}</h3>
                        <p className="mt-1 text-sm text-slate-400">{subTitle}</p>
                        {description && <p className="mt-2 text-sm text-slate-300">{description}</p>}
                    </li>
                ))}
            </ol>
        </section>
    );
}
