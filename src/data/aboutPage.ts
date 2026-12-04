import type { Localized } from "../types/language";
import type { AboutPageContent } from "../types/aboutPage";

export const ABOUT_PAGE: Localized<AboutPageContent> = {
    es: {
        header: {
            title: "Sobre mí",
            description: "Soy desarrollador Full Stack junior y estoy de prácticas en Ddreamers. Antes trabajé más de diez años como maestro fontanero.",
            contactLabel: "Contactar",
            cvLabel: "Ver CV"
        },
        story: {
            title: "Del oficio al software",
            paragraphs: [
                "En fontanería aprendí a localizar la causa de una avería y a explicar al cliente qué había que reparar. En desarrollo sigo el mismo método: reproduzco la incidencia, busco la causa y explico el cambio al equipo.",
                "Uso Claude Code para desarrollar, depurar y documentar. Para este portfolio combino Claude Code y Codex y coordino las tareas en Orca. He creado skills para preparar la documentación de tickets, pull requests y commits, y reviso los cambios antes de incorporarlos."
            ]
        },
        availability: {
            title: "Abierto a oportunidades",
            description: "Busco puestos junior de Full Stack o Frontend. Vivo en Sopela y puedo trabajar en Bizkaia de forma presencial o híbrida, y también en remoto."
        },
        timelineTitle: "Trayectoria",
        contact: {
            title: "Contacto",
            channelsTitle: "Correo y perfiles",
            description: "Si estás buscando un perfil junior de Full Stack o Frontend, escríbeme y hablamos.",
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
            title: "About me",
            description: "I’m a junior full-stack developer and an intern at Ddreamers. Before moving into software, I spent more than ten years as a master plumber.",
            contactLabel: "Get in touch",
            cvLabel: "View CV"
        },
        story: {
            title: "From plumbing to software",
            paragraphs: [
                "As a plumber, I learned to find the cause of a fault and explain to the customer what needed fixing. I take the same approach in software: I reproduce the issue, trace it to its source and explain the change to the team.",
                "I use Claude Code to develop, debug and write documentation. For this portfolio, I use Claude Code and Codex and coordinate tasks in Orca. I’ve built skills to draft documentation for tickets, pull requests and commits, and I review changes before integrating them."
            ]
        },
        availability: {
            title: "Open to opportunities",
            description: "I’m looking for junior full-stack or frontend roles. I live in Sopela and can work on-site or hybrid in Bizkaia, as well as remotely."
        },
        timelineTitle: "Career path",
        contact: {
            title: "Contact",
            channelsTitle: "Email and profiles",
            description: "If you’re hiring for a junior full-stack or frontend role, I’d be happy to hear from you.",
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
