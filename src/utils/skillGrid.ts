export const SKILL_GRID_COLUMN_CLASSES = {
    2: "lg:grid-cols-2",
    3: "lg:grid-cols-3",
    4: "lg:grid-cols-4"
};

export const SKILL_GRID_SPAN_CLASSES: Partial<Record<number, string>> = {
    1: "lg:col-span-1",
    2: "lg:col-span-2",
    3: "lg:col-span-3"
};

export function getSkillGridColumns(count: number): 2 | 3 | 4 {
    if (count <= 2) return 2;
    if (count === 4) return 4;
    return 3;
}

export function getLastCardSpan(count: number, columns: number): number {
    const remainder = count % columns;
    return remainder === 0 ? 1 : columns - remainder + 1;
}
