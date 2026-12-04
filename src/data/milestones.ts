import type { Localized } from "../types/language";
import type { Milestone } from "../types/milestone";

export const milestones: Localized<Milestone[]> = {
    es: [
        {
            title: "Desarrollador Full Stack en prácticas",
            subTitle: "Ddreamers",
            period: "Desde octubre de 2026",
            isCurrent: true,
            description: "Desarrollo y mantengo USA-LO, una tienda en línea con catálogo, moneda e idioma por país. Trabajo con tickets en Jira y revisiones de código."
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
            period: "Since October 2026",
            isCurrent: true,
            description: "I develop and maintain USA-LO, an online shop with country-specific catalogues, currencies and languages. I work with Jira tickets and code reviews."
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
