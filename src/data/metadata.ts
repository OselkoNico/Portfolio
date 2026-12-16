import type { Localized, PageId } from "../types/language";
import { SITE_NAME } from "./contact";
import { CHALK_PROJECT } from "./projects";
import { ABOUT_PAGE } from "./aboutPage";
import { HERO } from "./hero";
import { NAVIGATION } from "./navigation";
import { NOT_FOUND } from "./notFound";
import { PROJECTS_PAGE } from "./projectsPage";
import { SKILLS_PAGE } from "./skillsPage";

export const SITE_ORIGIN = "https://portfolio-oselko.vercel.app";

export const SOCIAL_COPY: Localized<{ locale: string; imageAlt: string }> = {
    es: { locale: "es_ES", imageAlt: `Retrato de ${SITE_NAME}` },
    en: { locale: "en_GB", imageAlt: `Portrait of ${SITE_NAME}` }
};

export const PAGE_METADATA: Localized<Record<PageId | "notFound", { title: string; description: string }>> = {
    es: {
        home: { title: HERO.es.subtitle, description: `${SITE_NAME}, desarrollador Full Stack junior. Desarrollo aplicaciones web y ChalkTeacher, un orquestador de agentes de IA.` },
        chalkTeacher: { title: CHALK_PROJECT.es.title, description: CHALK_PROJECT.es.listing.description },
        projects: { title: NAVIGATION.es.pages.projects, description: PROJECTS_PAGE.es.description },
        skills: { title: NAVIGATION.es.pages.skills, description: SKILLS_PAGE.es.description },
        contact: { title: NAVIGATION.es.pages.contact, description: ABOUT_PAGE.es.availability.description },
        about: { title: NAVIGATION.es.pages.about, description: ABOUT_PAGE.es.story.paragraphs[0] },
        notFound: { title: NOT_FOUND.es.title, description: NOT_FOUND.es.description }
    },
    en: {
        home: { title: HERO.en.subtitle, description: `${SITE_NAME}, junior full-stack developer. I build web apps and ChalkTeacher, an AI agent orchestrator.` },
        chalkTeacher: { title: CHALK_PROJECT.en.title, description: CHALK_PROJECT.en.listing.description },
        projects: { title: NAVIGATION.en.pages.projects, description: PROJECTS_PAGE.en.description },
        skills: { title: NAVIGATION.en.pages.skills, description: SKILLS_PAGE.en.description },
        contact: { title: NAVIGATION.en.pages.contact, description: ABOUT_PAGE.en.availability.description },
        about: { title: NAVIGATION.en.pages.about, description: ABOUT_PAGE.en.story.paragraphs[0] },
        notFound: { title: NOT_FOUND.en.title, description: NOT_FOUND.en.description }
    }
};
