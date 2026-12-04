import type { Localized } from "../types/language";
import type { ProjectsPageContent } from "../types/projectsPage";
import type { ProjectFilter, ProjectKind } from "../types/project";

export const ALL_PROJECTS_FILTER = "all";
export const PROJECT_FILTERS: ProjectFilter[] = [ALL_PROJECTS_FILTER, "Angular", "React", "Backend", "Full Stack"];

export const ALL_PROJECTS_LABEL: Localized<string> = { es: "Todos", en: "All" };

const SHARED_KIND_LABELS = { "full-stack": "Full Stack", backend: "Backend" };
export const PROJECT_KIND_LABELS: Localized<Record<ProjectKind, string>> = {
    es: { ...SHARED_KIND_LABELS, learning: "Aprendizaje en curso" },
    en: { ...SHARED_KIND_LABELS, learning: "Learning in progress" }
};

export const PROJECTS_PAGE: Localized<ProjectsPageContent> = {
    es: {
        title: "Proyectos",
        titleAccent: "destacados",
        description: "Aplicaciones web y APIs propias. Las fichas resumen qué hace cada proyecto y enlazan a su código en GitHub.",
        filterLabel: "Filtrar proyectos por categoría",
        moreTitle: "Más proyectos",
        resultsTitle: "Resultados",
        technologiesLabel: "Tecnologías",
        emptyMessage: "Todavía no hay proyectos en esta categoría.",
        singularResult: "1 proyecto",
        pluralResult: "proyectos"
    },
    en: {
        title: "Selected",
        titleAccent: "projects",
        description: "Web applications and APIs I’ve built. Each project explains what it does and links to its source code on GitHub.",
        filterLabel: "Filter projects by category",
        moreTitle: "More projects",
        resultsTitle: "Results",
        technologiesLabel: "Technologies",
        emptyMessage: "There are no projects in this category yet.",
        singularResult: "1 project",
        pluralResult: "projects"
    }
};
