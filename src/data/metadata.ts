import type { Localized, PageId } from "../types/language";
import { ABOUT_PAGE } from "./aboutPage";
import { HERO } from "./hero";
import { NAVIGATION } from "./navigation";
import { NOT_FOUND } from "./notFound";
import { PROJECTS_PAGE } from "./projectsPage";
import { SKILLS_PAGE } from "./skillsPage";

export const SITE_ORIGIN = "https://portfolio-oselko.vercel.app";
export const SITE_ROLE: Localized<string> = { es: "Desarrollador Full Stack", en: "Full-stack developer" };

export const SOCIAL_COPY: Localized<{ locale: string; imageAlt: string }> = {
    es: { locale: "es_ES", imageAlt: `Retrato de ${HERO.es.name}` },
    en: { locale: "en_GB", imageAlt: `Portrait of ${HERO.en.name}` }
};

export const PAGE_METADATA: Localized<Record<PageId | "notFound", { title: string; description: string }>> = {
    es: {
        home: { title: SITE_ROLE.es, description: `${HERO.es.name}, desarrollador Full Stack junior. Trabajo con Claude Code, Codex y Orca.` },
        projects: { title: NAVIGATION.es.pages.projects, description: PROJECTS_PAGE.es.description },
        skills: { title: NAVIGATION.es.pages.skills, description: SKILLS_PAGE.es.description },
        about: { title: NAVIGATION.es.pages.about, description: ABOUT_PAGE.es.header.description },
        notFound: { title: NOT_FOUND.es.title, description: NOT_FOUND.es.description }
    },
    en: {
        home: { title: SITE_ROLE.en, description: `${HERO.en.name}, junior full-stack developer. I work with Claude Code, Codex and Orca.` },
        projects: { title: NAVIGATION.en.pages.projects, description: PROJECTS_PAGE.en.description },
        skills: { title: NAVIGATION.en.pages.skills, description: SKILLS_PAGE.en.description },
        about: { title: NAVIGATION.en.pages.about, description: ABOUT_PAGE.en.header.description },
        notFound: { title: NOT_FOUND.en.title, description: NOT_FOUND.en.description }
    }
};
