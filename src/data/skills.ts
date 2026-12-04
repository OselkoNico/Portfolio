import type { SkillCategory } from "../types/skill";

export const skillCategories: SkillCategory[] = [
    {
        id: "lenguajes",
        filterLabel: "Lenguajes",
        title: "Lenguajes Núcleo",
        icon: "globe-code",
        skills: [
            {
                id: "javascript",
                icon: { source: "brand", name: "javascript" },
                title: "JavaScript (ES6+)",
                description: "Uso JavaScript para escribir la lógica de aplicaciones web y trabajar con operaciones asíncronas.",
                subSkills: ["JavaScript ES6+", "Async/await", "Promesas"]
            },
            {
                id: "typescript",
                icon: { source: "brand", name: "typescript" },
                title: "TypeScript",
                description: "Uso interfaces y uniones para tipar los datos que pasan entre componentes y las respuestas de las APIs.",
                subSkills: ["Interfaces", "Uniones de tipos", "Tipos de datos"]
            },
        ]
    },
    {
        id: "frontend",
        filterLabel: "Frontend",
        title: "Frontend y arquitectura de interfaces",
        icon: "monitor-pc",
        skills: [
            {
                id: "angular",
                icon: { source: "brand", name: "angular" },
                title: "Angular",
                description: "En Gestión de Proveedores usé componentes independientes, formularios reactivos y un interceptor para enviar el token JWT.",
                subSkills: ["Componentes independientes", "Formularios reactivos", "Interceptores"]
            },
            {
                id: "react-vite",
                icon: { source: "brand", name: "react" },
                title: "React & Vite",
                description: "Construí la interfaz de Gestión de Pacientes con React y Vite. Separé la lógica de pacientes en un hook propio y las peticiones HTTP en un servicio.",
                subSkills: ["Hooks propios", "Vite", "Servicios HTTP"]
            },
            {
                id: "rxjs",
                icon: { source: "brand", name: "rxjs" },
                title: "RxJS",
                description: "Usé RxJS en Gestión de Proveedores para esperar a que el usuario deje de escribir antes de lanzar una búsqueda.",
                subSkills: ["Observables", "Operadores", "Búsqueda con antirrebote"]
            },
            {
                id: "redux-context",
                icon: { source: "brand", name: "redux" },
                title: "Redux & Context",
                description: "Conozco Redux por la formación. Sigo practicando cómo compartir estado entre componentes de React.",
                subSkills: ["Estado compartido", "Redux"]
            },
            {
                id: "html5",
                icon: { source: "brand", name: "html" },
                title: "HTML5 Semántico & Tailwind CSS",
                description: "Uso HTML semántico y Tailwind CSS para adaptar la interfaz de este portfolio a móvil y escritorio.",
                subSkills: ["HTML semántico", "Tailwind CSS", "Diseño adaptable"]

            }
        ]
    },
    {
        id: "backend",
        filterLabel: "Backend y API",
        title: "Backend y arquitectura",
        icon: "server",
        skills: [
            {
                id: "nodejs",
                icon: { source: "brand", name: "node.js" },
                title: "Node.js",
                description: "Uso Node.js para crear APIs REST con Express y conectarlas a MySQL o MongoDB."
            },
            {
                id: "express",
                icon: { source: "brand", name: "express" },
                title: "Express",
                description: "En mis APIs separo las rutas de la validación y la lógica de cada operación. En la API de suministros centralicé el manejo de errores.",
                focus: "Middleware"
            },
            {
                id: "api-restful",
                icon: { source: "generic", name: "network" },
                title: "APIs RESTful",
                description: "Diseño rutas para dar de alta, consultar, actualizar y eliminar registros. Valido los datos y devuelvo un código HTTP según el resultado.",
                focus: "Diseño de API"
            },
            {
                id: "jwt-auth",
                icon: { source: "generic", name: "key-round" },
                title: "Autenticación con JWT",
                description: "En la API de Proveedores usé JWT para el inicio de sesión, bcrypt para proteger las contraseñas y roles para controlar los permisos.",
                focus: "Permisos por rol"
            }
        ]
    },
    {
        id: "bases-de-datos",
        filterLabel: "Bases de datos",
        title: "Persistencia y bases de datos",
        icon: "database",
        skills: [
            {
                id: "mysql",
                icon: { source: "brand", name: "mysql" },
                title: "MySQL",
                description: "En Gestión de Proveedores usé MySQL para guardar usuarios y proveedores, y para consultar el catálogo con búsqueda y paginación.",
                badge: "RELACIONAL"
            },
            {
                id: "mongodb",
                icon: { source: "brand", name: "mongodb" },
                title: "MongoDB",
                description: "Uso MongoDB para guardar el catálogo de la API de suministros. Cada artículo se consulta mediante su SKU.",
                badge: "NOSQL"
            },
            {
                id: "mongoose",
                icon: { source: "brand", name: "mongoose" },
                title: "Mongoose",
                description: "Definí el esquema de artículos y sus reglas de validación con Mongoose en la API de suministros.",
                badge: "ODM",
                focus: "Validación de esquemas"
            }
        ]
    },
    {
        id: "testing-devops",
        filterLabel: "Pruebas y DevOps",
        title: "Pruebas, DevOps y herramientas",
        icon: "robot-arm",
        skills: [
            {
                id: "vitest-supertest",
                icon: { source: "brand", name: "vitest" },
                title: "Vitest & Supertest",
                description: "Uso Vitest y Supertest para comprobar las respuestas HTTP de las APIs de Gestión de Proveedores y Gestión de Pacientes.",
                subSkills: ["Vitest", "Peticiones HTTP", "Códigos de estado"]
            },
            {
                id: "jest-cypress",
                icon: { source: "brand", name: "jest" },
                title: "Jest & Cypress",
                description: "Vi Jest y Cypress durante la formación para escribir pruebas automatizadas.",
                subSkills: ["Jest", "Pruebas de navegador con Cypress"]
            },
            {
                id: "git-github",
                icon: { source: "brand", name: "git" },
                title: "Git & GitHub",
                description: "Uso Git y GitHub para organizar cambios en ramas y abrir pull requests. En las prácticas participo en revisiones de código.",
                badge: "CONTROL DE VERSIONES",
                subSkills: ["Ramas", "Pull requests", "Revisión de código"]
            },
            {
                id: "github-actions",
                icon: { source: "brand", name: "github-actions" },
                title: "GitHub Actions",
                description: "Configuré GitHub Actions en la API de Proveedores para ejecutar las pruebas con cada push y pull request.",
                subSkills: ["Flujos en YAML", "Pruebas automatizadas"]
            },
            {
                id: "docker",
                icon: { source: "brand", name: "docker" },
                title: "Docker",
                description: "Trabajé con Dockerfile y Docker Compose durante la formación.",
                badge: "CONTENEDORES",
                subSkills: ["Dockerfile", "Docker Compose"]
            }
        ]
    },
    {
        id: "ia",
        title: "IA aplicada al desarrollo",
        filterLabel: "IA aplicada",
        icon: "sparkles",
        skills: [
            {
                id: "claude-code",
                icon: { source: "generic", name: "network" },
                title: "Asistentes de código",
                description: "Uso Claude Code y Codex para desarrollar, depurar y documentar, y Orca para coordinar tareas. He creado skills propias para automatizar la documentación de tickets, pull requests y commits, y reviso el código antes de integrarlo.",
                subSkills: ["Skills propias", "Documentación de PRs", "Revisión de código"]
            },
            {
                id: "llm-agentes",
                icon: { source: "generic", name: "bot" },
                title: "LLM y agentes",
                description: "Estoy aprendiendo cómo funcionan los modelos de lenguaje y los agentes, y cómo integrarlos en aplicaciones web.",
                subSkills: ["LLM", "Agentes", "Integración web"]
            },
            {
                id: "prompt-engineering",
                icon: { source: "generic", name: "message-square-code" },
                title: "Prompt engineering",
                description: "Redacto instrucciones claras y con contexto para que la IA trabaje dentro del alcance de cada tarea, y reviso siempre lo que produce.",
                subSkills: ["Contexto", "Instrucciones", "Revisión"]
            }
        ]
    }
];
