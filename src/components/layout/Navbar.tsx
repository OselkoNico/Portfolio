import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import { CircleDot, Menu, X } from "lucide-react";
import NavActions from "./NavActions";
import { navigation, AVAILABILITY_STATUS } from "../../data/navigation";

function getNavLinkClass({ isActive }: { isActive: boolean }) {
    const stateClass = isActive
        ? "text-slate-950 bg-cyan-400 font-medium"
        : "text-slate-300 hover:text-white hover:bg-slate-800";
    return `flex min-h-11 min-w-11 items-center whitespace-nowrap rounded-lg px-4 py-2 transition-colors lg:rounded-full ${stateClass}`;
}

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuClass = isMenuOpen ? "flex" : "hidden";

    return(
        <header className="bg-night-deep">
            <nav aria-label="Principal" className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto_auto] xl:px-8">
                <div className="flex items-center gap-4 min-w-0">
                    <Link to="/" className="flex min-h-11 min-w-11 items-center gap-2" onClick={() => setIsMenuOpen(false)}>
                        <CircleDot size={20} className="shrink-0" aria-hidden="true" />
                        <span className="text-base sm:text-xl font-bold text-white truncate">Osel F. Nicolás Benitez</span>
                    </Link>

                    <span className="hidden sm:flex lg:hidden items-center gap-2 shrink-0 text-xs font-medium text-cyan-400 bg-cyan-400/10 border border-cyan-400/30 rounded-full px-3 py-1">
                        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" aria-hidden="true"></span>
                        {AVAILABILITY_STATUS}
                    </span>
                </div>

                <button
                    type="button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="flex size-11 items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer lg:hidden"
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-menu"
                    aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                >
                    {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
                </button>
                <div id="mobile-menu" className={`col-span-2 flex-col gap-4 pb-2 lg:contents ${menuClass}`}>
                    <div className="flex flex-col gap-1 lg:flex-row lg:rounded-full lg:border lg:border-slate-800 lg:bg-slate-800/50 lg:p-1">
                        {navigation.map((item) => (
                            <NavLink key={item.path} to={item.path} className={getNavLinkClass} onClick={() => setIsMenuOpen(false)}>
                                {item.label}
                            </NavLink>
                        ))}
                    </div>
                    <NavActions />
                </div>
            </nav>
        </header>
    );
}
