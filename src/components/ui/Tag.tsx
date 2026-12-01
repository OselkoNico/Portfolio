interface TagProps {
    text: string;
}

export default function Tag({ text }: TagProps) {
    return(
        <span className="text-xs text-cyan-300 bg-slate-800 rounded px-2 py-1">
            {text}
        </span>
    );
}
