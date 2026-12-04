export interface Skill {
    title: string;
    description: string;
    link?: { label: string; url?: string };
}

export interface SkillCategory {
    title: string;
    skills: Skill[];
}

export interface SkillProof extends Skill {
    link: { label: string; url: string };
}
