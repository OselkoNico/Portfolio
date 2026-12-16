import type { Localized } from "../types/language";
import type { Milestone } from "../types/milestone";

export const milestones: Localized<Milestone[]> = {
    es: [
        {
            title: "Desarrollador Full Stack en prácticas",
            subTitle: "Ddreamers",
            period: "Octubre de 2026 — Actualidad",
            isCurrent: true,
            description: "Trabajo en USA-LO, una tienda online que adapta el catálogo, la moneda y el idioma a cada país. Desarrollo funcionalidades, resuelvo incidencias y reviso los cambios con el equipo."
        },
        {
            title: "Curso Superior FullStack Developer",
            subTitle: "Deusto Formación · 750 horas",
            period: "Febrero a septiembre de 2026",
            description: "Desarrollé proyectos prácticos con Angular, React, Node.js y bases de datos."
        },
        {
            title: "Maestro fontanero",
            subTitle: "F.J. Nicolás e Hijos S.L., Bilbao",
            period: "Julio de 2015 a octubre de 2026",
            description: "Coordiné el trabajo en obra con otros profesionales y organicé las intervenciones por prioridad y plazo."
        },
        {
            title: "Grado Medio de Instalaciones Eléctricas",
            subTitle: "Jesuitak Politeknikoa, Bilbao",
            period: "2013 a 2015"
        }
    ],
    en: [
        {
            title: "Full-stack developer intern",
            subTitle: "Ddreamers",
            period: "October 2026 — Present",
            isCurrent: true,
            description: "I work on USA-LO, an online shop with country-specific catalogues, currencies and languages. I build features, fix issues and review changes with my team."
        },
        {
            title: "Advanced Full Stack Development course",
            subTitle: "Deusto Formación · 750 hours",
            period: "February to September 2026",
            description: "I built hands-on projects with Angular, React, Node.js and databases."
        },
        {
            title: "Master plumber",
            subTitle: "F.J. Nicolás e Hijos S.L., Bilbao",
            period: "July 2015 to October 2026",
            description: "I coordinated on-site work with other trades and scheduled jobs by priority and deadline."
        },
        {
            title: "Intermediate vocational qualification in electrical installations",
            subTitle: "Jesuitak Politeknikoa, Bilbao",
            period: "2013 to 2015"
        }
    ]
};
