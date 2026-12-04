import Tag from "../components/ui/Tag";
import { useLanguage } from "../hooks/useLanguage";
import { PROJECT_KIND_LABELS, PROJECTS_PAGE } from "../data/projectsPage";
import type { Project } from "../types/project";

function ProjectListingImage({ image, listing }: Pick<Project, "image" | "listing">) {
    if (!image) return null;

    const { isFeatured, imageAlt } = listing;
    const frameClass = isFeatured
        ? "rounded-b-xl bg-slate-800 p-2 lg:rounded-l-none lg:rounded-r-xl lg:p-3"
        : "md:col-start-1 md:row-start-1";
    const imageClass = isFeatured ? "object-contain" : "max-w-84 object-cover";

    return (
        <div className={`grid min-w-0 content-center ${frameClass}`}>
            <img
                className={`block aspect-[16/10] h-auto w-full rounded-lg ${imageClass}`}
                src={image.src}
                srcSet={isFeatured ? image.srcSet : undefined}
                sizes={isFeatured ? "(min-width: 64rem) 56vw, 92vw" : undefined}
                width={image.width}
                height={image.height}
                alt={imageAlt}
                loading={isFeatured ? undefined : "lazy"}
            />
        </div>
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
            <article className="grid rounded-xl border border-slate-800 bg-slate-900 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <div className="grid min-w-0 content-center gap-3 p-[clamp(1.25rem,3vw,2rem)]">
                    <ProjectListingSummary title={title} listing={listing} />
                    <ProjectListingDetails links={links} listing={listing} />
                </div>
                <ProjectListingImage image={image} listing={listing} />
            </article>
        );
    }

    return (
        <article className="grid gap-x-6 gap-y-4 border-b border-slate-700 py-6 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
            <div className="grid min-w-0 content-center gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,.86fr)] lg:gap-x-8">
                <div className="grid content-start gap-2">
                    <ProjectListingSummary title={title} listing={listing} />
                </div>
                <div className="grid content-start gap-2">
                    <ProjectListingDetails links={links} listing={listing} />
                </div>
            </div>
            <ProjectListingImage image={image} listing={listing} />
        </article>
    );
}
