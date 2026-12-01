import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import { CircleDot, Menu, X } from "lucide-react";
import NavActions from "./NavActions";
import { navigation, AVAILABILITY_STATUS } from "../../data/navigation";

function getDesktopLinkClass({ isActive }: { isActive: boolean }) {
    return isActive
        ? "text-slate-950 bg-cyan-400 font-medium rounded-full px-4 py-2"
        : "text-slate-400 hover:text-white rounded-full px-4 py-2 transition-colors";
}

function getMobileLinkClass({ isActive }: { isActive: boolean }) {
    return isActive
        ? "text-slate-950 bg-cyan-400 font-medium rounded-lg px-4 py-3"
        : "text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg px-4 py-3 transition-colors";
}

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return(
        <header className="bg-night-deep">
            <nav aria-label="Principal" className="flex justify-between items-center gap-4 px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex items-center gap-4 min-w-0">
                    <Link to="/" className="flex items-center gap-2 min-w-0" onClick={() => setIsMenuOpen(false)}>
                        <CircleDot size={20} className="shrink-0" aria-hidden="true" />
                        <span className="text-base sm:text-xl font-bold text-white truncate">Osel F. Nicolás Benitez</span>
                    </Link>

                    <span className="hidden sm:flex items-center gap-2 shrink-0 text-xs font-medium text-cyan-400 bg-cyan-400/10 border border-cyan-400/30 rounded-full px-3 py-1">
                        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" aria-hidden="true"></span>
                        {AVAILABILITY_STATUS}
                    </span>
                </div>

                <div className="hidden xl:flex items-center gap-1 p-1 bg-slate-800/50 border border-slate-800 rounded-full">
                    {navigation.map((item) => (
                        <NavLink key={item.path} to={item.path} className={getDesktopLinkClass}>
                            {item.label}
                        </NavLink>
                    ))}
                </div>

                <div className="hidden xl:block">
                    <NavActions />
                </div>

                <button
                    type="button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="xl:hidden shrink-0 p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-menu"
                    aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                >
                    {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
                </button>
            </nav>

            {isMenuOpen && (
                <div id="mobile-menu" className="xl:hidden flex flex-col gap-4 px-4 sm:px-6 lg:px-8 pb-6 border-b border-slate-800">
                    <div className="flex flex-col gap-1">
                        {navigation.map((item) => (
                            <NavLink key={item.path} to={item.path} className={getMobileLinkClass} onClick={() => setIsMenuOpen(false)}>
                                {item.label}
                            </NavLink>
                        ))}
                    </div>
                    <NavActions />
                </div>
            )}
        </header>
    );
}
