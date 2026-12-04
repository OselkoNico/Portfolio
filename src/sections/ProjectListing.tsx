import Tag from "../components/ui/Tag";
import { useLanguage } from "../hooks/useLanguage";
import { PROJECT_KIND_LABELS, PROJECTS_PAGE } from "../data/projectsPage";
import type { Project } from "../types/project";

function ProjectListingImage({ image, listing }: Pick<Project, "image" | "listing">) {
    if (!image) return null;

    const { isFeatured, imageAlt } = listing;
    // La destacada va debajo del texto en móvil y a la izquierda en escritorio.
    const placeClass = isFeatured ? "lg:col-start-1 lg:row-start-1" : "max-w-80";

    return (
        <img
            className={`block aspect-[16/10] h-auto w-full self-start rounded-lg border border-slate-800 object-cover object-top ${placeClass}`}
            src={image.src}
            srcSet={isFeatured ? image.srcSet : undefined}
            sizes={isFeatured ? "(min-width: 64rem) 64vw, 92vw" : undefined}
            width={image.width}
            height={image.height}
            alt={imageAlt}
            loading={isFeatured ? undefined : "lazy"}
        />
    );
}

function ProjectListingSummary({ title, listing }: Pick<Project, "title" | "listing">) {
    const language = useLanguage();
    const Heading = listing.isFeatured ? "h2" : "h3";
    const titleClass = listing.isFeatured ? "text-2xl" : "text-lg";

    return (
        <>
            <p className="text-sm text-slate-400">{PROJECT_KIND_LABELS[language][listing.kind]}</p>
            <Heading className={`${titleClass} leading-tight font-bold text-balance`}>{title}</Heading>
            <p className="max-w-[58ch] text-slate-300">{listing.description}</p>
            {listing.tech.length > 0 && (
                <ul role="list" aria-label={PROJECTS_PAGE[language].technologiesLabel} className="flex flex-wrap gap-1.5">
                    {listing.tech.map((tech) => <li key={tech} className="flex"><Tag text={tech} /></li>)}
                </ul>
            )}
        </>
    );
}

function ProjectListingDetails({ links, listing }: Pick<Project, "links" | "listing">) {
    return (
        <>
            {listing.details.length > 0 && (
                <ul className="list-disc space-y-1 ps-[1.15rem] text-sm text-slate-300 marker:text-cyan-300">
                    {listing.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
            )}
            <div className="flex flex-wrap gap-2">
                {links.map(({ url, listingLabel, listingAriaLabel }) => (
                    <a key={url} href={url} aria-label={listingAriaLabel} target="_blank" rel="noopener noreferrer" className="compact-action secondary-action">
                        {listingLabel}
                    </a>
                ))}
            </div>
        </>
    );
}

export default function ProjectListing({ project }: { project: Project }) {
    const { title, listing, links, image } = project;

    if (listing.isFeatured) {
        return (
            <article className="grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-10">
                <div className="grid min-w-0 content-start justify-items-start gap-3">
                    <ProjectListingSummary title={title} listing={listing} />
                    <ProjectListingDetails links={links} listing={listing} />
                </div>
                <ProjectListingImage image={image} listing={listing} />
            </article>
        );
    }

    return (
        <article className="grid gap-x-8 gap-y-3.5 min-[56rem]:grid-cols-[17rem_minmax(0,1fr)_minmax(0,1fr)]">
            <ProjectListingImage image={image} listing={listing} />
            <div className="grid min-w-0 content-start justify-items-start gap-3">
                <ProjectListingSummary title={title} listing={listing} />
            </div>
            <div className="grid min-w-0 content-start justify-items-start gap-3">
                <ProjectListingDetails links={links} listing={listing} />
            </div>
        </article>
    );
}
