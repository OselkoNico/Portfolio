import { GITHUB_URL, LOCATION } from "./contact";
import type { HeroContent } from "../types/hero";

const SHORT_NAME = "Osel F. Nicolás Benitez";

export const HERO: HeroContent = {
    locationAndAvailability: `${LOCATION} • Abierto a oportunidades`,
    eyebrow: "JUNIOR FULL STACK DEVELOPER",
    name: "Osel Francisco Nicolás Benitez",
    shortName: SHORT_NAME,
    subtitle: "JavaScript / TypeScript Full Stack Developer",
    description: "Desarrollador Full Stack junior en JavaScript y TypeScript, con interés por la IA aplicada. Uso Claude Code a diario para desarrollar, depurar y documentar. Vengo de más de diez años como maestro fontanero: diagnosticar averías y tratar con clientes sigue siendo mi forma de trabajar.",
    projectsLabel: "Ver proyectos",
    cvLabel: "Ver CV",
    githubUrl: GITHUB_URL,
    code: {
        fileName: "developer.config.ts",
        variableName: "developer",
        typeName: "FullStackProfile",
        lines: [
            { key: "name", type: "string", value: SHORT_NAME },
            { key: "location", type: "string", value: LOCATION },
            { key: "primaryStack", type: "array", value: ["JavaScript", "TypeScript", "React", "Angular", "Node.js", "API REST"] },
            { key: "currentRole", type: "string", value: "Prácticas Full Stack · Ddreamers" },
            { key: "aiTools", type: "array", value: ["Claude Code"] },
            { key: "openToWork", type: "boolean", value: true }
        ]
    },
    status: {
        description: "Tests con Vitest y Supertest en 2 proyectos",
        label: "EN GITHUB"
    }
};
