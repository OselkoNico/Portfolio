import type { Localized } from "../types/language";
import type { Speciality } from "../types/specialty";

export const specialties: Localized<Speciality[]> = {
    es: [
        {
            icon: "monitor-pc",
            label: "CAPA DE CLIENTE",
            title: "Interfaces web",
            description: "He creado interfaces con Angular y React en mis proyectos. En este portfolio uso TypeScript y Tailwind CSS.",
            tech: ["React", "Angular", "TypeScript", "Tailwind CSS"]
        },
        {
            icon: "server",
            label: "CAPA DE SERVIDOR",
            title: "Backend y APIs",
            description: "Construyo APIs REST con Node.js y Express. En Gestión de Proveedores trabajé el inicio de sesión con JWT y los permisos por rol.",
            tech: ["Node.js", "Express", "APIs REST", "JWT"]
        },
        {
            icon: "shield-check",
            label: "DATOS Y PRUEBAS",
            title: "Bases de datos y pruebas",
            description: "He usado MySQL en Gestión de Proveedores y MongoDB en la API de suministros. Pruebo APIs con Vitest y Supertest.",
            tech: ["MySQL", "MongoDB", "Vitest", "Supertest"]
        }
    ],
    en: [
        {
            icon: "monitor-pc",
            label: "CLIENT SIDE",
            title: "Web interfaces",
            description: "I’ve built interfaces with Angular and React in my projects. I use TypeScript and Tailwind CSS in this portfolio.",
            tech: ["React", "Angular", "TypeScript", "Tailwind CSS"]
        },
        {
            icon: "server",
            label: "SERVER SIDE",
            title: "Backend and APIs",
            description: "I build REST APIs with Node.js and Express. In Supplier Management, I worked on JWT authentication and role-based permissions.",
            tech: ["Node.js", "Express", "REST APIs", "JWT"]
        },
        {
            icon: "shield-check",
            label: "DATA AND TESTING",
            title: "Databases and testing",
            description: "I’ve used MySQL in Supplier Management and MongoDB in the Industrial Supplies API. I test APIs with Vitest and Supertest.",
            tech: ["MySQL", "MongoDB", "Vitest", "Supertest"]
        }
    ]
};
