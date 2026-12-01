import Eyebrow from "../components/ui/Eyebrow";
import { ABOUT_PAGE } from "../data/aboutPage";

export default function AboutHeader() {
    const { eyebrow, title, description } = ABOUT_PAGE.header;

    return (
        <header className="flex flex-col gap-3 pt-8 pb-8 md:pb-10">
            <Eyebrow text={eyebrow} />
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-balance">{title}</h1>
            <p className="max-w-prose text-slate-300">{description}</p>
        </header>
    );
}
