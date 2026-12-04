import type { ContactForm } from "./contactForm";

interface SectionIntro {
    title: string;
    description: string;
}

export interface AboutPageContent {
    header: SectionIntro & { contactLabel: string; cvLabel: string };
    story: { title: string; paragraphs: string[] };
    availability: SectionIntro;
    timelineTitle: string;
    contact: SectionIntro & {
        channelsTitle: string;
        copyLabel: string;
        copiedMessage: string;
        copyError: string;
        linkedinLabel: string;
        githubLabel: string;
    };
    form: {
        title: string;
        fields: Record<keyof ContactForm, string>;
        submit: string;
        sending: string;
        success: string;
        error: string;
        tooMany: string;
    };
}
