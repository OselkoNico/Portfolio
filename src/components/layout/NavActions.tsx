import { Download } from "lucide-react";
import { CV_PATH } from "../../data/contact";
import LanguageSwitcher from "./LanguageSwitcher";

const CV_LABEL = "CV";

export default function NavActions({ onSelect }: { onSelect: () => void }) {
    return (
        <div className="flex items-center gap-2 md:col-start-3 md:row-start-1 md:justify-self-end">
            <LanguageSwitcher onSelect={onSelect} />
            <a href={CV_PATH} className="compact-action secondary-action gap-2" download onClick={onSelect}>
                {CV_LABEL} <Download size={16} aria-hidden="true" />
            </a>
        </div>
    );
}
