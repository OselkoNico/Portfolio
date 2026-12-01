import type { IconName, IconSkillBrand, IconSkillGeneric } from "./icon";

export type SkillLevel = "Consolidado" | "Fundamentos sólidos" | "En formación";

export interface Skill {
    id: string;
    icon: SkillIcon;
    title: string;
    subTitle?: string;
    description: string;
    badge?: string;
    subBadge?: {
        label: string;
        value: string;
    };
    subSkills?: string[];
    focus?: string;
    level?: SkillLevel;
}

export interface SkillCategory {
    id: string;
    filterLabel: string;
    title: string;
    icon: IconName;
    skills: Skill[];
}

type SkillIcon =
    | { source: "brand"; name: IconSkillBrand }
    | { source: "generic"; name: IconSkillGeneric };
