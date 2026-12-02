import type { ReactNode } from "react"

interface ButtonProps {
    children: ReactNode;
    variant: "primary" | "secondary";
    onClick: () => void;
}

export default function Button({ children, variant, onClick }: ButtonProps) {
    const variantStyles = {
        primary: "primary-action",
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
