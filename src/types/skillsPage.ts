export interface SkillsPageContent {
    header: {
        eyebrow: string;
        title: string;
        description: string;
        info: { label: string; value: string }[];
    };
    transferable: {
        eyebrow: string;
        title: string;
        description: string;
        pill: string;
    };
    cta: {
        title: string;
        description: string;
        buttonLabel: string;
        buttonUrl: string;
    };
}
