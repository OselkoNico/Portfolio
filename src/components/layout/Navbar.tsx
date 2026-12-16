import { NavLink, Link } from "react-router-dom";
import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import NavActions from "./NavActions";
import { NAVIGATION } from "../../data/navigation";
import { NAV_PAGE_IDS, PAGE_PATHS } from "../../data/routes";
import logo from "../../assets/osel.svg";
import { SITE_SHORT_NAME } from "../../data/contact";
import { useLanguage } from "../../hooks/useLanguage";

function getNavLinkClass({ isActive }: { isActive: boolean }) {
    const color = isActive ? "text-cyan-400" : "text-white hover:text-cyan-400";
    return `flex min-h-11 items-center font-medium transition-colors ${color}`;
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
            className="sticky top-0 z-40 bg-night"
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
            <nav aria-label={copy.primary} className="mx-auto grid max-w-[96rem] grid-cols-[1fr_auto_auto] items-center gap-x-2 px-[min(5%,4.8rem)] py-3 text-sm md:grid-cols-[1fr_auto_1fr]">
                <Link to={paths.home} aria-label={SITE_SHORT_NAME} className="flex min-h-11 w-fit items-center" onClick={handleCloseMenu}>
                    <img src={logo} className="w-16 sm:w-[77px]" width="77" height="27" alt="" />
                </Link>
                <NavActions onSelect={handleCloseMenu} />
                <button
                    ref={menuButtonRef}
                    type="button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="flex size-11 items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer md:hidden"
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-menu"
                    aria-label={isMenuOpen ? copy.closeMenu : copy.openMenu}
                >
                    {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
                </button>
                <div id="mobile-menu" className={`col-span-full flex-col md:col-span-1 md:col-start-2 md:row-start-1 md:flex md:flex-row md:gap-7 ${menuClass}`}>
                    {NAV_PAGE_IDS.map((page) => (
                        <NavLink key={page} to={paths[page]} end={page !== "projects"} className={getNavLinkClass} onClick={handleCloseMenu}>
                            {copy.pages[page]}
                        </NavLink>
                    ))}
                </div>
            </nav>
        </header>
    );
}
