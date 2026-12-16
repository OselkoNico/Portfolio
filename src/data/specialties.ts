import type { Localized } from "../types/language";
import type { Speciality } from "../types/specialty";

const FRONTEND = { title: "Frontend", tech: ["React", "Angular", "TypeScript"] };
const BACKEND = { title: "Backend", tech: ["Node.js", "Express", "REST"] };
const DATABASES = ["MySQL", "MongoDB", "SQLite"];
const AUTOMATION = ["Claude Code", "Codex", "Vitest", "Playwright"];

export const specialties: Localized<Speciality[]> = {
    es: [FRONTEND, BACKEND, { title: "Datos", tech: DATABASES }, { title: "IA y pruebas", tech: AUTOMATION }],
    en: [FRONTEND, BACKEND, { title: "Data", tech: DATABASES }, { title: "AI and testing", tech: AUTOMATION }]
};
