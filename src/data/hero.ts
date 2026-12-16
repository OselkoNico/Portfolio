import type { Localized } from "../types/language";
import type { HeroContent } from "../types/hero";
import { LOCATION } from "./contact";

export const HERO: Localized<HeroContent> = {
    es: {
        locationAndAvailability: `Abierto a oportunidades · ${LOCATION}`,
        subtitle: "Desarrollador Full Stack junior",
        description: "Desarrollo aplicaciones web en Ddreamers. En mis proyectos personales exploro cómo coordinar agentes de IA y revisar el código que escriben.",
        projectsLabel: "Ver proyectos",
        contactLabel: "Hablemos",
        background: "Mi trayectoria"
    },
    en: {
        locationAndAvailability: `Open to opportunities · ${LOCATION}`,
        subtitle: "Junior full-stack developer",
        description: "I build web applications at Ddreamers. In my own projects, I explore how to coordinate AI agents and review the code they write.",
        projectsLabel: "View projects",
        contactLabel: "Get in touch",
        background: "My background"
    }
};
