import type { ReactNode } from "react";

interface CodeWindowProps {
    fileName: string;
    children: ReactNode;
}

export default function CodeWindow({ fileName, children }: CodeWindowProps) {
    return(
        <div className="bg-night-deep border border-slate-700 rounded-lg overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 bg-night-deep border-b border-slate-700">
                <div className="flex gap-2" aria-hidden="true">
                    <span className="w-3 h-3 rounded-full bg-red-500"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                    <span className="w-3 h-3 rounded-full bg-green-500"></span>
                </div>
                <span className="text-xs text-slate-400 ml-auto">{fileName}</span>
            </div>
            <div className="p-4 font-mono text-xs sm:text-sm wrap-break-word">
                {children}
            </div>
        </div>
    )
}