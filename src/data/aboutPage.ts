import type { AboutPageContent } from "../types/aboutPage";
import { LOCATION } from "./contact";

export const ABOUT_PAGE: AboutPageContent = {
    header: {
        eyebrow: "PERFIL PROFESIONAL & CONEXIÓN DIRECTA",
        title: "Sobre mí: del oficio al desarrollo de software",
        description: "Más de diez años resolviendo averías y tratando con clientes me enseñaron a diagnosticar antes de actuar. Ahora aplico ese método al desarrollo Full Stack con JavaScript y TypeScript, y reviso cada cambio que proponen los asistentes de IA."
    },
    story: {
        label: "PERSPECTIVA HÍBRIDA",
        side: "Método y resiliencia",
        paragraphs: [
            [
                { text: "Durante más de diez años trabajé como ", isHighlighted: false },
                { text: "maestro fontanero", isHighlighted: true },
                { text: ". En ese oficio no hay sitio para la improvisación: hay que ", isHighlighted: false },
                { text: "encontrar la causa", isHighlighted: true },
                { text: " de la avería, explicarle al cliente qué pasa y organizar el trabajo según la prioridad y los plazos.", isHighlighted: false }
            ],
            [
                { text: "En 2026 di el salto al software con el Curso Superior FullStack Developer de Deusto (750 horas) y desde octubre trabajo en ", isHighlighted: false },
                { text: "prácticas en Ddreamers", isHighlighted: true },
                { text: ". En mi flujo de trabajo combino ", isHighlighted: false },
                { text: "Claude Code y Codex", isHighlighted: true },
                { text: " y coordino las tareas en Orca. También he creado skills propias para automatizar la documentación de tickets, PRs y commits.", isHighlighted: false }
            ]
        ]
    },
    stats: [
        { value: "750 h", label: "FORMACIÓN EN DEUSTO" },
        { value: "+10 años", label: "DE OFICIO" },
        { value: "6", label: "REPOSITORIOS PÚBLICOS" }
    ],
    availability: {
        title: "Disponibilidad y propósito",
        text: "Abierto a oportunidades como desarrollador Full Stack o Frontend, presencial o híbrido en Bizkaia y en remoto.",
        pill: "ABIERTO A OPORTUNIDADES"
    },
    ecosystem: {
        label: "Ecosistema central:",
        tags: ["React", "Angular", "TypeScript", "Node.js / Express", "MySQL / MongoDB", "APIs REST", "Claude Code", "Codex", "Orca"]
    },
    timeline: {
        title: "Hitos y trayectoria",
        range: "2013 — 2026",
        terminal: {
            fileName: "profile.status.sh",
            command: "$ osel --status",
            output: "> Prácticas en Ddreamers · abierto a oportunidades"
        }
    },
    contact: {
        eyebrow: "CONECTEMOS & HABLEMOS",
        title: "Contacto directo",
        description: "¿Tienes una vacante de Frontend o Full Stack, un proyecto o una entrevista técnica en mente? Escríbeme y lo hablamos.",
        email: {
            label: "EMAIL PROFESIONAL",
            note: "Respondo en horario laboral",
            copy: { idle: "Copiar email", copied: "Email copiado", error: "No se pudo copiar" }
        },
        location: { label: "UBICACIÓN Y MODALIDAD", value: `${LOCATION} • Presencial, híbrido o remoto` },
        linkedin: { title: "LinkedIn", subtitle: "Perfil profesional" },
        github: { title: "GitHub", subtitle: "Código y repositorios" }
    },
    form: {
        title: "Envíame un mensaje",
        description: "Completa el formulario y te responderé lo antes posible.",
        fields: {
            name: { label: "Nombre completo", placeholder: "Ej. Ana Fernández" },
            email: { label: "Correo electrónico", placeholder: "ana@empresa.com" },
            subject: { label: "Asunto", placeholder: "Oportunidad laboral / Entrevista técnica / Colaboración" },
            message: { label: "Mensaje", placeholder: "Hola Osel, nos gustaría hablar contigo sobre…" }
        },
        submit: "Enviar mensaje",
        sending: "Enviando…",
        success: "Mensaje enviado. Te responderé pronto.",
        error: "No se ha podido enviar el mensaje. Inténtalo de nuevo o escríbeme a",
        tooMany: "Has enviado varios mensajes seguidos. Espera un minuto e inténtalo de nuevo."
    }
};
