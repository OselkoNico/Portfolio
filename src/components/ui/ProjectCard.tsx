import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../types/project";

interface ProjectCardProps {
    project: Project;
    detailsLabel?: string;
}

const IMAGE_SIZES = "(min-width: 64rem) min(28vw, 26rem), (min-width: 40rem) 43vw, 88vw";

export default function ProjectCard({ project, detailsLabel }: ProjectCardProps) {
    const { image, title, description, links, tech, listing } = project;
    const stack = tech.join(" · ");
    const hasDetails = detailsLabel && listing.details.length > 0;

    return (
        <article className="flex min-w-0 flex-col items-start gap-3">
            {image && (
                <img src={image.src} srcSet={image.srcSet} sizes={IMAGE_SIZES}
                    width={image.width} height={image.height} alt={image.alt} loading="lazy"
                    className="mb-1 aspect-[16/10] w-full rounded-lg object-cover object-top" />
            )}
            <h3 className="font-display text-xl leading-tight font-semibold tracking-tight xl:text-2xl">{title}</h3>
            <p className="text-sm leading-relaxed text-slate-300">{description}</p>
            <p className="text-sm text-slate-400">{stack}</p>
            {hasDetails && (
                <details className="disclosure w-full text-sm">
                    <summary>{detailsLabel}</summary>
                    <ul className="list-disc space-y-2 pl-4 text-slate-300 marker:text-cyan-400">
                        {listing.details.map(detail => <li key={detail}>{detail}</li>)}
                    </ul>
                </details>
            )}
            <div className="mt-auto flex flex-wrap gap-x-5">
                {links.map(({ label, url }) => (
                    <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="text-action">
                        {label}<span className="sr-only"> · {title}</span><ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                ))}
            </div>
        </article>
    );
}
