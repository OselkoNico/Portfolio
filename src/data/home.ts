import type { Localized } from "../types/language";
import type { HomeContent } from "../types/home";

export const CONTACT_PATHS: Localized<string> = { es: "/contacto", en: "/en/contact" };

export const HOME: Localized<HomeContent> = {
    es: {
        featuredProjects: { title: "Otros proyectos", linkLabel: "Ver todos" },
        about: {
            description: "Antes de dedicarme al desarrollo fui maestro fontanero en Bilbao. Todavía aplico lo que aprendí buscando el origen de una avería.",
            linkLabel: "Leer mi historia"
        },
        contact: {
            title: "¿Hablamos?",
            description: "Busco un puesto junior de desarrollo Full Stack o Frontend en Bizkaia o en remoto.",
            label: "Contactar"
        }
    },
    en: {
        featuredProjects: { title: "Other projects", linkLabel: "View all" },
        about: {
            description: "Before becoming a developer I was a master plumber in Bilbao. I still use what I learnt tracing faults back to their source.",
            linkLabel: "Read my story"
        },
        contact: {
            title: "Let’s talk.",
            description: "I’m looking for a junior full-stack or frontend role in Bizkaia or remotely.",
            label: "Get in touch"
        }
    }
};
