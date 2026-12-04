import type { AboutPageContent } from "../types/aboutPage";

export const ABOUT_PAGE: AboutPageContent = {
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
};
