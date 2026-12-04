export type ProjectCategory = "Angular" | "React" | "Backend" | "Full Stack";
export type ProjectFilter = "Todos" | ProjectCategory;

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
    listing: {
        kind: "Full Stack" | "Backend" | "Aprendizaje en curso";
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
