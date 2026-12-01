import { useState } from "react";
import type { SkillCategory } from "../types/skill";

export const ALL_SKILLS_FILTER = "todos";

export function filterSkillCategories(categories: SkillCategory[], filter: SkillCategory["id"]): SkillCategory[] {
    if (filter === ALL_SKILLS_FILTER) return categories;
    return categories.filter((category) => category.id === filter);
}

export function useSkillFilter(categories: SkillCategory[]) {
    const [activeFilter, setActiveFilter] = useState<SkillCategory["id"]>(ALL_SKILLS_FILTER);
    const visibleCategories = filterSkillCategories(categories, activeFilter);
    const visibleSkillCount = visibleCategories.reduce((total, category) => total + category.skills.length, 0);

    return { activeFilter, setActiveFilter, visibleCategories, visibleSkillCount };
}
