import { PAGE_IDS, PAGE_PATHS } from "../data/routes";
import type { Language, PageId } from "../types/language";

const ENGLISH_PREFIX = /^\/en(?=\/|$)/i;
const TRAILING_SLASHES = /\/+$/;
const LEADING_SLASHES = /^\/+/;

export function getRouteLanguage(pathname: string): Language {
    return ENGLISH_PREFIX.test(pathname) ? "en" : "es";
}

export function getPageId(pathname: string, language: Language): PageId | undefined {
    const normalizedPath = pathname.replace(TRAILING_SLASHES, "").toLowerCase() || "/";
    return PAGE_IDS.find((page) => PAGE_PATHS[language][page] === normalizedPath);
}

export function translatePath(pathname: string, targetLanguage: Language): string {
    const currentLanguage = getRouteLanguage(pathname);
    const page = getPageId(pathname, currentLanguage);

    if (page) return PAGE_PATHS[targetLanguage][page];
    if (currentLanguage === targetLanguage) return pathname.replace(LEADING_SLASHES, "/");
    if (targetLanguage === "en") return `${PAGE_PATHS.en.home}${pathname}`;

    const spanishPath = pathname.replace(ENGLISH_PREFIX, "").replace(LEADING_SLASHES, "/");
    return ENGLISH_PREFIX.test(spanishPath) ? PAGE_PATHS.es.home : spanishPath;
}
