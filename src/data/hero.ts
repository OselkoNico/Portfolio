import { GITHUB_URL, LOCATION } from "./contact";
import type { HeroContent } from "../types/hero";

export const HERO: HeroContent = {
    locationAndAvailability: `${LOCATION} • Abierto a oportunidades`,
    name: "Osel Francisco Nicolás Benitez",
    subtitle: "Desarrollador Full Stack junior en JavaScript y TypeScript",
    description: "Me interesa la IA aplicada. Uso Claude Code a diario para desarrollar, depurar y documentar. Vengo de más de diez años como maestro fontanero: diagnosticar averías y tratar con clientes sigue siendo mi forma de trabajar.",
    projectsLabel: "Ver proyectos",
    cvLabel: "Ver CV",
    githubUrl: GITHUB_URL,
    code: {
        fileName: "developer.config.ts",
        variableName: "developer",
        typeName: "FullStackProfile",
        lines: [
            { key: "primaryStack", type: "array", value: ["React", "Angular", "Node.js", "API REST"] },
            { key: "currentRole", type: "string", value: "Prácticas Full Stack · Ddreamers" },
            { key: "workModes", type: "array", value: ["Presencial", "Híbrido", "Remoto"] }
        ]
    },
    status: {
        description: "Tests con Vitest y Supertest en 2 proyectos",
        label: "EN GITHUB"
    }
};
