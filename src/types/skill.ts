import type { IconName, IconSkillBrand, IconSkillGeneric } from "./icon";

export interface Skill {
    id: string;
    icon: SkillIcon;
    title: string;
    description: string;
    badge?: string;
    subSkills?: string[];
    focus?: string;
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
