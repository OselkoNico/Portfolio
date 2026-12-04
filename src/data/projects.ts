import type { Localized } from "../types/language";
import type { Project } from "../types/project";
import proveedores640 from "../assets/projects/gestion-proveedores-640.webp?no-inline";
import proveedores1280 from "../assets/projects/gestion-proveedores-1280.webp?no-inline";
import pacientes640 from "../assets/projects/gestion-pacientes-640.webp?no-inline";
import pacientes1280 from "../assets/projects/gestion-pacientes-1280.webp?no-inline";
import suministros640 from "../assets/projects/gestion-suministros-api-640.webp?no-inline";
import suministros1280 from "../assets/projects/gestion-suministros-api-1280.webp?no-inline";
import java640 from "../assets/projects/aprendiendo-java-640.webp?no-inline";
import java1280 from "../assets/projects/aprendiendo-java-1280.webp?no-inline";

export const PROJECT_REPOSITORIES = {
    suppliers: "https://github.com/OselkoNico/gestion-proveedores",
    suppliersApi: "https://github.com/OselkoNico/Angular-NodeJS-Backend",
    supplies: "https://github.com/OselkoNico/gestion-suministros-api",
    patients: "https://github.com/OselkoNico/gestion-pacientes",
    java: "https://github.com/OselkoNico/aprendiendo-java"
};

const SUPPLIERS = {
    id: "gestion-proveedores",
    title: "Gestión de Proveedores",
    description: "Catálogo de proveedores con frontend en Angular y API en Express y MySQL: inicio de sesión con JWT, permisos por rol, pruebas con Vitest y Supertest e integración continua con GitHub Actions.",
    tag: "FULL STACK • ANGULAR + EXPRESS",
    image: {
        src: proveedores640,
        srcSet: `${proveedores640} 640w, ${proveedores1280} 1280w`,
        width: 1280,
        height: 800,
        alt: "Listado de proveedores con buscador, paginación y botones de modificar y eliminar, visto como administrador"
    },
    category: ["Angular", "Full Stack"],
    tech: ["Angular", "TypeScript", "RxJS", "Node.js", "Express", "MySQL", "JWT", "bcrypt", "Vitest", "Supertest", "GitHub Actions"],
    listing: {
        kind: "full-stack",
        description: "Catálogo de proveedores con buscador, paginación y permisos de administración.",
        tech: ["Angular 21", "TypeScript", "RxJS", "Node.js", "Express", "MySQL"],
        details: [
            "Inicio de sesión con JWT. Solo el administrador crea, edita y elimina.",
            "La API filtra y pagina los resultados.",
            "GitHub Actions ejecuta las pruebas de la API con Vitest y Supertest."
        ],
        isFeatured: true,
        imageAlt: "Listado de proveedores con buscador y acciones de administración"
    },
    links: [
        {
            label: "Frontend (Angular)",
            listingLabel: "Código del frontend",
            listingAriaLabel: "Código del frontend de Gestión de Proveedores",
            url: PROJECT_REPOSITORIES.suppliers,
            icon: "github"
        },
        {
            label: "API (backend)",
            listingLabel: "Código de la API",
            listingAriaLabel: "Código de la API de Gestión de Proveedores",
            url: PROJECT_REPOSITORIES.suppliersApi,
            icon: "github"
        }
    ]
} satisfies Project;

const SUPPLIES = {
    id: "gestion-suministros-api",
    title: "API de gestión de suministros",
    description: "API REST para un catálogo de artículos de suministro industrial, identificados por SKU.",
    tag: "BACKEND • API REST",
    image: {
        src: suministros640,
        srcSet: `${suministros640} 640w, ${suministros1280} 1280w`,
        width: 1280,
        height: 800,
        alt: "Ilustración de cajas con códigos de barras conectadas a un servidor y a una base de datos documental"
    },
    category: ["Backend"],
    tech: ["Node.js", "Express", "MongoDB", "Mongoose", "dotenv"],
    listing: {
        kind: "backend",
        description: "API REST para consultar y modificar un catálogo de suministros industriales por código de artículo (SKU).",
        tech: ["Node.js", "Express", "MongoDB", "Mongoose"],
        details: [
            "Un middleware devuelve los errores en un formato JSON común.",
            "La API devuelve HTTP 409 si el SKU ya existe."
        ],
        imageAlt: ""
    },
    links: [{
        label: "Repositorio GitHub",
        listingLabel: "Código de Suministros",
        url: PROJECT_REPOSITORIES.supplies,
        icon: "github"
    }]
} satisfies Project;

