import type { ProjectsPageContent } from "../types/projectsPage";
import type { ProjectFilter } from "../types/project";

export const PROJECT_FILTERS: ProjectFilter[] = ["Todos", "Angular", "React", "Backend", "Full Stack"];

export const PROJECTS_PAGE: ProjectsPageContent = {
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
};
