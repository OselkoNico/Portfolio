export type ProjectCategory = "AI" | "Frontend" | "Angular" | "React" | "Backend" | "Full Stack";
export type ProjectFilter = "all" | ProjectCategory;
export type ProjectKind = "full-stack" | "backend" | "learning";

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
    tag: string;
    image?: ProjectImage;
    category: ProjectCategory[];
    tech: string[];
    listing: {
        kind: ProjectKind;
        description: string;
        tech: string[];
        details: string[];
        isFeatured?: boolean;
        imageAlt: string;
    };
    links: {
        label: string;
        listingLabel: string;
        listingAriaLabel?: string;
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
