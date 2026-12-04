import type { SkillsPageContent } from "../types/skillsPage";
import { LOCATION } from "./contact";

export const SKILLS_HEADER: SkillsPageContent["header"] = {
    title: "Competencias técnicas",
    description: "Tecnologías y herramientas que he trabajado en la formación de Deusto, en mis proyectos y en las prácticas en Ddreamers.",
    info: [
        { label: "ÁREA", value: "Desarrollo Full Stack" },
        { label: "SEDE", value: LOCATION }
    ]
};

export const TRANSFERABLE_SKILLS: SkillsPageContent["transferable"] = {
    eyebrow: "METODOLOGÍA & CAPACIDAD HUMANA",
    title: "Habilidades Transferibles • Forma de Trabajo",
    description: "La tecnología cambia cada día; los hábitos de trabajo y el criterio de entrega son lo que hace que el software dure.",
    pill: "Compromiso con el código limpio"
};

export const SKILLS_CTA: SkillsPageContent["cta"] = {
    title: "¿Quieres validar estas competencias en directo?",
    description: "Disponible para pruebas técnicas y entrevistas en Bilbao o en remoto.",
    buttonLabel: "Contactar",
    buttonUrl: "/sobre-mi"
};
