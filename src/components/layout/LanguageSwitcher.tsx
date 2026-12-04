import { Link, useLocation } from "react-router-dom";
import { LANGUAGE_NAMES, NAVIGATION } from "../../data/navigation";
import { LANGUAGES } from "../../data/routes";
import { useLanguage } from "../../hooks/useLanguage";
import { translatePath } from "../../utils/localizedRoutes";

export default function LanguageSwitcher({ onSelect }: { onSelect: () => void }) {
    const language = useLanguage();
    const { pathname, search, hash } = useLocation();

    return (
        <div role="group" aria-label={NAVIGATION[language].language} className="flex shrink-0 items-center rounded-full border border-slate-800 bg-slate-900 p-0.5">
            {LANGUAGES.map((option) => (
                <Link
                    key={option}
                    to={{ pathname: translatePath(pathname, option), search, hash }}
                    lang={option}
                    hrefLang={option}
                    aria-label={LANGUAGE_NAMES[option]}
                    aria-current={language === option ? "page" : undefined}
                    onClick={onSelect}
                    className="flex min-h-11 min-w-11 items-center justify-center rounded-full text-sm text-slate-300 hover:bg-slate-800 hover:text-white aria-[current=page]:bg-slate-700 aria-[current=page]:font-bold aria-[current=page]:text-white"
                >
                    {option.toUpperCase()}
                </Link>
            ))}
        </div>
    );
}
