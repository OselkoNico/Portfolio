import type { Language, Localized, PageId } from "../types/language";

import { CONTACT_PATHS } from "./home";
import { CHALK_PATHS } from "./chalkTeacher";

export const LANGUAGES: Language[] = ["es", "en"];
export const NAV_PAGE_IDS: PageId[] = ["home", "projects", "about", "contact"];

export const PAGE_IDS: PageId[] = [...NAV_PAGE_IDS, "skills", "chalkTeacher"];

export const PAGE_PATHS: Localized<Record<PageId, string>> = {
    es: { home: "/", projects: "/proyectos", skills: "/aptitudes", about: "/sobre-mi", contact: CONTACT_PATHS.es, chalkTeacher: CHALK_PATHS.es },
    en: { home: "/en", projects: "/en/projects", skills: "/en/skills", about: "/en/about", contact: CONTACT_PATHS.en, chalkTeacher: CHALK_PATHS.en }
};

export const CONTACT_HASH = "#contacto";
