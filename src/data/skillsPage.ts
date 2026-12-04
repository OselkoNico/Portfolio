import type { Localized } from "../types/language";
import type { SkillsPageContent } from "../types/skillsPage";

export const SKILLS_PAGE: Localized<SkillsPageContent> = {
    es: {
        title: "Aptitudes técnicas",
        description: "Desarrollo interfaces y APIs con JavaScript. Estos son los proyectos donde puedes ver cómo trabajo y las herramientas que uso.",
        projectsTitle: "Tecnologías en proyectos",
        toolsTitle: "Herramientas y prácticas",
        workTitle: "Cómo trabajo",
        actions: {
            projects: "Ver proyectos",
            contact: "Contactar"
        }
    },
    en: {
        title: "Technical skills",
        description: "I build interfaces and APIs with JavaScript. These projects show how I work and which tools I use.",
        projectsTitle: "Technologies in my projects",
        toolsTitle: "Tools and practices",
        workTitle: "How I work",
        actions: {
            projects: "View projects",
            contact: "Get in touch"
        }
    }
};
