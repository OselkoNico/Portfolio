import type { Milestone } from "../types/milestone";

export const milestones: Milestone[] = [
    {
        title: "Desarrollador Full Stack en prácticas",
        subTitle: "Ddreamers",
        period: "Octubre 2026 – Actual",
        badge: "PRÁCTICAS",
        description: "Desarrollo y mantenimiento de USA-LO, una web internacional con productos, moneda e idioma adaptados a cada país. Trabajo por tickets en Jira dentro de un equipo, con revisión de código y seguimiento de un tutor, y uso Claude Code a diario con skills propias para documentar tickets, PRs y commits.",
        detail: { type: "tags", items: ["Jira", "Code review", "Claude Code"] }
    },
    {
        title: "Curso Superior FullStack Developer",
        subTitle: "Deusto Formación · 750 horas",
        period: "Febrero – Septiembre 2026",
        badge: "ACADÉMICO",
        description: "Formación especializada en desarrollo de aplicaciones web con proyectos prácticos: JavaScript, TypeScript, React, Angular, Node.js, Express, APIs REST, MySQL, MongoDB, Git y GitHub, testing y Docker/CI/CD.",
        detail: { type: "note", text: "Proyectos prácticos evaluados", icon: "badge-check" }
    },
    {
        title: "Maestro fontanero",
        subTitle: "F.J. Nicolás e Hijos S.L., Bilbao",
        period: "Julio 2015 – Octubre 2026",
        badge: "TÉCNICO",
        description: "Trato directo con clientes: diagnóstico de incidencias y explicación clara de las soluciones. Trabajo autónomo y coordinado con otros profesionales en cada fase de la obra, planificando según prioridad y plazos.",
        detail: { type: "note", text: "Diagnóstico • Trato con clientes • Planificación", icon: "brain-circuit" }
    },
    {
        title: "Grado Medio de Instalaciones Eléctricas",
        subTitle: "Jesuitak Politeknikoa, Bilbao",
        period: "2013 – 2015",
        badge: "ACADÉMICO",
        description: "Formación técnica en instalaciones eléctricas, la base del trabajo de diagnóstico que después llevé al software.",
        detail: { type: "note", text: "Base técnica", icon: "badge-check" }
    }
];
