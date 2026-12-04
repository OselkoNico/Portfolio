import { GITHUB_URL, LOCATION } from "./contact";
import type { HeroContent } from "../types/hero";

export const HERO: HeroContent = {
    locationAndAvailability: `${LOCATION} • Abierto a oportunidades`,
    headline: "Pasé de arreglar tuberías a crear pipelines",
    name: "Osel Francisco Nicolás Benitez",
    subtitle: "Desarrollador Full Stack junior",
    description: "Más de diez años como maestro fontanero me enseñaron a diagnosticar averías y a tratar con clientes. Hoy aplico ese método al software: desarrollo, depuro y documento con Claude Code y Codex, y coordino el trabajo con Orca.",
    projectsLabel: "Ver proyectos",
    cvLabel: "Ver CV",
    githubUrl: GITHUB_URL,
    code: {
        fileName: "developer.config.ts",
        variableName: "developer",
        typeName: "FullStackProfile",
        comment: "del taller al terminal",
        lines: [
            { key: "background", type: "string", value: "Maestro fontanero → Full Stack" },
            { key: "primaryStack", type: "array", value: ["React", "Angular", "Node.js", "API REST"] },
            { key: "currentRole", type: "string", value: "Prácticas Full Stack · Ddreamers" },
            { key: "workModes", type: "array", value: ["Presencial", "Híbrido", "Remoto"] },
            { key: "aiWorkflow", type: "array", value: ["Claude Code", "Codex", "Orca"], showOnMobile: true },
            { key: "currentlyLearning", type: "array", value: ["Java", "Spring Boot"], showOnMobile: true },
            { key: "openToWork", type: "boolean", value: true, showOnMobile: true }
        ]
    },
    status: {
        description: "Tests con Vitest y Supertest en 2 proyectos"
    }
};