const PATIENTS = {
    id: "gestion-pacientes",
    title: "Gestión de Pacientes",
    description: "Aplicación Full Stack para la gestión de pacientes, con validación tanto en servidor como en cliente.",
    tag: "FULL STACK • REACT + EXPRESS",
    image: {
        src: pacientes640,
        srcSet: `${pacientes640} 640w, ${pacientes1280} 1280w`,
        width: 1280,
        height: 800,
        alt: "Formulario de alta de pacientes y tabla con los pacientes registrados"
    },
    category: ["React", "Full Stack"],
    tech: ["React", "TypeScript", "Vite", "Express", "Vitest", "Testing Library", "Supertest"],
    listing: {
        kind: "full-stack",
        description: "Aplicación para registrar, consultar, editar y eliminar pacientes.",
        tech: ["React 19", "TypeScript", "Vite", "Express"],
        details: [
            "El formulario y la API aplican las mismas reglas de validación.",
            "Pruebas con Vitest, Supertest y Testing Library.",
            "Al reiniciar la API se borran los datos en memoria."
        ],
        imageAlt: "Formulario de alta de pacientes y tabla de pacientes registrados"
    },
    links: [{
        label: "Repositorio GitHub",
        listingLabel: "Código de Pacientes",
        url: PROJECT_REPOSITORIES.patients,
        icon: "github"
    }]
} satisfies Project;

const JAVA = {
    id: "aprendiendo-java",
    title: "Aprendiendo Java",
    tag: "EN CURSO • JAVA",
    image: {
        src: java640,
        srcSet: `${java640} 640w, ${java1280} 1280w`,
        width: 1280,
        height: 800,
        alt: "Cuaderno con apuntes de código junto a símbolos de Java y Spring conectados a un diagrama de módulos"
    },
    category: [],
    tech: ["Java", "Spring Boot"],
    description: "Plan de 24 semanas para pasar de TypeScript a Java y Spring Boot. Repositorio de aprendizaje, en curso.",
    listing: {
        kind: "learning",
        description: "Plan de 24 semanas. Empiezo por los fundamentos de Java y dejo Spring Boot para la segunda parte.",
        tech: [],
        details: [],
        imageAlt: ""
    },
    links: [{
        label: "Repositorio GitHub",
        listingLabel: "Ver plan de Java",
        url: PROJECT_REPOSITORIES.java,
        icon: "github"
    }]
} satisfies Project;

const SUPPLIERS_EN: Project = {
    ...SUPPLIERS,
    title: "Supplier Management",
    description: "Supplier catalogue with an Angular frontend and an Express and MySQL API. It includes JWT authentication, role-based permissions, Vitest and Supertest tests, and CI with GitHub Actions.",
    image: { ...SUPPLIERS.image, alt: "Supplier list with search, pagination and edit and delete controls in the admin view" },
    listing: {
        ...SUPPLIERS.listing,
        description: "Supplier catalogue with search, pagination and admin permissions.",
        details: [
            "JWT authentication. Only admins can create, edit and delete entries.",
            "The API filters and paginates results.",
            "GitHub Actions runs the API tests with Vitest and Supertest."
        ],
        imageAlt: "Supplier list with search and admin controls"
    },
    links: [
        { ...SUPPLIERS.links[0], listingLabel: "Frontend source code", listingAriaLabel: "Supplier Management frontend source code" },
        { ...SUPPLIERS.links[1], listingLabel: "API source code", listingAriaLabel: "Supplier Management API source code" }
    ]
};

const SUPPLIES_EN: Project = {
    ...SUPPLIES,
    title: "Industrial Supplies API",
    description: "REST API for a catalogue of industrial supplies identified by SKU.",
    tag: "BACKEND • REST API",
    image: { ...SUPPLIES.image, alt: "Illustration of barcoded boxes connected to a server and a document database" },
    listing: {
        ...SUPPLIES.listing,
        description: "REST API for querying and updating an industrial supplies catalogue by stock keeping unit (SKU).",
        details: [
            "A single middleware returns errors in a consistent JSON format.",
            "The API returns HTTP 409 if the SKU already exists."
        ]
    },
    links: [{ ...SUPPLIES.links[0], label: "GitHub repository", listingLabel: "Supplies API source code" }]
};

const PATIENTS_EN: Project = {
    ...PATIENTS,
    title: "Patient Management",
    description: "Full-stack patient management app with server-side and client-side validation.",
    image: { ...PATIENTS.image, alt: "Patient registration form and table of registered patients" },
    listing: {
        ...PATIENTS.listing,
        description: "App for registering, viewing, editing and deleting patient records.",
        details: [
            "The form and the API apply the same validation rules.",
            "Tests with Vitest, Supertest and Testing Library.",
            "Restarting the API clears the in-memory data."
        ],
        imageAlt: "Patient registration form and table of registered patients"
    },
    links: [{ ...PATIENTS.links[0], label: "GitHub repository", listingLabel: "Patient Management source code" }]
};

const JAVA_EN: Project = {
    ...JAVA,
    title: "Learning Java",
    tag: "IN PROGRESS • JAVA",
    description: "A 24-week plan to move from TypeScript to Java and Spring Boot. This learning repository is a work in progress.",
    image: { ...JAVA.image, alt: "Notebook with code notes beside Java and Spring symbols connected to a module diagram" },
    listing: {
        ...JAVA.listing,
        description: "A 24-week plan that starts with Java fundamentals and covers Spring Boot in the second half."
    },
    links: [{ ...JAVA.links[0], label: "GitHub repository", listingLabel: "View the Java study plan" }]
};

export const projects: Localized<Project[]> = {
    es: [SUPPLIERS, SUPPLIES, PATIENTS, JAVA],
    en: [SUPPLIERS_EN, SUPPLIES_EN, PATIENTS_EN, JAVA_EN]
};
