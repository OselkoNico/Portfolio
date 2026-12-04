import Valve from "../components/ui/Valve";
import { ABOUT_PAGE } from "../data/aboutPage";
import { useLanguage } from "../hooks/useLanguage";
import { milestones } from "../data/milestones";
import type { Milestone } from "../types/milestone";

// Colector: montante vertical con ramales en móvil; tubería horizontal con derivaciones desde lg.
// El último hito corta la tubería en su derivación.
const ITEM_STYLE = [
    "relative pb-7 pl-14 lg:pt-20 lg:pr-8 lg:pb-0 lg:pl-0",
    "before:absolute before:top-0 before:bottom-0 before:left-2 before:border-l-8 before:border-double before:border-pipe",
    "last:before:bottom-auto last:before:h-[17px]",
    "lg:before:top-1 lg:before:right-0 lg:before:bottom-auto lg:before:left-0 lg:before:border-t-8 lg:before:border-l-0",
    "lg:last:before:right-auto lg:last:before:h-auto lg:last:before:w-[22px]",
    "after:absolute after:top-[9px] after:left-4 after:w-[30px] after:border-t-8 after:border-double after:border-pipe",
    "lg:after:top-3 lg:after:left-3.5 lg:after:h-[54px] lg:after:w-2 lg:after:border-t-0 lg:after:border-l-8"
].join(" ");

function MilestoneItem({ title, subTitle, period, description, isCurrent }: Milestone) {
    return (
        <li className={ITEM_STYLE}>
            <Valve isFilled={isCurrent} className="absolute top-[3px] left-[18px] z-10 h-5 w-6.5 lg:top-7 lg:-left-0.5 lg:h-7 lg:w-10 lg:rotate-90" />
            <p className="mb-1.5 text-sm font-semibold text-cyan-300">{period}</p>
            <h3 className="text-lg leading-tight font-bold text-balance">{title}</h3>
            <p className="mt-1 text-sm text-slate-400">{subTitle}</p>
            {description && <p className="mt-2 max-w-[65ch] text-sm text-slate-300">{description}</p>}
        </li>
    );
}

export default function MilestoneTimeline() {
    const language = useLanguage();
    return (
        <section aria-labelledby="about-timeline" className="mt-12">
            <h2 id="about-timeline" className="section-title mb-7">{ABOUT_PAGE[language].timelineTitle}</h2>
            <ol role="list" className="lg:grid lg:grid-cols-4">
                {milestones[language].map((milestone) => <MilestoneItem key={milestone.title} {...milestone} />)}
            </ol>
        </section>
    );
}
