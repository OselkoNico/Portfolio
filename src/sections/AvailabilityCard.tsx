import Card from "../components/ui/Card";
import { useLanguage } from "../hooks/useLanguage";
import { ABOUT_PAGE } from "../data/aboutPage";

export default function AvailabilityCard() {
    const { title, description } = ABOUT_PAGE[useLanguage()].availability;

    return (
        <aside aria-labelledby="about-availability">
            <Card className="space-y-3">
                <h2 id="about-availability" className="flex items-center gap-2 text-lg leading-tight font-bold text-balance">
                    <span className="size-2 shrink-0 rounded-full bg-cyan-400" aria-hidden="true" />
                    {title}
                </h2>
                <p className="text-slate-300">{description}</p>
            </Card>
        </aside>
    );
}
