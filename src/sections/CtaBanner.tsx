import { Terminal, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

interface CtaBannerProps {
    title: string;
    description: string;
    buttonLabel: string;
    buttonUrl: string;
    buttonVariant?: "quiet" | "primary";
}

const BUTTON_VARIANT_CLASSES = {
    quiet: "text-slate-300 bg-slate-700 px-4 py-2 hover:bg-slate-600",
    primary: "text-black font-semibold px-6 py-3 bg-linear-to-r from-cyan-400 to-blue-500 shadow-[0_0_10px_rgba(34,211,238,0.5)] hover:brightness-110"
};

export default function CtaBanner({ title, description, buttonLabel, buttonUrl, buttonVariant = "quiet" }: CtaBannerProps) {
    const buttonClass = `text-sm rounded-lg transition-colors motion-reduce:transition-none flex min-h-11 min-w-11 items-center gap-2 w-fit ${BUTTON_VARIANT_CLASSES[buttonVariant]}`;
    const buttonContent = <>{buttonLabel} <ArrowUpRight size={16} aria-hidden="true" /></>;
    const isInternal = buttonUrl.startsWith("/") && !buttonUrl.startsWith("//");
    const Heading = isInternal ? "h2" : "h3";

    return (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-8 p-6 md:px-8 bg-slate-800/50 border border-slate-700 rounded-xl">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg bg-slate-700">
                    <Terminal size={20} className="text-cyan-400" aria-hidden="true" />
                </div>
                <div>
                    <Heading className="text-base font-bold text-white">{title}</Heading>
                    <p className="text-sm text-slate-400">{description}</p>
                </div>
            </div>

            {isInternal ? (
                <Link to={buttonUrl} className={buttonClass}>{buttonContent}</Link>
            ) : (
                <a href={buttonUrl} target="_blank" rel="noopener noreferrer" className={buttonClass}>
                    {buttonContent}
                </a>
            )}
        </div>
    );
}
