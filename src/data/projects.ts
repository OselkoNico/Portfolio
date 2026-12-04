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

export const projects: Project[] = [
    {
        id: "gestion-proveedores",
        title: "Gestión de Proveedores",
        description: "Catálogo de proveedores con frontend en Angular y API en Express y MySQL: inicio de sesión con JWT, permisos por rol, pruebas con Vitest y Supertest e integración continua con GitHub Actions.",
        longDescription: "Catálogo de proveedores repartido en dos repositorios: un frontend en Angular 21 y una API REST en Node.js, Express y MySQL. Tiene inicio de sesión con JWT y permisos por rol: cualquier usuario consulta el listado y solo el administrador crea, modifica o elimina. El filtrado y la paginación se resuelven en el servidor, la búsqueda lleva antirrebote y un interceptor adjunta el token y gestiona su expiración. La API se prueba con Vitest y Supertest sin necesitar MySQL en marcha, y GitHub Actions ejecuta las pruebas en cada push y pull request.",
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
            kind: "Full Stack",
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
    },
    {
        id: "gestion-suministros-api",
        title: "API de gestión de suministros",
        description: "API REST para un catálogo de artículos de suministro industrial, identificados por SKU.",
        longDescription: "API REST para un catálogo de artículos de suministro industrial, con alta, consulta, actualización y baja de artículos identificados por su SKU en lugar del _id interno de MongoDB. Está hecha con Node.js, Express 5 y Mongoose, y el foco del proyecto es el manejo de errores: los controladores solo contienen el camino correcto, lanzan un error propio con código HTTP asociado y un único middleware lo traduce a una respuesta JSON coherente. Devuelve un 409 cuando el SKU ya existe. Los errores de validación devuelven además el detalle de cada campo.",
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
            kind: "Backend",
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
    },
    {
        id: "gestion-pacientes",
        title: "Gestión de Pacientes",
        description: "Aplicación Full Stack para la gestión de pacientes, con validación tanto en servidor como en cliente.",
        longDescription: "Aplicación full-stack para dar de alta, consultar, editar y eliminar pacientes, dividida en dos partes independientes: una API REST con Node.js y Express 5, y una SPA con React 19, TypeScript y Vite. Las mismas reglas de validación (DNI, código postal y teléfono) se aplican en el servidor y en el formulario, y el DNI, que es el identificador, no se puede modificar al editar. El estado y las operaciones CRUD viven en un hook propio, separados de los componentes, y el cliente HTTP en un servicio con Axios. Tiene tests en las dos partes: la API con Vitest y Supertest, y el frontend con Testing Library. Los datos se guardan en memoria, así que se pierden al reiniciar el servidor.",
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
            kind: "Full Stack",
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
    },
    {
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
        longDescription: "Sigo un plan de 24 semanas para aprender Java y Spring Boot. El repositorio recoge el plan, que empieza por los fundamentos de Java y reserva Spring Boot para la segunda parte.",
        listing: {
            kind: "Aprendizaje en curso",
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
    }
];
