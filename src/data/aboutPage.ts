import type { Localized } from "../types/language";
import type { AboutPageContent } from "../types/aboutPage";

export const ABOUT_PAGE: Localized<AboutPageContent> = {
    es: {
        header: {
            title: "Más de diez años resolviendo problemas.",
            description: "Ahora también con código."
        },
        story: {
            title: "Del oficio al software",
            linkLabel: "Conocer ChalkTeacher",
            paragraphs: [
                "Durante más de diez años trabajé como maestro fontanero en Bilbao. Cuando llegaba a una avería, lo primero era entender qué había pasado. Después tocaba explicar al cliente qué había que reparar y coordinar el trabajo con otros profesionales.",
                "Hoy, cuando algo falla en una aplicación, sigo un proceso parecido. Reproduzco el problema, busco la causa y explico al equipo qué he cambiado y cómo comprobarlo.",
                "Después de formarme en Deusto Formación, empecé mis prácticas en Ddreamers. Fuera del trabajo desarrollo ChalkTeacher para poder revisar lo que hacen varios agentes de IA a la vez."
            ]
        },
        availability: {
            title: "Abierto a oportunidades",
            description: "Busco puestos junior de Full Stack o Frontend. Vivo en Sopela y puedo trabajar en Bizkaia de forma presencial o híbrida, y también en remoto."
        },
        timelineTitle: "Trayectoria",
        contact: {
            title: "¿Hablamos?",
            channelsTitle: "Contacto directo",
            copyLabel: "Copiar correo",
            copiedMessage: "Correo copiado.",
            copyError: "No se pudo copiar. Selecciona la dirección para copiarla.",
            linkedinLabel: "LinkedIn",
            githubLabel: "GitHub"
        },
        form: {
            title: "Escríbeme",
            fields: {
                name: "Nombre",
                email: "Correo electrónico",
                subject: "Asunto",
                message: "Mensaje"
            },
            submit: "Enviar mensaje",
            sending: "Enviando…",
            success: "Mensaje enviado. Te responderé pronto.",
            error: "No se ha podido enviar el mensaje. Inténtalo de nuevo o escríbeme a",
            tooMany: "Has enviado varios mensajes seguidos. Espera un minuto e inténtalo de nuevo."
        }
    },
    en: {
        header: {
            title: "Over ten years solving problems.",
            description: "Now with code, too."
        },
        story: {
            title: "From plumbing to software",
            linkLabel: "Explore ChalkTeacher",
            paragraphs: [
                "For more than ten years I worked as a master plumber in Bilbao. My first job was to find out what went wrong. Then I explained the repair to the customer and coordinated the work with other trades.",
                "When an application fails, I follow a similar process. I reproduce the issue, trace it to its source and show the team what I changed and how to check it.",
                "After training at Deusto Formación, I started my internship at Ddreamers. Outside work, I build ChalkTeacher to review the work of several AI agents at once."
            ]
        },
        availability: {
            title: "Open to opportunities",
            description: "I’m looking for junior full-stack or frontend roles. I live in Sopela and can work on-site or hybrid in Bizkaia, as well as remotely."
        },
        timelineTitle: "Career path",
        contact: {
            title: "Let’s talk.",
            channelsTitle: "Direct contact",
            copyLabel: "Copy email address",
            copiedMessage: "Email address copied.",
            copyError: "Could not copy the address. Select it to copy it manually.",
            linkedinLabel: "LinkedIn",
            githubLabel: "GitHub"
        },
        form: {
            title: "Send me a message",
            fields: {
                name: "Name",
                email: "Email",
                subject: "Subject",
                message: "Message"
            },
            submit: "Send message",
            sending: "Sending…",
            success: "Message sent. I’ll get back to you soon.",
            error: "Could not send your message. Please try again or email me at",
            tooMany: "You’ve sent several messages in a row. Wait a minute and try again."
        }
    }
};
