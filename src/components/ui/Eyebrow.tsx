interface EyebrowProps {
    text: string;
}

export default function Eyebrow({ text }: EyebrowProps) {
    return(
        <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" aria-hidden="true"></span>
            <span className="text-xs font-medium tracking-wide text-cyan-400">{text}</span>
        </div>
    );
}
