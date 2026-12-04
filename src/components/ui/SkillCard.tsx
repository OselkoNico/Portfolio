import Card from "./Card";
import type { SkillProof } from "../../types/skill";

export default function SkillCard({ title, description, link }: SkillProof) {
    return (
        <Card className="flex flex-col gap-2 !py-5">
            <h3 className="text-lg leading-tight font-bold">{title}</h3>
            <p className="text-slate-300">{description}</p>
            <a href={link.url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 items-center self-start text-cyan-300 underline underline-offset-3 hover:text-white">
                {link.label}
            </a>
        </Card>
    );
}
