import { Link } from "react-router-dom";
import GridZone from "../components/ui/GridZone";
import { NOT_FOUND } from "../data/notFound";

export default function NotFoundMessage() {
    return (
        <GridZone variant="page">
            <section className="mx-auto flex max-w-screen-2xl flex-col gap-5 px-4 py-16 sm:px-6 lg:px-8">
                <h1 className="text-balance text-3xl font-bold sm:text-4xl">{NOT_FOUND.title}</h1>
                <p className="max-w-prose text-slate-300">{NOT_FOUND.description}</p>
                <div className="flex flex-wrap gap-3">
                    <Link to="/" className="primary-action flex min-h-11 items-center rounded-lg px-4 py-2 font-semibold">
                        {NOT_FOUND.homeLabel}
                    </Link>
                    <Link to="/proyectos" className="flex min-h-11 items-center rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 font-semibold transition-colors hover:bg-slate-700">
                        {NOT_FOUND.projectsLabel}
                    </Link>
                </div>
            </section>
        </GridZone>
    );
}
