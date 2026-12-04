import type { SkillsPageContent } from "../types/skillsPage";

export const SKILLS_PAGE: SkillsPageContent = {
    title: "Aptitudes técnicas",
    description: "Desarrollo interfaces y APIs con JavaScript. Estos son los proyectos donde puedes ver cómo trabajo y las herramientas que uso.",
    projectsTitle: "Tecnologías en proyectos",
    toolsTitle: "Herramientas y prácticas",
    workTitle: "Cómo trabajo",
    actions: {
        projects: { label: "Ver proyectos", to: "/proyectos" },
        contact: { label: "Contactar", to: "/sobre-mi#contacto" }
    }
};
