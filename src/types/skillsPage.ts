export interface SkillsPageContent {
    title: string;
    description: string;
    projectsTitle: string;
    toolsTitle: string;
    workTitle: string;
    actions: Record<"projects" | "contact", string>;
}
