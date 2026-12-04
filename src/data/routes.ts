import type { Language, Localized, PageId } from "../types/language";

export const LANGUAGES: Language[] = ["es", "en"];
export const PAGE_IDS: PageId[] = ["home", "projects", "skills", "about"];

export const PAGE_PATHS: Localized<Record<PageId, string>> = {
    es: { home: "/", projects: "/proyectos", skills: "/aptitudes", about: "/sobre-mi" },
    en: { home: "/en", projects: "/en/projects", skills: "/en/skills", about: "/en/about" }
};

export const CONTACT_HASH = "#contacto";
