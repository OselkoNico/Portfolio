export type ProjectCategory = "Angular" | "React" | "Node.js & Backend" | "Full Stack";

export interface ProjectImage {
    src: string;
    srcSet: string;
    width: number;
    height: number;
    alt: string;
}

export interface Project {
    id: string;
    title: string;
    description: string;
    longDescription?: string;
    tag: string;
    image?: ProjectImage;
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