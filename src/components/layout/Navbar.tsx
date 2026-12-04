import { NavLink, Link } from "react-router-dom";
import { useRef, useState } from "react";
import { CircleDot, Menu, X } from "lucide-react";
import NavActions from "./NavActions";
import LanguageSwitcher from "./LanguageSwitcher";
import { NAVIGATION } from "../../data/navigation";
import { PAGE_IDS, PAGE_PATHS } from "../../data/routes";
import { SITE_MOBILE_NAME, SITE_SHORT_NAME } from "../../data/contact";
import { useLanguage } from "../../hooks/useLanguage";

function getNavLinkClass({ isActive }: { isActive: boolean }) {
    const stateClass = isActive
        ? "text-slate-950 bg-cyan-400 font-medium"
        : "text-slate-300 hover:text-white hover:bg-slate-800";
    return `flex min-h-11 min-w-11 items-center whitespace-nowrap rounded-lg px-4 py-2 transition-colors lg:rounded-full lg:px-3 xl:px-4 ${stateClass}`;
}

export default function Navbar() {
    const language = useLanguage();
    const copy = NAVIGATION[language];
    const paths = PAGE_PATHS[language];
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuButtonRef = useRef<HTMLButtonElement>(null);
    const menuClass = isMenuOpen ? "flex" : "hidden";

    function handleCloseMenu() {
        setIsMenuOpen(false);
    }

    return(
        <header
            className="sticky top-0 z-40 bg-night-deep"
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setIsMenuOpen(false);
            }}
            onKeyDown={(event) => {
                if (event.key === "Escape" && isMenuOpen) {
                    setIsMenuOpen(false);
                    menuButtonRef.current?.focus();
                }
            }}
        >
            <nav aria-label={copy.primary} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-4 px-4 py-4 sm:gap-x-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:px-8">
                <div className="flex min-w-0 items-center gap-2 sm:gap-4">
                    <Link to={paths.home} aria-label={SITE_SHORT_NAME} className="flex min-h-11 min-w-11 items-center gap-2 font-bold text-white" onClick={handleCloseMenu}>
                        <CircleDot size={20} className="shrink-0" aria-hidden="true" />
                        <span className="text-base sm:text-xl lg:hidden">{SITE_MOBILE_NAME}</span>
                        <span className="hidden truncate text-xl lg:block">{SITE_SHORT_NAME}</span>
                    </Link>
                    <LanguageSwitcher onSelect={handleCloseMenu} />
                </div>
                <button
                    ref={menuButtonRef}
                    type="button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="flex size-11 items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer lg:hidden"
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-menu"
                    aria-label={isMenuOpen ? copy.closeMenu : copy.openMenu}
                >
                    {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
                </button>
                <div id="mobile-menu" className={`col-span-2 max-h-[calc(100dvh-6rem)] flex-col gap-4 overflow-y-auto p-1 pb-2 lg:contents ${menuClass}`}>
                    <div className="flex flex-col gap-1 lg:flex-row lg:rounded-full lg:border lg:border-slate-800 lg:bg-slate-800/50 lg:p-1">
                        {PAGE_IDS.map((page) => (
                            <NavLink key={page} to={paths[page]} end className={getNavLinkClass} onClick={handleCloseMenu}>
                                {copy.pages[page]}
                            </NavLink>
                        ))}
                    </div>
                    <div className="lg:justify-self-end">
                        <NavActions />
                    </div>
                </div>
            </nav>
        </header>
    );
}
