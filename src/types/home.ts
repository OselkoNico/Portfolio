export interface HomeContent {
    featuredProjects: {
        eyebrow: string;
        title: string;
        linkLabel: string;
        banner: {
            title: string;
            description: string;
            buttonLabel: string;
        };
    };
    specialities: {
        eyebrow: string;
        title: string;
        description: string;
    };
    contact: {
        eyebrow: string;
        title: string;
        description: string;
        emailLabel: string;
        copyLabels: Record<"idle" | "copied" | "error", string>;
    };
}
