export type HeroCodeLine = { key: string } & (
    | { type: "string"; value: string }
    | { type: "array"; value: string[] }
    | { type: "boolean"; value: boolean }
);

export interface HeroContent {
    locationAndAvailability: string;
    eyebrow: string;
    name: string;
    shortName: string;
    subtitle: string;
    description: string;
    projectsLabel: string;
    cvLabel: string;
    githubUrl: string;
    code: {
        fileName: string;
        variableName: string;
        typeName: string;
        lines: HeroCodeLine[];
    };
    status: {
        description: string;
        label: string;
    };
}
