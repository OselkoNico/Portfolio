import type { Speciality } from "../types/specialty";

export const specialties: Speciality[] = [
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
];
