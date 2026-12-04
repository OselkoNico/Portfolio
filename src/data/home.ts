import type { Localized } from "../types/language";
import type { HomeContent } from "../types/home";

export const HOME: Localized<HomeContent> = {
    es: {
        featuredProjects: {
            eyebrow: "PROYECTOS",
            title: "Proyectos seleccionados",
            linkLabel: "Ver todos los proyectos",
            banner: {
                title: "¿Quieres ver el código completo?",
                description: "Revisa el código, los tests y los README en GitHub.",
                buttonLabel: "Ver repositorios en GitHub"
            }
        },
        specialities: {
            eyebrow: "STACK Y CAPACIDADES",
            title: "Especialidades",
            description: "Lo que he trabajado en la formación, en mis proyectos y en las prácticas: del frontend a la API y la base de datos."
        },
        contact: {
            eyebrow: "CONTACTO DIRECTO",
            title: "¿Buscas un desarrollador junior con ganas de aprender y resolver?",
            description: "Estoy abierto a entrevistas técnicas y pruebas de código, en Bizkaia o en remoto.",
            emailLabel: "Iniciar conversación",
            copyLabels: {
                idle: "Copiar email",
                copied: "Email copiado",
                error: "No se pudo copiar"
            }
        }
    },
    en: {
        featuredProjects: {
            eyebrow: "PROJECTS",
            title: "Selected projects",
            linkLabel: "View all projects",
            banner: {
                title: "Want to explore the code?",
                description: "Explore the code, tests and READMEs on GitHub.",
                buttonLabel: "View repositories on GitHub"
            }
        },
        specialities: {
            eyebrow: "TECH STACK AND SKILLS",
            title: "Specialties",
            description: "What I’ve worked on during training, personal projects and my internship, from frontends to APIs and databases."
        },
        contact: {
            eyebrow: "GET IN TOUCH",
            title: "Looking for a junior developer who enjoys learning and solving problems?",
            description: "I’m open to technical interviews and coding assessments, in Bizkaia or remotely.",
            emailLabel: "Send an email",
            copyLabels: {
                idle: "Copy email address",
                copied: "Email address copied",
                error: "Could not copy"
            }
        }
    }
};
