import { Link, useLocation } from "react-router-dom";
import { LANGUAGE_NAMES } from "../../data/navigation";
import { useLanguage } from "../../hooks/useLanguage";
import { translatePath } from "../../utils/localizedRoutes";

export default function LanguageSwitcher({ onSelect }: { onSelect: () => void }) {
    const { pathname, search, hash } = useLocation();
    const target = useLanguage() === "es" ? "en" : "es";

    return (
        <Link
            to={{ pathname: translatePath(pathname, target), search, hash }}
            lang={target}
            hrefLang={target}
            aria-label={LANGUAGE_NAMES[target]}
            onClick={onSelect}
            className="inline-flex size-11 items-center justify-center font-medium hover:text-cyan-400"
        >
            {target.toUpperCase()}
        </Link>
    );
}
