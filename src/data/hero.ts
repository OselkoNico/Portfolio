import type { Localized } from "../types/language";
import { GITHUB_URL, LOCATION, SITE_NAME } from "./contact";
import type { HeroContent } from "../types/hero";

export const HERO: Localized<HeroContent> = {
    es: {
        locationAndAvailability: `${LOCATION} • Abierto a oportunidades`,
        headline: "Pasé de arreglar tuberías a crear pipelines",
        name: SITE_NAME,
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
    },
    en: {
        locationAndAvailability: `${LOCATION} • Open to opportunities`,
        headline: "I went from fixing pipes to building pipelines",
        name: SITE_NAME,
        subtitle: "Junior full-stack developer",
        description: "More than ten years as a master plumber taught me how to diagnose faults and work with customers. I bring the same approach to software: I develop, debug and write documentation with Claude Code and Codex, and coordinate work in Orca.",
        projectsLabel: "View projects",
        cvLabel: "View CV",
        githubUrl: GITHUB_URL,
        code: {
            fileName: "developer.config.ts",
            variableName: "developer",
            typeName: "FullStackProfile",
            comment: "from the workshop to the terminal",
            lines: [
                { key: "background", type: "string", value: "Master plumber → Full Stack" },
                { key: "primaryStack", type: "array", value: ["React", "Angular", "Node.js", "REST APIs"] },
                { key: "currentRole", type: "string", value: "Full-stack internship · Ddreamers" },
                { key: "workModes", type: "array", value: ["On-site", "Hybrid", "Remote"] },
                { key: "aiWorkflow", type: "array", value: ["Claude Code", "Codex", "Orca"], showOnMobile: true },
                { key: "currentlyLearning", type: "array", value: ["Java", "Spring Boot"], showOnMobile: true },
                { key: "openToWork", type: "boolean", value: true, showOnMobile: true }
            ]
        },
        status: {
            description: "Tests with Vitest and Supertest in 2 projects"
        }
    }
};
