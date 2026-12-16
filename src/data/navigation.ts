import { CHALK_NAME } from "./projects";
import type { Localized, PageId } from "../types/language";

export const NAVIGATION: Localized<{
    pages: Record<PageId, string>;
    primary: string;
    skip: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    backToTop: string;
}> = {
    es: {
        pages: { chalkTeacher: CHALK_NAME, home: "Inicio", projects: "Proyectos", skills: "Aptitudes", about: "Sobre mí", contact: "Contacto" },
        primary: "Principal",
        skip: "Saltar al contenido",
        openMenu: "Abrir menú",
        closeMenu: "Cerrar menú",
        language: "Idioma",
        backToTop: "Subir"
    },
    en: {
        pages: { chalkTeacher: CHALK_NAME, home: "Home", projects: "Projects", skills: "Skills", about: "About me", contact: "Contact" },
        primary: "Primary",
        skip: "Skip to content",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        language: "Language",
        backToTop: "Back to top"
    }
};

export const LANGUAGE_NAMES: Localized<string> = { es: "Español", en: "English" };
