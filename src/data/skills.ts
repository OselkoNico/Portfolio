import type { SkillCategory, SkillProof } from "../types/skill";
import { PROJECT_REPOSITORIES } from "./projects";

const PUBLIC_SKILL_URL: string | undefined = undefined;

export const skillProofs: SkillProof[] = [
    {
        title: "Angular",
        description: "Formularios reactivos e interceptor para adjuntar el token de sesión.",
        link: { label: "Gestión de Proveedores", url: PROJECT_REPOSITORIES.suppliers }
    },
    {
        title: "React",
        description: "Formulario de pacientes, estado en un hook y peticiones en un servicio HTTP.",
        link: { label: "Gestión de Pacientes", url: PROJECT_REPOSITORIES.patients }
    },
    {
        title: "Node.js y Express",
        description: "API de catálogo con validación y un único middleware para responder a los errores.",
        link: { label: "API de Suministros", url: PROJECT_REPOSITORIES.supplies }
    }
];

export const skillCategories: SkillCategory[] = [
    {
        title: "Lenguajes e interfaz",
        skills: [
            { title: "JavaScript", description: "Promesas y async/await." },
            { title: "TypeScript", description: "Uso a diario interfaces y uniones de tipos." },
            { title: "HTML y Tailwind CSS", description: "Interfaz de este portfolio." },
            { title: "RxJS", description: "La búsqueda de proveedores espera a que el usuario deje de escribir." },
            { title: "Redux y Context", description: "Redux durante la formación. Sigo practicando el estado compartido en React." }
        ]
    },
    {
        title: "Datos y APIs",
        skills: [
            {
                title: "MySQL",
                description: "Usuarios y catálogo en la",
                link: { label: "API de Proveedores", url: PROJECT_REPOSITORIES.suppliersApi }
            },
            { title: "MongoDB y Mongoose", description: "Catálogo de suministros, esquemas y consulta por SKU." },
            { title: "APIs REST", description: "Altas, consultas, cambios y bajas con códigos HTTP." },
            { title: "JWT y bcrypt", description: "Sesiones, permisos por rol y protección de contraseñas en Proveedores." }
        ]
    },
    {
        title: "Pruebas y herramientas",
        skills: [
            { title: "Vitest y Supertest", description: "Pruebas de las APIs de Proveedores y Pacientes." },
            { title: "Git y GitHub", description: "Ramas, pull requests y revisión de código." },
            { title: "GitHub Actions", description: "Ejecuta las pruebas de la API de Proveedores en cada push y pull request." },
            { title: "Jest y Cypress", description: "Pruebas automatizadas durante la formación." },
            { title: "Docker", description: "Dockerfile y Docker Compose durante la formación." }
        ]
    },
    {
        title: "IA aplicada al desarrollo",
        skills: [
            { title: "Claude Code y Codex", description: "Uso Claude Code a diario y también trabajo con Codex en el portfolio." },
            { title: "Instrucciones para IA", description: "Delimito cada tarea, doy contexto y reviso los cambios." },
            {
                title: "Skills propias",
                description: "Automatizo la documentación de tickets, pull requests y commits.",
                link: { label: "Ver skill", url: PUBLIC_SKILL_URL }
            },
            { title: "LLM y agentes", description: "Estudio cómo funcionan y cómo integrarlos en aplicaciones web." }
        ]
    }
];
