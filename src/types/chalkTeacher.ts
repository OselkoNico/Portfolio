export interface ChalkScreenshot {
    src: string;
    label: string;
    alt: string;
    caption: string;
}

export interface ChalkTeacherContent {
    status: string;
    explore: string;
    teacher: string;
    review: string;
    gallery: string;
    enlarge: string;
    close: string;
    zoom: string;
    fit: string;
    screenshots: ChalkScreenshot[];
    origin: string;
    story: string;
    architecture: string;
    stack: string;
    decisions: { question: string; answer: string }[];
    back: string;
}
