export type ProjectCategory = "Angular" | "React" | "Node.js & Backend" | "Full Stack";

export interface Project {
    id: string;
    title: string;
    description: string;
    longDescription?: string;
    tag: string;
    category: ProjectCategory[];
    tech: string[];
    links: {
        label: string;
        url: string;
        icon?: "github" | "external" | "docs";
    }[];
    repoUrl?: string;
    liveUrl?: string;
    metrics?: {
        label: string;
        value: string;
    }[];
};