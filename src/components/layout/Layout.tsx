import { useLayoutEffect } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { NAVIGATION } from "../../data/navigation";
import { LanguageContext } from "../../hooks/useLanguage";
import { getRouteLanguage } from "../../utils/localizedRoutes";
import PageMetadata from "./PageMetadata";

const MAIN_ID = "contenido-principal";

export default function Layout() {
    const { pathname, hash } = useLocation();
    const navigationType = useNavigationType();
    const language = getRouteLanguage(pathname);

    useLayoutEffect(() => {
        if (!hash && navigationType !== "POP") {
            window.scrollTo(0, 0);
        }
    }, [pathname, hash, navigationType]);

    return(
        <LanguageContext value={language}>
            <PageMetadata pathname={pathname} />
            <div className="flex flex-col min-h-screen bg-night text-white">
                <a href={`#${MAIN_ID}`} className="fixed top-4 left-4 z-50 flex min-h-11 -translate-y-24 items-center rounded-lg bg-cyan-400 px-4 font-semibold text-slate-950 focus:translate-y-0">
                    {NAVIGATION[language].skip}
                </a>
                <Navbar />
                <main id={MAIN_ID} tabIndex={-1} className="flex-1">
                    <Outlet />
                </main>
                <Footer />
            </div>
        </LanguageContext>
    )
}
