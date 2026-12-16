import type { Localized } from "../types/language";
import type { SkillsPageContent } from "../types/skillsPage";

export const SKILLS_PAGE: Localized<SkillsPageContent> = {
    es: {
        summary: { title: "Tecnologías", linkLabel: "Cómo las utilizo" },
        title: "Cómo trabajo",
        description: "Cuatro decisiones de mis proyectos explican cómo uso estas herramientas.",
        toolsTitle: "Herramientas y prácticas",
        workTitle: "Organización y trabajo en equipo",
        learningTitle: "En formación",
        projectsLabel: "Ver proyectos"
    },
    en: {
        summary: { title: "Technologies", linkLabel: "How I use them" },
        title: "How I work",
        description: "Four decisions from my projects show how I use these tools.",
        toolsTitle: "Tools and practices",
        workTitle: "Planning and teamwork",
        learningTitle: "Currently learning",
        projectsLabel: "View projects"
    }
};
