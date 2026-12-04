import { Link } from "react-router-dom";
import { PAGE_PATHS } from "../data/routes";
import { useLanguage } from "../hooks/useLanguage";
import GridZone from "../components/ui/GridZone";
import { NOT_FOUND } from "../data/notFound";

export default function NotFoundMessage() {
    const language = useLanguage();
    const copy = NOT_FOUND[language];
    return (
        <GridZone variant="page">
            <section className="mx-auto flex max-w-screen-2xl flex-col gap-5 px-4 py-16 sm:px-6 lg:px-8">
                <h1 className="text-balance text-3xl font-bold sm:text-4xl">{copy.title}</h1>
                <p className="max-w-prose text-slate-300">{copy.description}</p>
                <div className="flex flex-wrap gap-3">
                    <Link to={PAGE_PATHS[language].home} className="primary-action flex min-h-11 items-center rounded-lg px-4 py-2 font-semibold">
                        {copy.homeLabel}
                    </Link>
                    <Link to={PAGE_PATHS[language].projects} className="flex min-h-11 items-center rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 font-semibold transition-colors hover:bg-slate-700">
                        {copy.projectsLabel}
                    </Link>
                </div>
            </section>
        </GridZone>
    );
}
