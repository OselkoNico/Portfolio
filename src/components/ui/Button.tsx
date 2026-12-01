import type { ReactNode } from "react"

interface ButtonProps {
    children: ReactNode;
    variant: "primary" | "secondary";
    onClick: () => void;
}

export default function Button({ children, variant, onClick }: ButtonProps) {
    const variantStyles = {
        primary: "text-black bg-linear-to-r from-cyan-400 to-blue-500 shadow-[0_0_10px_rgba(34,211,238,0.5)] hover:brightness-110",
        secondary: "text-white bg-slate-800 border border-slate-600 hover:bg-slate-700"
    };

    return(
        <button
            type="button"
            onClick={onClick}
            className={`px-6 py-3 rounded-lg font-semibold cursor-pointer transition-colors ${variantStyles[variant]}`}
        >
            <span className="flex items-center justify-center gap-2">
                {children}
            </span>
        </button>
    );
}