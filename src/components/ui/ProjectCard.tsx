import Card from "./Card";
import Tag from "./Tag";
import { SiGithub } from "react-icons/si";
import type { Project } from "../../types/project";
import { Code, Terminal } from "lucide-react";

type ProjectCardProps = { project: Project; spansTwoColumns?: boolean } & (
    | { detailed?: false; githubLinkLabel?: never }
    | { detailed: true; githubLinkLabel: string }
);

// Los tamaños alternativos descuentan el relleno, el borde y la separación entre columnas.
const SINGLE_COLUMN_IMAGE_SIZES = "(min-width: 40rem) calc(100vw - 6rem - 2px), calc(100vw - 5rem - 2px)";
const IMAGE_SIZES = `auto, (min-width: 64rem) calc(min(50vw, 48rem) - 5.75rem - 2px), (min-width: 48rem) calc(50vw - 5.25rem - 2px), ${SINGLE_COLUMN_IMAGE_SIZES}`;
const WIDE_IMAGE_SIZES = `auto, (min-width: 64rem) calc(min(100vw, 96rem) - 7rem - 2px), ${SINGLE_COLUMN_IMAGE_SIZES}`;

function ProjectImageBlock({ image, spansTwoColumns }: { image: Project["image"]; spansTwoColumns: boolean }) {
    // Sin captura (API o repositorio sin interfaz) se muestra un recuadro neutro, sin datos inventados.
    if (!image) {
        const heightClass = spansTwoColumns ? "md:max-h-96" : "";

        return (
            <div aria-hidden="true" className={`flex aspect-[16/10] items-center justify-center rounded-lg border border-slate-800 bg-slate-950 ${heightClass}`}>
                <Terminal size={40} className="text-slate-700" />
            </div>
        );
    }

    return (
        <img
            src={image.src}
            srcSet={image.srcSet}
            sizes={spansTwoColumns ? WIDE_IMAGE_SIZES : IMAGE_SIZES}
            width={image.width}
            height={image.height}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full rounded-lg border border-slate-800 object-cover object-top"
        />
    );
}

export default function ProjectCard({ project, detailed, githubLinkLabel, spansTwoColumns = false }: ProjectCardProps) {
    const description = detailed ? (project.longDescription ?? project.description) : project.description;

    const hasMultipleGithubLinks = detailed && project.links.filter((link) => link.icon === "github").length > 1;

    return(
        <Card className="flex flex-col h-full">
                    <div className="flex flex-col gap-4 flex-1">
                        <ProjectImageBlock image={project.image} spansTwoColumns={spansTwoColumns} />
                        <span className="text-xs font-medium text-cyan-300 bg-slate-800 rounded px-2 py-1 w-fit">
                            {project.tag}
                        </span>

                        <h3 className="text-lg font-bold text-white text-balance">{project.title}</h3>
                        <p className="text-sm text-slate-300/90">{description}</p>

                        <div className="flex flex-wrap gap-2">
                            {project.tech.map((tech) => (
                                <Tag key={tech} text={tech} />
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-wrap justify-end gap-2 pt-4">
                        {project.links.map((link) => (
                            <a 
                                key={link.label}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`flex min-h-11 min-w-11 items-center gap-2 text-sm rounded-lg px-4 py-2 transition-colors ${
                                    detailed
                                        ? "primary-action"
                                        : "text-slate-300 bg-slate-800 border border-slate-700 hover:bg-slate-700"
                                    }`}
                                >
                                    {detailed && link.icon === "github" ? (
                                        <>
                                            <Code size={16} aria-hidden="true" />
                                            {hasMultipleGithubLinks ? link.label : githubLinkLabel}
                                        </>
                                    ) : (
                                        <>
                                            {link.icon === "github" && <SiGithub size={16} aria-hidden="true" />}
                                            {link.label}
                                        </>
                                    )}
                            </a>
                        ))}
                    </div>
        </Card>
    )
}
