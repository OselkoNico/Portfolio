export type HeroCodeLine = { key: string } & (
    | { type: "string"; value: string }
    | { type: "array"; value: string[] }
    | { type: "boolean"; value: boolean }
);

export interface HeroContent {
    locationAndAvailability: string;
    headline: string;
    name: string;
    subtitle: string;
    description: string;
    projectsLabel: string;
    cvLabel: string;
    githubUrl: string;
    code: {
        fileName: string;
        variableName: string;
        typeName: string;
        comment: string;
        lines: HeroCodeLine[];
    };
    status: {
        descriptions: [string, string, string];
        pauseLabel: string;
        resumeLabel: string;
    };
}
