import type { Localized } from "../types/language";
import type { SkillCategory, SkillProof } from "../types/skill";
import { PROJECT_REPOSITORIES } from "./projects";

const PUBLIC_SKILL_URL: string | undefined = undefined;

const SKILL_PROOFS_ES: SkillProof[] = [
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

const SKILL_PROOFS_EN: SkillProof[] = [
    {
        title: "Angular",
        description: "Reactive forms and an interceptor that attaches the session token.",
        link: { label: "Supplier Management", url: PROJECT_REPOSITORIES.suppliers }
    },
    {
        title: "React",
        description: "Patient form, state managed in a hook and requests handled by an HTTP service.",
        link: { label: "Patient Management", url: PROJECT_REPOSITORIES.patients }
    },
    {
        title: "Node.js and Express",
        description: "Catalogue API with validation and a single middleware for error responses.",
        link: { label: "Industrial Supplies API", url: PROJECT_REPOSITORIES.supplies }
    }
];

const SKILL_CATEGORIES_ES: SkillCategory[] = [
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

const SKILL_CATEGORIES_EN: SkillCategory[] = [
    {
        title: "Languages and frontend",
        skills: [
            { title: "JavaScript", description: "Promises and async/await." },
            { title: "TypeScript", description: "I use interfaces and union types daily." },
            { title: "HTML and Tailwind CSS", description: "The interface for this portfolio." },
            { title: "RxJS", description: "Supplier search waits until the user stops typing." },
            { title: "Redux and Context", description: "I used Redux during training and continue to practise shared state in React." }
        ]
    },
    {
        title: "Data and APIs",
        skills: [
            {
                title: "MySQL",
                description: "Stores user and catalogue data for the",
                link: { label: "Supplier Management API", url: PROJECT_REPOSITORIES.suppliersApi }
            },
            { title: "MongoDB and Mongoose", description: "Supplies catalogue, schemas and lookups by SKU." },
            { title: "REST APIs", description: "Create, read, update and delete operations with HTTP status codes." },
            { title: "JWT and bcrypt", description: "Sessions, role-based permissions and password protection in Supplier Management." }
        ]
    },
    {
        title: "Testing and tools",
        skills: [
            { title: "Vitest and Supertest", description: "Tests for the Supplier Management and Patient Management APIs." },
            { title: "Git and GitHub", description: "Branches, pull requests and code review." },
            { title: "GitHub Actions", description: "Runs the Supplier Management API tests on every push and pull request." },
            { title: "Jest and Cypress", description: "Automated testing during training." },
            { title: "Docker", description: "Used Dockerfiles and Docker Compose during training." }
        ]
    },
    {
        title: "AI in software development",
        skills: [
            { title: "Claude Code and Codex", description: "I use Claude Code daily and also work with Codex on this portfolio." },
            { title: "Instructions for AI tools", description: "I define the scope of each task, provide context and review the changes." },
            {
                title: "Custom skills",
                description: "I automate documentation for tickets, pull requests and commits.",
                link: { label: "View skill", url: PUBLIC_SKILL_URL }
            },
            { title: "LLMs and agents", description: "I’m studying how they work and how to integrate them into web applications." }
        ]
    }
];

export const skillProofs: Localized<SkillProof[]> = { es: SKILL_PROOFS_ES, en: SKILL_PROOFS_EN };
export const skillCategories: Localized<SkillCategory[]> = { es: SKILL_CATEGORIES_ES, en: SKILL_CATEGORIES_EN };
