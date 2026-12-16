import type { ChalkTeacherContent } from "../types/chalkTeacher";
import type { Localized } from "../types/language";
import classroom from "../assets/projects/aula.webp";
import board from "../assets/projects/pizarra.webp";
import review from "../assets/projects/revision.webp";
import browser from "../assets/projects/navegador.webp";
import settings from "../assets/projects/ajustes.webp";

export const CHALK_PATHS: Localized<string> = { es: "/proyectos/chalkteacher", en: "/en/projects/chalkteacher" };
export const AGENT_NAMES = { claude: "Claude Code", codex: "Codex" };

export const CHALK_TEACHER: Localized<ChalkTeacherContent> = {
    es: {
        status: "Proyecto personal · En desarrollo",
        explore: "Ver cómo funciona",
        teacher: "Profesor",
        review: "Revisión",
        gallery: "ChalkTeacher por dentro",
        enlarge: "Ampliar captura",
        close: "Cerrar",
        zoom: "Tamaño real",
        fit: "Ajustar al ancho",
        screenshots: [
            {
                src: classroom,
                label: "Concretar el encargo",
                alt: "Chat del profesor entre la lista de agentes y la terminal",
                caption: "Quiero que el formulario permita iniciar sesión con Intro. En el aula explico el cambio al profesor y acordamos cómo comprobarlo."
            },
            {
                src: board,
                label: "Repartir el trabajo",
                alt: "Pizarra con las tareas de Claude y Codex agrupadas por estado",
                caption: "Las tareas independientes avanzan en paralelo. Si una necesita el resultado de otra, espera a que yo apruebe la primera."
            },
            {
                src: review,
                label: "Revisar cada cambio",
                alt: "Entrega del cambio de inicio de sesión con un comentario sobre una línea de código",
                caption: "Antes de aprobar la entrega marco una línea de código. Quiero asegurarme de que el botón de inicio de sesión siga funcionando igual que antes."
            },
            {
                src: browser,
                label: "Comprobar el resultado",
                alt: "Botón seleccionado en la vista previa junto al chat del profesor",
                caption: "Puedo señalar un elemento de la aplicación que estoy desarrollando y pedir un cambio desde el chat."
            },
            {
                src: settings,
                label: "Elegir el modelo",
                alt: "Configuración de modelos y niveles de esfuerzo por proveedor",
                caption: "Elijo qué modelo y cuánto esfuerzo de razonamiento utilizar para cada nivel de dificultad."
            }
        ],
        origin: "¿Quién decide qué se ejecuta?",
        story: "El modelo ayuda a redactar las tareas. Un motor en TypeScript decide cuáles pueden empezar según las dependencias y los agentes disponibles. Yo reviso y apruebo cada entrega.",
        architecture: "Decisiones técnicas",
        stack: "React · Electron · Node.js · SQLite",
        decisions: [
            {
                question: "¿Cómo separo los cambios de cada agente?",
                answer: "Cada tarea tiene su propio directorio de trabajo con Git worktrees. Puedo revisar cada entrega, comentar una línea y pedir otra versión antes de aprobarla."
            },
            {
                question: "¿Cómo compruebo las respuestas de la IA?",
                answer: "Valido las respuestas estructuradas con esquemas de Zod antes de pasarlas al motor. Así detecto campos ausentes o formatos inesperados."
            },
            {
                question: "¿Cómo pruebo el flujo sin gastar tokens?",
                answer: "Uso Vitest para probar el motor y Playwright para recorrer la interfaz. En las pruebas sustituyo los agentes reales por simulaciones que reproducen sus respuestas."
            }
        ],
        back: "Volver a proyectos"
    },
    en: {
        status: "Personal project · In development",
        explore: "See how it works",
        teacher: "Teacher",
        review: "Review",
        gallery: "Inside ChalkTeacher",
        enlarge: "Enlarge screenshot",
        close: "Close",
        zoom: "Actual size",
        fit: "Fit to width",
        screenshots: [
            {
                src: classroom,
                label: "Define the task",
                alt: "Teacher chat between the agent list and the terminal",
                caption: "I want users to sign in by pressing Enter. In the classroom, I explain the change to the teacher and agree on how to test it."
            },
            {
                src: board,
                label: "Assign the work",
                alt: "Blackboard with Claude and Codex tasks grouped by status",
                caption: "Independent tasks run in parallel. If a task needs another task’s output, it waits until I approve the first delivery."
            },
            {
                src: review,
                label: "Review every change",
                alt: "Login change with a comment on a line of code",
                caption: "Before approving the change I flag a line of code to make sure the login button still works the way it did before."
            },
            {
                src: browser,
                label: "Check the result",
                alt: "A selected button in the live preview beside the teacher chat",
                caption: "I can point to an element in the app I’m building and ask for a change in the chat."
            },
            {
                src: settings,
                label: "Choose the model",
                alt: "Model and reasoning effort settings for each provider",
                caption: "I choose the model and reasoning effort to use for each level of task difficulty."
            }
        ],
        origin: "Who decides what runs?",
        story: "The model helps draft tasks. A TypeScript engine decides what can start based on dependencies and available agents. I review and approve each change.",
        architecture: "Technical decisions",
        stack: "React · Electron · Node.js · SQLite",
        decisions: [
            {
                question: "How do I keep changes separate?",
                answer: "Git worktrees give each task its own working directory. I can review each delivery, comment on a line and request another version before approval."
            },
            {
                question: "How do I check AI responses?",
                answer: "I validate structured responses against Zod schemas before passing them to the engine. This catches missing fields and unexpected formats."
            },
            {
                question: "How do I test without spending tokens?",
                answer: "I use Vitest for the engine and Playwright for the interface. In tests, simulated agents stand in for the real ones and reproduce their responses."
            }
        ],
        back: "Back to projects"
    }
};
