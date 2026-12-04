import type { Localized } from "../types/language";
import type { Skill } from "../types/skill";

export const transferableSkills: Localized<Skill[]> = {
    es: [
        { title: "Diagnóstico", description: "Busco la causa de la incidencia antes de cambiar el código." },
        { title: "Aprendizaje", description: "Sigo un plan de estudio de Java que puedes consultar en GitHub." },
        { title: "Planificación", description: "Organizo tareas según la prioridad y los plazos." },
        { title: "Trabajo en equipo", description: "Trabajo por tickets, reviso cambios con el equipo y hago seguimiento con mi tutor." },
        { title: "Atención al detalle", description: "Compruebo la validación del formulario y de la API, como en Gestión de Pacientes." }
    ],
    en: [
        { title: "Troubleshooting", description: "I look for the cause of an issue before changing the code." },
        { title: "Learning", description: "I follow a Java study plan that you can find on GitHub." },
        { title: "Planning", description: "I organise tasks by priority and deadline." },
        { title: "Teamwork", description: "I work from tickets, review changes with the team and check in with my mentor." },
        { title: "Attention to detail", description: "I check validation in both the form and the API, as I did in Patient Management." }
    ]
};
