import { createContext, useContext } from "react";
import type { Language } from "../types/language";

export const LanguageContext = createContext<Language>("es");

export function useLanguage() {
    return useContext(LanguageContext);
}
