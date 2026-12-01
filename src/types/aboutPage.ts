import type { ContactForm } from "./contactForm";

interface StorySegment {
    text: string;
    isHighlighted: boolean;
}

interface SectionIntro {
    eyebrow: string;
    title: string;
    description: string;
}

export interface AboutPageContent {
    header: SectionIntro;
    story: {
        label: string;
        side: string;
        paragraphs: StorySegment[][];
    };
    stats: { value: string; label: string }[];
    availability: { title: string; text: string; pill: string };
    ecosystem: { label: string; tags: string[] };
    timeline: {
        title: string;
        range: string;
        terminal: { fileName: string; command: string; output: string };
    };
    contact: SectionIntro & {
        email: { label: string; note: string; copy: Record<"idle" | "copied" | "error", string> };
        location: { label: string; value: string };
        linkedin: { title: string; subtitle: string };
        github: { title: string; subtitle: string };
    };
    form: {
        title: string;
        description: string;
        fields: Record<keyof ContactForm, { label: string; placeholder: string }>;
        submit: string;
        sending: string;
        success: string;
        error: string;
        tooMany: string;
    };
}
