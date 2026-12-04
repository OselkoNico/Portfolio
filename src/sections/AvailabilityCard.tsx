import Valve from "../components/ui/Valve";
import { useLanguage } from "../hooks/useLanguage";
import { ABOUT_PAGE } from "../data/aboutPage";

export default function AvailabilityCard() {
    const { title, description } = ABOUT_PAGE[useLanguage()].availability;

    return (
        <aside aria-labelledby="about-availability" className="grid grid-cols-[2.75rem_minmax(0,1fr)] content-start gap-x-3 gap-y-2">
            <Valve isFilled className="-mt-0.5 h-7 w-11" />
            <h2 id="about-availability" className="text-lg leading-tight font-bold text-balance">{title}</h2>
            <p className="col-start-2 text-slate-300">{description}</p>
        </aside>
    );
}
