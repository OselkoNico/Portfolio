import { ABOUT_PAGE } from "../data/aboutPage";
import { milestones } from "../data/milestones";
import { useLanguage } from "../hooks/useLanguage";

export default function MilestoneTimeline() {
    const language = useLanguage();

    return (
        <section className="inner-page-width split-section">
            <h2 className="section-title">{ABOUT_PAGE[language].timelineTitle}</h2>
            <ol className="space-y-8">
                {milestones[language].map(({ title, subTitle, period }) => (
                    <li key={title} className="space-y-1">
                        <p className="text-sm text-cyan-400">{period}</p>
                        <h3 className="text-xl font-medium tracking-tight">{title}</h3>
                        <p className="text-sm text-slate-300">{subTitle}</p>
                    </li>
                ))}
            </ol>
        </section>
    );
}
