import type { HomeContent } from "../types/home";

export const HOME: HomeContent = {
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
};
